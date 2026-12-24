"use client";
// « Mousse ou latex ? » : les deux matelas sur le même lit. On déplace la ligne pour les comparer, puis on achète juste en dessous.
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowsHorizontal } from "@phosphor-icons/react/dist/ssr";
import { euros } from "@/data/catalogue";
import { TAILLES_LIT, taille } from "@/lib/boutique";
import { MATELAS } from "@/lib/lits";
import { voler } from "@/lib/voler";
import { usePanier } from "./Panier";
import { IMG, calques, largeur, place, projeter } from "./net/studio";

const DIMS = ["140 × 190", "160 × 200"];
// à gauche de la ligne le latex, à droite la mousse : même ordre que les cartes
const COTES = [
  { cle: "lat", p: MATELAS.find((p) => p.slug.includes("latex"))!, titre: "Latex", dit: "Souple aux épaules et aux hanches, il soutient tout le dos.", essai: "14 jours pour changer d'avis" },
  { cle: "mou", p: MATELAS[0], titre: "Mousse", dit: "Ferme et régulier, 21 cm d'épaisseur, au meilleur prix.", essai: "15 jours d'essai, satisfait ou remboursé" },
] as const;

export default function Comparer() {
  const { ajouter } = usePanier();
  const [dim, setDim] = useState(DIMS[0]), t = TAILLES_LIT.find((x) => x.dim === dim)!, T = t.l as 140 | 160;
  const cadre = useRef<HTMLDivElement>(null), dessus = useRef<HTMLDivElement>(null), ligne = useRef<SVGSVGElement>(null), poignee = useRef<HTMLDivElement>(null), curseur = useRef<HTMLInputElement>(null), part = useRef(0.5), tire = useRef(false);
  // la coupe suit le lit : du mur jusqu'au pied, puis elle descend devant
  const couper = useCallback((f: number) => {
    part.current = f; const w = t.l / 100, x = (f - 0.5) * w, pied = 1 - t.L / 100, A = projeter(x, 1, 0.62), B = projeter(x, pied + 0.012, 0.607), C = projeter(x, pied, 0.378), pc = (p: number[]) => `${(p[0] * 100).toFixed(2)}% ${(p[1] * 100).toFixed(2)}%`;
    if (dessus.current) dessus.current.style.clipPath = `polygon(0 0, ${(A[0] * 100).toFixed(2)}% 0, ${pc(A)}, ${pc(B)}, ${pc(C)}, ${(C[0] * 100).toFixed(2)}% 100%, 0 100%)`;
    ligne.current?.querySelectorAll("polyline").forEach((l) => l.setAttribute("points", [A, B, C].map((p) => `${(p[0] * 100).toFixed(2)},${(p[1] * 92).toFixed(2)}`).join(" ")));
    if (poignee.current) { poignee.current.style.left = `${((B[0] + C[0]) / 2) * 100}%`; poignee.current.style.top = `${((B[1] + C[1]) / 2) * 100}%`; }
    if (curseur.current) curseur.current.value = String(Math.round(f * 100));
  }, [t]);
  useEffect(() => { couper(part.current); }, [couper]);
  // la première fois qu'on la voit, la ligne bouge un peu : on comprend qu'elle se déplace
  useEffect(() => {
    const e = cadre.current; if (!e || matchMedia("(prefers-reduced-motion: reduce)").matches) return; let r = 0;
    const o = new IntersectionObserver(([v]) => {
      if (!v.isIntersecting) return; o.disconnect(); const t0 = performance.now(); const pas = (n: number) => { const k = Math.min(1, (n - t0) / 1100); if (tire.current) return; couper(0.5 + 0.26 * Math.sin(k * Math.PI * 2) * (1 - k)); if (k < 1) r = requestAnimationFrame(pas); }; r = requestAnimationFrame(pas);
    }, { threshold: 0.6 }); o.observe(e); return () => { o.disconnect(); cancelAnimationFrame(r); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const suivre = (e: React.PointerEvent) => { const r = cadre.current!.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, w = t.l / 100, pied = 1 - t.L / 100; let a = 0.05, b = 0.95; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (projeter((m - 0.5) * w, pied, 0.5)[0] < x) a = m; else b = m; } couper((a + b) / 2); };
  const fond = calques({ T, mat: "mou", som: true, sur: false, ore: 2, fait: false }), Img = ({ n }: { n: string }) => <img src={`${IMG}${n}.webp`} srcSet={`${IMG}m/${n}.webp ${Math.round(800 * largeur(n))}w, ${IMG}${n}.webp ${Math.round(1250 * largeur(n))}w`} sizes={`(max-width: 900px) ${Math.round(100 * largeur(n))}vw, ${Math.round(760 * largeur(n))}px`} alt="" style={place(n)} loading="lazy" draggable={false} />;
  return (
    <section className="pl cp" id="comparatif">
      <div className="in cp-tete">
        <h2>Mousse ou latex ?<br />Les deux sur le même lit</h2>
        <div className="cp-dims" role="group" aria-label="Taille du matelas">{DIMS.map((d) => <button key={d} type="button" aria-pressed={dim === d} onClick={() => setDim(d)}>{d}</button>)}</div>
      </div>
      <div className="in cp-corps">
        <div className="cp-scene" ref={cadre} role="group" aria-label="Un lit : le matelas latex à gauche, le matelas mousse à droite" onPointerDown={(e) => { tire.current = true; e.currentTarget.setPointerCapture(e.pointerId); suivre(e); }} onPointerMove={(e) => { if (tire.current) suivre(e); }} onPointerUp={() => { tire.current = false; }} onPointerCancel={() => { tire.current = false; }}>
          <div className="cn-plan" key={T}>{fond.map((n, k) => n && <div className="cq" key={k} style={{ zIndex: k < 3 ? k : k + 1 }}><Img n={n} /></div>)}<div className="cq" ref={(e) => { dessus.current = e; if (e) couper(part.current); }} style={{ zIndex: 3 }}><Img n={`lat-${T}`} /></div></div>
          <b className="cp-nom g" aria-hidden="true">Latex</b><b className="cp-nom d" aria-hidden="true">Mousse</b>
          <svg ref={ligne} className="cp-ligne" viewBox="0 0 100 92" preserveAspectRatio="none" aria-hidden="true"><polyline /><polyline /></svg>
          <div ref={poignee} className="cp-poignee"><span><ArrowsHorizontal size={24} weight="bold" aria-hidden /><input ref={curseur} type="range" min={5} max={95} defaultValue={50} aria-label="Montrer plus de latex ou plus de mousse" onChange={(e) => couper(+e.target.value / 100)} /></span></div>
        </div>
        <div className="cp-cartes">
          {COTES.map((c) => { const x = taille(c.p, dim); return (
            <article key={c.cle} className="cp-carte">
              <img src={`${IMG}pres-${c.cle}.webp`} alt={`${c.titre} : le tissu de près`} width={1250} height={1150} loading="lazy" />
              <div>
                <h3>{c.titre}</h3><p>{c.dit}</p>
                <p className="cp-prix"><strong>{x?.prix != null ? euros(x.prix) : "Prix sur demande"}</strong>{x?.exemple && <small>prix d'exemple</small>}</p>
                <p className="cp-essai">{c.essai}. Fabriqué en France.</p>
                {x?.prix != null ? <button type="button" className="bouton bouton-or" onClick={async (e) => { await voler(e.currentTarget.closest("article")); ajouter([{ slug: c.p.slug, dim, qte: 1 }]); }}>Ajouter<span> au panier</span></button> : <Link className="bouton bouton-or" href={`/commander?produit=${c.p.slug}&taille=${encodeURIComponent(dim)}`}>Demander le prix</Link>}
                <Link className="cp-fiche" href={`/produit/${c.p.slug}`}>Voir la fiche</Link>
              </div>
            </article>); })}
        </div>
      </div>
    </section>
  );
}
