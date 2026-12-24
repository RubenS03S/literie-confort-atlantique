"use client";
// « Quel âge a votre matelas ? » : on fait glisser les années, le matelas se creuse sous un manche à balai posé en travers (le vrai test, à faire chez soi).
// Avant 8 ans, on dit de le garder. Après, on montre ce que coûte un neuf, par nuit, et le vieux redevient neuf d'un bouton.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { PRODUITS, euros, prixDepuis } from "@/data/catalogue";
import { glisseur, quandVu } from "@/lib/vu";

const D = process.env.NEXT_PUBLIC_DEMO === "1" ? "age/" : "/age/", AGES = [0, 2, 4, 6, 8, 10, 12, 15], MAX = 15;
const P = PRODUITS.find((x) => x.essaiGratuit)!, NEUF = prixDepuis(P);
const nuit = NEUF ? Math.round((NEUF / (8 * 365)) * 100) : 0; // centimes par nuit, sur 8 ans
type Avis = { t: string; d: string };
const avis = (a: number): Avis => a === 0 ? { t: "Il est neuf", d: "Bien plat : le manche touche partout." }
  : a <= 3 ? { t: "Il est encore jeune", d: "Gardez-le. Un protège-matelas allonge sa vie." }
  : a <= 7 ? { t: "Faites le test chez vous", d: "Un manche à balai en travers du lit. S'il\u00a0y\u00a0a du jour dessous, le matelas se creuse." }
  : a <= 10 ? { t: "C'est l'âge où il se fatigue", d: NEUF ? `Un neuf dès ${euros(NEUF)}, gardé\u00a08\u00a0ans, c'est ${nuit}\u00a0centimes la nuit.` : "Un matelas se fatigue en 8 à 10 ans." }
  : { t: "Vous dormez dans le creux", d: NEUF ? `Un neuf dès ${euros(NEUF)}, gardé\u00a08\u00a0ans, c'est ${nuit}\u00a0centimes la nuit.` : "Un matelas se fatigue en 8 à 10 ans." };

export default function AgeMatelas() {
  const boite = useRef<HTMLElement>(null), scene = useRef<HTMLDivElement>(null), rang = useRef<HTMLDivElement>(null), curseur = useRef<HTMLSpanElement>(null);
  const [a, setA] = useState(10), [change, setChange] = useState(false);
  const e = useRef({ x: 10, but: 10, raf: 0, av: 0, film: null as null | { de: number; a: number; t: number; d: number; fin?: () => void }, touche: false });
  const peindre = useCallback(() => {
    const s = e.current, x = s.x; let i = AGES.length - 2; while (i > 0 && AGES[i] > x) i--; const f = (x - AGES[i]) / (AGES[i + 1] - AGES[i]);
    scene.current?.querySelectorAll<HTMLElement>("img").forEach((m, k) => { m.style.opacity = k === i ? "1" : k === i + 1 ? String(Math.min(1, f)) : "0"; m.style.visibility = k >= i - 1 && k <= i + 2 ? "visible" : "hidden"; });
    boite.current?.style.setProperty("--a", (x / MAX).toFixed(3)); if (curseur.current) curseur.current.style.transform = `translateX(${(x / MAX) * 100}%)`;
  }, []);
  const bouger = useCallback(() => {
    const s = e.current; if (s.raf) return; s.av = performance.now();
    const pas = (h: number) => {
      const dt = Math.min(50, h - s.av); s.av = h; const f = s.film;
      if (f) { if (!f.t) f.t = h; const u = Math.min(1, (h - f.t) / f.d), v = u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2; s.x = s.but = f.de + (f.a - f.de) * v; if (u >= 1) { s.film = null; f.fin?.(); } }
      else { s.x += (s.but - s.x) * (1 - Math.exp(-dt / 70)); if (Math.abs(s.but - s.x) < 0.004) s.x = s.but; }
      peindre(); setA(Math.round(s.x)); s.raf = s.film || s.x !== s.but ? requestAnimationFrame(pas) : 0;
    };
    s.raf = requestAnimationFrame(pas);
  }, [peindre]);
  const calme = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const aller = useCallback((v: number) => { const s = e.current; s.film = null; s.touche = true; setChange(false); s.but = Math.max(0, Math.min(MAX, v)); if (calme()) { s.x = s.but; peindre(); setA(Math.round(s.x)); } else bouger(); }, [bouger, peindre]);
  const filmer = useCallback((de: number, vers: number, d: number, fin?: () => void) => { const s = e.current; if (calme()) { s.x = s.but = vers; peindre(); setA(vers); fin?.(); return; } s.film = { de, a: vers, t: 0, d, fin }; bouger(); }, [bouger, peindre]);

  useEffect(() => { // une seule fois : le matelas vieillit tout seul de dix ans
    const b = boite.current!, s = e.current; let fini = false; peindre();
    const o = new IntersectionObserver(([x]) => { if (!x.isIntersecting) return; o.disconnect(); if (!s.touche && !calme()) { s.x = s.but = 0; peindre(); setA(0); } }, { rootMargin: "300px" }); o.observe(b);
    const v = quandVu(scene.current!, 0.6, () => { if (s.touche || calme()) return; Promise.all([...b.querySelectorAll<HTMLImageElement>(".ag-s img")].map((i) => { i.loading = "eager"; return i.decode().catch(() => {}); })).then(() => { window.setTimeout(() => { if (!fini && !s.touche) filmer(0, 10, 3600); }, 350); }); });
    return () => { fini = true; o.disconnect(); v(); cancelAnimationFrame(s.raf); s.raf = 0; };
  }, [filmer, peindre]);

  // le doigt fait glisser les années, sur la rangée ou sur le matelas
  const sur = (ev: React.PointerEvent) => { const r = rang.current!.getBoundingClientRect(); aller(((ev.clientX - r.left - 18) / (r.width - 36)) * MAX); };
  const cale = () => { const s = e.current; if (!s.film) aller(Math.round(s.but)); };
  const depart = useRef(0);
  const glisse = useMemo(() => glisseur(() => { depart.current = e.current.x; aller(e.current.x); }, (dx) => aller(depart.current + (dx / scene.current!.getBoundingClientRect().width) * MAX * 1.1), () => aller(Math.round(e.current.but))), [aller]);
  const touches = (ev: React.KeyboardEvent) => { const k: Record<string, number> = { ArrowRight: a + 1, ArrowUp: a + 1, ArrowLeft: a - 1, ArrowDown: a - 1, Home: 0, End: MAX, PageUp: a + 5, PageDown: a - 5 }; if (ev.key in k) { ev.preventDefault(); aller(k[ev.key]); } };
  const v = change ? { t: "Le neuf est chez vous", d: "Livraison, installation et reprise de l'ancien : tout est gratuit." } : avis(a), an = a === 0 ? "neuf" : `${a} an${a > 1 ? "s" : ""}${a === MAX ? " et plus" : ""}`;
  return (
    <section className="pl ag" id="quel-age" ref={boite} style={{ "--a": 0.667 } as React.CSSProperties}>
      <div className="ag-in">
        <h2>Quel âge a votre matelas{"\u00a0"}?</h2>
        <div className="ag-s" ref={scene} {...glisse}>
          <p className={"ag-n" + (a ? "" : " neuf")} aria-hidden="true">{a ? <>{a}<small>{a === 1 ? "an" : "ans"}{a === MAX && <><br />et plus</>}</small></> : "Neuf"}</p>
          {AGES.map((g) => <img key={g} src={`${D}${String(g).padStart(2, "0")}.webp`} srcSet={`${D}m/${String(g).padStart(2, "0")}.webp 1000w, ${D}${String(g).padStart(2, "0")}.webp 1600w`} sizes="(max-width: 860px) 100vw, 860px" width={1600} height={1120} alt={g === 10 ? "Un matelas de dix ans : sous le manche à balai posé en travers, on voit le creux" : ""} style={{ opacity: g === 10 ? 1 : 0 }} loading="lazy" decoding="async" draggable={false} />)}
        </div>
        <div className="ag-r" ref={rang} role="slider" tabIndex={0} aria-label="L'âge de votre matelas" aria-valuemin={0} aria-valuemax={MAX} aria-valuenow={a} aria-valuetext={`${an}. ${v.t}`} onKeyDown={touches}
          onPointerDown={(ev) => { ev.currentTarget.setPointerCapture(ev.pointerId); sur(ev); }} onPointerMove={(ev) => { if (ev.currentTarget.hasPointerCapture(ev.pointerId)) sur(ev); }} onPointerUp={cale}>
          <span className="ag-f" aria-hidden="true">{Array.from({ length: MAX + 1 }, (_, i) => <i key={i} className={i % 5 ? undefined : "g"} />)}</span><span className="ag-c" ref={curseur} aria-hidden="true"><b /></span>
          <span className="ag-l" aria-hidden="true"><span>Neuf</span><span>5 ans</span><span>10 ans</span><span>15 ans</span></span>
        </div>
        <div className="ag-d"><p className="ag-t"><b>{v.t}</b><span>{v.d}</span></p>
          {change ? <Link className="bouton bouton-or" href={`/produit/${P.slug}`}>Choisir ma taille</Link>
            : a >= 8 ? <button type="button" className="bouton bouton-or" onClick={() => { e.current.touche = true; filmer(e.current.x, 0, 1500, () => setChange(true)); }}>Changer mon matelas</button>
            : a > 0 ? <Link className="bouton bouton-ligne" href="/accessoires-literie">Voir les protections</Link>
            : <Link className="bouton bouton-ligne" href="/matelas">Voir les matelas</Link>}</div>
      </div>
    </section>
  );
}
