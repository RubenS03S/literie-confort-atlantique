"use client";
// « Posez la main dessus » : on ne peut pas toucher un matelas à travers un écran, alors on appuie, et chaque matière répond à sa façon.
// La mousse reprend sa place tout de suite, le latex repousse, la mémoire de forme garde l'empreinte puis l'efface.
// Douze images par matière (une main qui s'enfonce), fondues entre elles : aussi net que la photo du tissu.
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PRODUITS, euros, prixDepuis } from "@/data/catalogue";
import { quandVu } from "@/lib/vu";
import ZONES from "@/data/main-zone.json";

const D = process.env.NEXT_PUBLIC_DEMO === "1" ? "main/" : "/main/", C = 1080, FOND = 11; // C : le côté de l'image
/** Par matière : le coin de la partie qui bouge, et ses images (0 : au repos, 11 : au fond, 12 : bombé). */
const Z = ZONES as unknown as Record<string, { z: [number, number]; i: number[] }>;
type M = { k: string; slug: string; nom: string; mot: string; dit: string; b: string; /** vitesses, en millisecondes : à l'appui, au retour */ va: (x: number) => number; vient: number; garde: number; /** il rebondit : une image de plus, le tissu un peu bombé */ rebond?: boolean };
const MAT: M[] = [
  { k: "mousse", slug: "matelas-mousse-21-cm", nom: "Mousse", mot: "Ferme", dit: "Elle s'enfonce peu et reprend sa place tout de suite.", b: "Voir le matelas mousse", va: () => 85, vient: 75, garde: 0 },
  { k: "latex", slug: "matelas-latex-mal-de-dos", nom: "Latex", mot: "Souple", dit: "Il s'enfonce en douceur, puis il repousse la main.", b: "Voir le matelas latex", va: () => 190, vient: 130, garde: 0, rebond: true },
  { k: "sur", slug: "surmatelas-royal-palace", nom: "Mémoire de forme", mot: "Enveloppant", dit: "Il garde la forme de la main, puis l'efface doucement.", b: "Voir le surmatelas", va: (x) => 170 + 620 * x, vient: 1350, garde: 450 },
];
const prix = (slug: string) => { const p = PRODUITS.find((x) => x.slug === slug)!, m = prixDepuis(p); return m === null ? null : { t: (p.tailles.length > 1 ? "dès " : "") + euros(m), ex: p.tailles.find((x) => x.prix === m)?.exemple }; };

export default function PoserMain() {
  const [m, setM] = useState(0), [pris, setPris] = useState(false), [pret, setPret] = useState(-1);
  const boite = useRef<HTMLElement>(null), toile = useRef<HTMLCanvasElement>(null);
  const e = useRef({ x: 0, v: 0, but: 0, raf: 0, av: 0, lache: 0, pose: 0, m: 0, voulu: 0, touche: false, demo: 0, jeux: {} as Record<string, { i: number; im: HTMLImageElement }[]> });

  const peindre = useCallback(() => {
    const s = e.current, k = MAT[s.m].k, I = s.jeux[k], [zx, zy] = Z[k].z, c = toile.current?.getContext("2d"); if (!I || !c) return;
    const f = Math.max(0, s.x) * FOND, S = I.filter((q) => q.i <= FOND), pose = (q: { im: HTMLImageElement }, o: number) => { c.globalAlpha = o; c.drawImage(q.im, zx, zy); }; c.globalAlpha = 1; c.drawImage(I[0].im, 0, 0);
    const bombe = I.find((q) => q.i > FOND); if (s.x < 0 && bombe) pose(bombe, Math.min(1, -s.x / 0.24));
    let n = 0; while (n < S.length - 2 && S[n + 1].i <= f) n++; const p = (f - S[n].i) / (S[n + 1].i - S[n].i); if (n > 0) pose(S[n], 1); if (p > 0.004) pose(S[n + 1], Math.min(1, p)); c.globalAlpha = 1;
  }, []);
  const bouger = useCallback(() => {
    const s = e.current; if (s.raf) return; s.av = performance.now();
    const pas = (h: number) => {
      const dt = Math.min(48, h - s.av), k = MAT[s.m]; s.av = h; const monte = s.but > s.x && s.but > 0;
      if (!monte && k.rebond) { for (let n = 0; n < 4; n++) { s.v += (-230 * s.x - 12.5 * s.v) * (dt / 4000); s.x += (s.v * dt) / 4000; } if (Math.abs(s.x) < 0.006 && Math.abs(s.v) < 0.12) s.x = s.v = 0; peindre(); s.raf = s.x === 0 && s.v === 0 ? 0 : requestAnimationFrame(pas); return; }
      s.v = 0; if (monte || h - s.lache > k.garde) s.x += (s.but - s.x) * (1 - Math.exp(-dt / (monte ? k.va(s.x) : k.vient)));
      if (Math.abs(s.but - s.x) < 0.0035) s.x = s.but; peindre(); s.raf = s.x === s.but ? 0 : requestAnimationFrame(pas);
    };
    s.raf = requestAnimationFrame(pas);
  }, [peindre]);
  const appuyer = useCallback((oui: boolean) => {
    const s = e.current; if (!oui && s.but === 0) return; s.but = oui ? 1 : 0; toile.current?.parentElement?.classList.toggle("bas", oui); if (!oui) s.lache = performance.now();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { s.x = s.but; peindre(); } else bouger();
  }, [bouger, peindre]);
  // la main se pose une fois toute seule, pour montrer que ça se touche
  const montrer = useCallback((attente: number) => { const s = e.current; clearTimeout(s.demo); if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; s.demo = window.setTimeout(() => { appuyer(true); s.demo = window.setTimeout(() => appuyer(false), MAT[s.m].k === "sur" ? 1500 : 950); }, attente); }, [appuyer]);

  const charger = useCallback((n: number) => { // les images d'une matière, prêtes à être peintes
    const s = e.current, k = MAT[n].k; if (s.jeux[k]) return Promise.resolve();
    return Promise.all(Z[k].i.map((i) => { const im = new Image(); im.src = `${D}${k}-${String(i).padStart(2, "0")}.webp`; return im.decode().then(() => ({ i, im })); })).then((I) => { s.jeux[k] = I; });
  }, []);
  useEffect(() => {
    const b = boite.current!, s = e.current; let fini = false;
    const o = new IntersectionObserver(([x]) => { if (!x.isIntersecting) return; o.disconnect(); charger(0).then(() => { if (!fini) { peindre(); setPret(0); } }).catch(() => {}); }, { rootMargin: "600px" }); o.observe(b);
    const v = quandVu(toile.current!, 0.7, () => { charger(0).then(() => { if (fini) return; if (!s.touche) montrer(450); charger(2).then(() => charger(1)).catch(() => {}); }).catch(() => {}); });
    const dehors = () => appuyer(false); window.addEventListener("blur", dehors);
    return () => { fini = true; o.disconnect(); v(); window.removeEventListener("blur", dehors); clearTimeout(s.demo); cancelAnimationFrame(s.raf); s.raf = 0; };
  }, [appuyer, charger, montrer, peindre]);

  const choisir = (n: number) => { setM(n); e.current.voulu = n; charger(n).then(() => { const s = e.current; if (s.m === n || s.voulu !== n) return; clearTimeout(s.demo); s.m = n; s.x = s.v = s.but = 0; peindre(); setPret(n); montrer(160); }).catch(() => {}); };
  const pose = (ev: React.PointerEvent) => { if (ev.button) return; const s = e.current; clearTimeout(s.demo); s.touche = true; s.pose = performance.now(); setPris(true); ev.currentTarget.setPointerCapture(ev.pointerId); if (ev.pointerType !== "mouse") navigator.vibrate?.(9); appuyer(true); };
  // un simple coup de doigt laisse quand même le temps de voir la main s'enfoncer
  const leve = () => { const s = e.current, reste = (MAT[s.m].k === "sur" ? 620 : 320) - (performance.now() - s.pose); if (reste <= 0 || !s.but) return appuyer(false); clearTimeout(s.demo); s.demo = window.setTimeout(() => appuyer(false), reste); };
  const annule = () => { clearTimeout(e.current.demo); appuyer(false); };
  const a = MAT[m], x = prix(a.slug);
  return (
    <section className="pl pm" id="posez-la-main" ref={boite}>
      <div className="pm-in">
        <div className="pm-h"><h2>Posez la main dessus</h2><p>Appuyez sur le tissu et gardez le doigt.</p></div>
        <button type="button" className={"pm-s" + (pris ? " pris" : "")} aria-label={`Appuyer sur le tissu : ${a.nom}`} onPointerDown={pose} onPointerUp={leve} onPointerCancel={annule} onContextMenu={(ev) => ev.preventDefault()}
          onKeyDown={(ev) => { if ((ev.key === " " || ev.key === "Enter") && !ev.repeat) { e.current.touche = true; e.current.pose = performance.now(); setPris(true); clearTimeout(e.current.demo); appuyer(true); } }} onKeyUp={leve} onBlur={annule}>
          <img src={`${D}mousse-00.webp`} width={C} height={C} alt="" loading="lazy" decoding="async" draggable={false} />
          <canvas ref={toile} width={C} height={C} className={pret >= 0 ? "la" : undefined} aria-hidden="true" />
          <span className="pm-a" aria-hidden="true" />
        </button>
        <div className="pm-c" role="radiogroup" aria-label="La matière">
          {MAT.map((q, i) => { const y = prix(q.slug); return (
            <label key={q.k}><input type="radio" name="pm-matiere" checked={i === m} onChange={() => choisir(i)} />
              <img src={`${D}t-${q.k}.webp`} width={160} height={160} alt="" loading="lazy" draggable={false} /><b>{q.nom}</b><span className="pm-o"><i>{q.mot}.</i> {q.dit}</span>{y && <small>{y.t}</small>}</label>); })}
        </div>
        <div className="pm-d"><p className="pm-m"><b>{a.mot}</b>{x && <span>{x.t}{x.ex && <small>prix d'exemple</small>}</span>}</p><p className="pm-q">{a.dit}</p>
          <Link className="bouton bouton-or" href={`/produit/${a.slug}`}>{a.b}</Link></div>
      </div>
    </section>
  );
}
