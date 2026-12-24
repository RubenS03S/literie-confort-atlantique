"use client";
// « Le lit complet, pièce par pièce » : le lit flotte en morceaux, puis il se monte tout seul quand on arrive dessus, et le prix monte avec lui.
// « Voir chaque pièce » le démonte : on enlève ce qu'on a déjà, le prix baisse. Chaque pièce est une image détourée, qui bouge sans jamais trembler.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { DEPART, OREILLER, SOMMIER, SUR, lignesDe, normaliser, ticketDe, type Config } from "@/lib/lits";
import { euros } from "@/data/catalogue";
import { quandVu } from "@/lib/vu";
import G from "@/data/lit-pieces.json";
import { usePanier } from "./Panier";
import Prix from "./Prix";

const D = process.env.NEXT_PUBLIC_DEMO === "1" ? "pieces/" : "/pieces/", DIM = "140 × 190";
type Cle = "som" | "mat" | "sur" | "cou" | "ore";
// h : la hauteur où la pièce flotte, en étages
const PIECES: { k: Cle; nom: string; h: number; /** la hauteur de son étiquette, en centièmes de la largeur */ y: number; slug?: string }[] = [
  { k: "som", nom: "Sommier", h: 0, y: 18.5, slug: SOMMIER.slug }, { k: "mat", nom: "Matelas", h: 1, y: 35, slug: DEPART.mat }, { k: "sur", nom: "Surmatelas", h: 1.95, y: 50.5, slug: SUR.slug },
  { k: "cou", nom: "Couette", h: 2.62, y: 66.5 }, { k: "ore", nom: "2 oreillers", h: 4.05, y: 90, slug: OREILLER.slug }];
const BOITES = G.pieces as unknown as Record<string, [number, number, number, number]>, COU = G.couette as unknown as { l: number; h: number; x: number; y: number; w: number; sim: number[]; b: [number, number, number, number][] };
const pos = ([x, y, w]: [number, number, number, number]) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%` });
const doux = (u: number) => 1 - (1 - u) ** 3;

export default function LitPieces() {
  const { ajouter } = usePanier();
  const [pose, setPose] = useState(PIECES.length), [ouvert, setOuvert] = useState(false), [cf, setCf] = useState<Config>({ ...DEPART, dim: DIM, sur: true, ore: 2 }), [pret, setPret] = useState(false);
  const boite = useRef<HTMLElement>(null), scene = useRef<HTMLDivElement>(null), toile = useRef<HTMLCanvasElement>(null), minuteur = useRef(0), touche = useRef(false);
  const cou = useRef({ I: [] as HTMLImageElement[], s: 71, raf: 0 });
  const a = (k: Cle) => (k === "som" ? cf.som : k === "sur" ? cf.sur : k === "ore" ? cf.ore > 0 : true);
  const lignes = useMemo(() => lignesDe(normaliser(cf)), [cf]), tk = useMemo(() => ticketDe(lignes), [lignes]);
  const total = useMemo(() => ticketDe(lignes.filter((l) => { const i = PIECES.findIndex((p) => p.slug === l.slug); return ouvert || i < pose; })).total, [lignes, pose, ouvert]);

  // la couette : une vraie chute de tissu, calculée d'avance ; s = l'instant de la chute
  const peindre = useCallback(() => {
    const c = toile.current?.getContext("2d"), { I, s } = cou.current; if (!c || !I.length) return;
    let i = COU.sim.length - 2; while (i > 0 && COU.sim[i] > s) i--;
    // pendant la chute, une vraie image par instant ; ensuite, quand elle ne bouge presque plus, on fond
    let f = Math.min(1, (s - COU.sim[i]) / (COU.sim[i + 1] - COU.sim[i])); if (COU.sim[i + 1] - COU.sim[i] <= 0.5) f = Math.round(f);
    c.clearRect(0, 0, COU.l, COU.h); c.globalAlpha = 1; if (f < 0.999) c.drawImage(I[i], ...COU.b[i]); if (f > 0.001) { c.globalAlpha = f; c.drawImage(I[i + 1], ...COU.b[i + 1]); c.globalAlpha = 1; }
  }, []);
  const tomber = useCallback((vers: number, d: number, attente = 0) => {
    const e = cou.current; cancelAnimationFrame(e.raf); if (matchMedia("(prefers-reduced-motion: reduce)").matches) { e.s = vers; peindre(); return; }
    const de = Math.min(e.s, vers < 20 ? 17 : 71), t0 = performance.now() + attente; const pas = (h: number) => { const u = Math.max(0, Math.min(1, (h - t0) / d)); e.s = de + (vers - de) * (vers > de ? u : doux(u)); if (u >= 1 && vers > 20) e.s = 71; peindre(); if (u < 1) e.raf = requestAnimationFrame(pas); }; e.raf = requestAnimationFrame(pas);
  }, [peindre]);

  const monter = useCallback((depuis = 0) => { // une pièce après l'autre, du sommier aux oreillers
    clearInterval(minuteur.current); setOuvert(false); let n = depuis; const suite = () => { n++; setPose(n); if (PIECES[n - 1].k === "cou") tomber(30, 950, 160); if (n >= PIECES.length) clearInterval(minuteur.current); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { cou.current.s = 71; peindre(); setPose(PIECES.length); return; }
    suite(); minuteur.current = window.setInterval(suite, 430);
  }, [peindre, tomber]);
  const demonter = useCallback(() => { clearInterval(minuteur.current); setPose(0); setOuvert(true); tomber(COU.sim[0], 620); }, [tomber]);

  useEffect(() => {
    const b = boite.current!, calme = matchMedia("(prefers-reduced-motion: reduce)").matches; let fini = false;
    const charge = () => Promise.all(COU.sim.map((_, i) => { const im = new Image(); im.src = `${D}cou-${String(i).padStart(2, "0")}.webp`; return im.decode().then(() => im); })).then((I) => { if (fini) return; cou.current.I = I; peindre(); setPret(true); });
    const o = new IntersectionObserver(([x]) => { if (!x.isIntersecting) return; o.disconnect(); if (!calme) { setPose(0); cou.current.s = COU.sim[0]; } charge().catch(() => {}); }, { rootMargin: "500px" }); o.observe(b);
    const v = quandVu(scene.current!, 0.82, () => { if (calme) return; let k = 0; const essai = () => { if (fini || touche.current) return; if (cou.current.I.length || k++ > 20) monter(); else window.setTimeout(essai, 150); }; window.setTimeout(essai, 900); });
    return () => { fini = true; o.disconnect(); v(); clearInterval(minuteur.current); cancelAnimationFrame(cou.current.raf); };
  }, [monter, peindre]);

  const bascule = (k: Cle) => setCf((c) => (k === "som" ? { ...c, som: !c.som } : k === "sur" ? { ...c, sur: !c.sur } : k === "ore" ? { ...c, ore: c.ore ? 0 : 2 } : c));
  const fini = pose >= PIECES.length, bas = fini && !cf.sur; // sans surmatelas, la couette et les oreillers descendent de 7 cm
  const prixDe = (p: (typeof PIECES)[number]) => { if (!p.slug) return null; const l = ticketDe([{ slug: p.slug, dim: p.k === "ore" ? OREILLER.tailles[0].dimensions : DIM, qte: p.k === "ore" ? 2 : 1 }]).lignes[0]; return l.prix; };
  const exemple = tk.lignes.some((l) => l.exemple);
  return (
    <section className={"pl lp" + (ouvert ? " ouvert" : pose === 0 ? " avant" : "") + (fini ? " monte" : "")} id="piece-par-piece" ref={boite}>
      <div className="lp-in">
        <h2>Le lit complet, pièce par pièce</h2>
        <div className="lp-s" ref={scene}>
          <div className="lp-lit" role="img" aria-label={`Un lit en ${DIM} : sommier, matelas${cf.sur ? ", surmatelas" : ""}, couette${cf.ore ? " et oreillers" : ""}`}>
            <img className={"lp-o o-som" + (pose > 0 ? " la" : "") + (cf.som ? "" : " sans")} src={`${D}o-som.webp`} style={pos(BOITES["o-som"])} alt="" loading="lazy" draggable={false} />
            {PIECES.map((p, i) => { const la = i < pose, style = { ...pos(BOITES[p.k] ?? [0, 0, 100, 100]), "--h": p.h } as React.CSSProperties, sans = !a(p.k) ? " sans" : "", b7 = bas && (p.k === "cou" || p.k === "ore") ? " bas" : ""; return p.k === "cou"
              ? <span key="cou" className="lp-g"><img className={"lp-o" + (la ? " la" : "") + b7} src={`${D}o-cou.webp`} style={pos(BOITES["o-cou"])} alt="" loading="lazy" draggable={false} />
                  <canvas ref={toile} width={COU.l} height={COU.h} className={"lp-p cou" + (la ? " la" : "") + b7} style={{ left: `${COU.x}%`, top: `${COU.y}%`, width: `${COU.w}%`, "--h": p.h } as React.CSSProperties} aria-hidden="true" />
                  {!pret && <img className={"lp-p" + (la ? " la" : "") + b7} src={`${D}cou-fin.webp`} style={{ ...pos(BOITES["cou-fin"]), "--h": p.h } as React.CSSProperties} alt="" loading="lazy" draggable={false} />}</span>
              : <span key={p.k} className="lp-g">{i > 0 && <img className={"lp-o" + (la && !sans && a(PIECES[i - 1].k) ? " la" : "") + b7} src={`${D}o-${p.k}.webp`} style={pos(BOITES["o-" + p.k])} alt="" loading="lazy" draggable={false} />}
                  <img className={"lp-p" + (la ? " la" : "") + sans + b7} src={`${D}${p.k}.webp`} style={style} alt="" loading="lazy" draggable={false} /></span>; })}
          </div>
          <ul className="lp-n" aria-label="Les pièces du lit">
            {PIECES.map((p) => { const x = prixDe(p), fixe = p.k === "mat"; return <li key={p.k} style={{ "--y": p.y } as React.CSSProperties} className={a(p.k) ? undefined : "sans"}>
              {p.k === "cou" ? <Link href="/oreillers-couettes#quelle-couette" tabIndex={ouvert ? 0 : -1}><b>{p.nom}</b><span>La choisir</span></Link>
                : <button type="button" aria-pressed={a(p.k)} disabled={fixe} tabIndex={ouvert ? 0 : -1} onClick={() => bascule(p.k)}><b>{p.nom}</b><span>{x === null ? "sur demande" : euros(x)}{!fixe && <i aria-hidden="true">{a(p.k) && <Check size={12} weight="bold" />}</i>}</span></button>}</li>; })}
          </ul>
        </div>
        <div className="lp-d">
          <p className="lp-t">{tk.complet ? <Prix n={total} /> : <span>Prix sur demande</span>}{exemple && <i>prix d'exemple</i>}<small>{ouvert ? "Touchez ce que vous avez déjà" : `En ${DIM}, livré et installé`}</small></p>
          <div className="lp-b">{tk.complet ? <button type="button" className="bouton lp-a" onClick={() => ajouter(lignes)}>Ajouter ce lit</button>
            : <a className="bouton lp-a" href="#rappel" data-sujet={`lit ${DIM}, ${["matelas mousse 21 cm", cf.som && "sommier", cf.sur && "surmatelas Royal Palace", cf.ore > 0 && "2 oreillers"].filter(Boolean).join(", ")}`}>Demander le prix</a>}
            <button type="button" className="bouton bouton-ligne lp-v" onClick={() => { touche.current = true; if (ouvert || !fini) monter(ouvert ? 0 : pose); else demonter(); }}>{ouvert ? "Remonter le lit" : "Voir chaque pièce"}</button></div>
        </div>
      </div>
    </section>
  );
}
