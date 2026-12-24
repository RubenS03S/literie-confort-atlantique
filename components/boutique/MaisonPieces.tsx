"use client";
// « C'est pour quelle pièce ? » : la maison ouverte, comme une maison de poupée. Ses lampes s'allument une à une, puis on touche une pièce :
// la nuit tombe, il ne reste que sa lampe, la vue s'approche, et la fiche donne le bon lit avec son prix. De grandes images nettes, qu'on déplace : rien ne tremble.
import { type CSSProperties, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowsOut } from "@phosphor-icons/react/dist/ssr";
import { ticketDe } from "@/lib/lits";
import { euros } from "@/data/catalogue";
import { quandVu } from "@/lib/vu";
import { usePanier, type Ligne } from "./Panier";

const D = process.env.NEXT_PUBLIC_DEMO === "1" ? "maison/" : "/maison/", W = 2400, H = 2535;
// v : ce qu'on regarde (centre en % de l'image, grossissement). z : la pièce entière, à toucher (gauche, haut, droite, bas en %). r : ce que sa lampe éclaire. p : où l'on pose le point.
type Piece = { nom: string; dit: string; lignes?: Ligne[]; prix?: string; b: string; h?: string; v: [number, number, number]; z: [number, number, number, number]; r?: string; p: [number, number] };
/** Le contour d'une pièce, rentré d'un cheveu pour que le bord reste dans l'ombre. */
const boite = ([a, b, c, d]: Piece["z"], m = 0.12) => `${a + m}% ${b + m}%,${c - m}% ${b + m}%,${c - m}% ${d - m}%,${a + m}% ${d - m}%`;
const place = ([a, b, c, d]: Piece["z"]): CSSProperties => ({ left: `${a}%`, top: `${b}%`, width: `${c - a}%`, height: `${d - b}%` });
const lit = (slug: string, dim: string, sommier: boolean): Ligne[] => [{ slug, dim, qte: 1 }, ...(sommier ? [{ slug: "sommier", dim, qte: 1 }] : [])];
const P: Piece[] = [
  { nom: "Votre chambre", dit: "Matelas latex, spécial mal de dos, et son sommier en 160 × 200.", lignes: lit("matelas-latex-mal-de-dos", "160 × 200", true), b: "Ajouter les deux", v: [30.7, 53.6, 2.28], z: [11.35, 40.64, 48.99, 65.53], p: [30.2, 56] },
  { nom: "La chambre d'amis", dit: "Matelas mousse et sommier en 140 × 190. Livrés et installés.", lignes: lit("matelas-mousse-21-cm", "140 × 190", true), b: "Ajouter les deux", v: [69.3, 53.6, 2.28], z: [51.01, 40.64, 88.65, 65.53], p: [69.8, 56] },
  { nom: "La chambre d'enfant", dit: "Matelas mousse ferme en 90 × 190. 15\u00a0jours pour l'essayer.", lignes: lit("matelas-mousse-21-cm", "90 × 190", false), b: "Ajouter", v: [50.5, 28.6, 2.02], z: [21, 15, 79, 38.25], r: "10% 38.25%,50% 6.7%,90% 38.25%", p: [57, 32] },
  { nom: "Le salon", dit: "Fauteuil releveur Bordeaux. Il s'allonge et vous aide à vous lever.", prix: "fauteuil-relax-bordeaux", b: "Voir le fauteuil", h: "/produit/fauteuil-relax-bordeaux", v: [30.7, 81.4, 2.28], z: [11.35, 68.09, 48.99, 93.83], p: [33, 85] },
  { nom: "L'escalier", dit: "Ça, c'est pour nous. On monte tout, on installe, et l'ancien lit repart.", b: "Comment on livre", h: "/livraison-installation-gratuite", v: [69.3, 81.4, 2.28], z: [51.01, 68.09, 88.65, 93.83], p: [70, 82] },
];
const TOUT: Piece["v"] = [50, 50, 1], ALLUME = [2, 0, 1, 4, 3], FINI = 6; // l'ordre des lampes à l'ouverture ; FINI : tout est allumé, il fait jour
const vars = ([x, y, z]: Piece["v"]) => ({ "--x": x, "--y": y, "--z": z }) as CSSProperties;
const prixDe = (a: Piece) => { if (!a.lignes && !a.prix) return { n: "Gratuit" }; const t = ticketDe(a.lignes ?? [{ slug: a.prix!, dim: "Gris", qte: 1 }]); return t.complet ? { n: euros(t.total), ex: t.lignes.some((l) => l.exemple) } : { n: "Prix sur demande", rien: true }; };

export default function MaisonPieces() {
  const { ajouter } = usePanier();
  const [k, setK] = useState(-1), [net, setNet] = useState(false), [vif, setVif] = useState(false), [lampes, setLampes] = useState(FINI), [grande, setGrande] = useState(false);
  const boiteR = useRef<HTMLElement>(null), liste = useRef<HTMLUListElement>(null), ici = useRef(-1), cible = useRef(-1), verrou = useRef(0), doigt = useRef<[number, number]>([0, 0]), touche = useRef(false);
  const voir = useCallback((n: number) => { setK(n); ici.current = n; setNet(true); setVif(true); setLampes(FINI); touche.current = true; }, []);
  const montrer = (n: number) => {
    const u = liste.current, c = u?.children[n] as HTMLElement | undefined; voir(n);
    if (u && c && u.scrollWidth > u.clientWidth + 4) { cible.current = n; clearTimeout(verrou.current); verrou.current = window.setTimeout(() => { cible.current = -1; }, 700); u.scrollTo({ left: c.offsetLeft - (u.children[0] as HTMLElement).offsetLeft, behavior: "smooth" }); }
  };
  // à l'ouverture, une seule fois : la maison est éteinte, puis les lampes s'allument une à une et le jour se lève
  useLayoutEffect(() => { if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setLampes(0); }, []);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let fini = false, t = 0; const b = boiteR.current!;
    const v = quandVu(b.querySelector(".ms-vue")!, 0.45, () => {
      const jour = () => { if (!fini && !touche.current) { setVif(true); setLampes(FINI); } }, secours = window.setTimeout(jour, 3000), pas = (n: number) => { if (fini || touche.current) return; setVif(true); setLampes(n); t = window.setTimeout(() => (n < ALLUME.length ? pas(n + 1) : jour()), n < ALLUME.length ? 270 : 520); };
      Promise.all([...b.querySelectorAll<HTMLImageElement>(".ms-0, .ms-c")].slice(0, 2).map((i) => i.decode())).then(() => { clearTimeout(secours); t = window.setTimeout(() => pas(1), 350); }).catch(() => {});
    });
    return () => { fini = true; v(); clearTimeout(t); };
  }, []);
  // les fiches : celle qui est devant choisit la pièce
  useEffect(() => {
    const u = liste.current; if (!u) return; let bouge = false; const parti = () => { bouge = true; };
    const o = new IntersectionObserver((L) => {
      if (!bouge || u.scrollWidth <= u.clientWidth + 4) return;
      const e = L.filter((x) => x.intersectionRatio >= 0.75).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (ici.current < 0 && cible.current < 0 && u.scrollLeft > 6) voir(0);
      if (!e) return; const n = [...u.children].indexOf(e.target); if (n === ici.current || (cible.current >= 0 && cible.current !== n) || (n === 0 && ici.current < 0)) return; voir(n);
    }, { root: u, threshold: [0.75, 0.96] });
    [...u.children].forEach((c) => o.observe(c)); u.addEventListener("touchstart", parti, { passive: true }); u.addEventListener("wheel", parti, { passive: true });
    // les images de l'ouverture d'abord ; la grande, celle qu'on voit de près, ensuite
    let fini = false; const b = boiteR.current!, i = new Image();
    const q = new IntersectionObserver(([x]) => {
      if (!x.isIntersecting) return; q.disconnect(); setNet(true);
      Promise.all([...b.querySelectorAll<HTMLImageElement>(".ms-0, .ms-j")].map((m) => { m.loading = "eager"; return m.decode().catch(() => {}); })).then(() => { i.src = `${D}jour.webp`; return i.decode(); }).then(() => { if (!fini) setGrande(true); }).catch(() => {});
    }, { rootMargin: "500px" }); q.observe(b);
    return () => { fini = true; o.disconnect(); q.disconnect(); u.removeEventListener("touchstart", parti); u.removeEventListener("wheel", parti); clearTimeout(verrou.current); };
  }, [voir]);
  const finDoigt = (e: React.TouchEvent) => { const c = e.changedTouches[0], x = c.clientX - doigt.current[0], y = c.clientY - doigt.current[1]; if (Math.abs(x) > 44 && Math.abs(x) > 1.4 * Math.abs(y)) montrer(Math.max(0, Math.min(P.length - 1, k + (x < 0 ? 1 : -1)))); };
  return (
    <section className={"pl ms" + (vif ? " vif" : "") + (k < 0 && lampes === FINI ? "" : " nuit") + (k < 0 ? "" : " pres")} id="quelle-piece" ref={boiteR}>
      <div className="ms-in">
        <div className="ms-h"><h2>C'est pour quelle pièce{"\u00a0"}?</h2></div>
        <div className="ms-vue" onTouchStart={(e) => { doigt.current = [e.touches[0].clientX, e.touches[0].clientY]; }} onTouchEnd={finDoigt}>
          <div className="ms-plan" style={vars(k < 0 ? TOUT : P[k].v)}>
            <img className="ms-0" src={`${D}nuit.webp`} width={W} height={H} alt="Une maison ouverte : une chambre d'enfant sous le toit, deux chambres à l'étage, le salon avec un fauteuil releveur, et l'escalier où un matelas vient d'être livré" loading="lazy" decoding="async" draggable={false} />
            {net && P.map((a, n) => <img key={n} className={"ms-c" + (n === k || (k < 0 && lampes < FINI && ALLUME.indexOf(n) < lampes) ? " la" : "")} src={`${D}${grande && lampes === FINI ? "jour" : "jour-1200"}.webp`} width={W} height={H} style={{ clipPath: `polygon(${a.r ?? boite(a.z)})` }} alt="" decoding="sync" draggable={false} />)}
            <img className={"ms-j" + (k < 0 && lampes === FINI ? " la" : "")} srcSet={`${D}jour-1200.webp 1200w, ${D}jour.webp 2400w`} sizes="(max-width: 860px) 400px, 780px" src={`${D}jour-1200.webp`} width={W} height={H} alt="" loading="lazy" decoding="async" draggable={false} />
            {P.map((a, n) => <button key={n} type="button" className="ms-p" style={place(a.z)} aria-label={`Voir : ${a.nom}`} tabIndex={k < 0 ? 0 : -1} onClick={() => montrer(n)}><i className="chb-pt" style={{ left: `${(100 * (a.p[0] - a.z[0])) / (a.z[2] - a.z[0])}%`, top: `${(100 * (a.p[1] - a.z[1])) / (a.z[3] - a.z[1])}%` }} aria-hidden /></button>)}
          </div>
          <button type="button" className="chb-tout ms-tout" onClick={() => voir(-1)} tabIndex={k < 0 ? -1 : 0}><ArrowsOut size={18} aria-hidden />Toute la maison</button>
        </div>
        <ul className="chb-l ms-l" ref={liste} aria-label="Les pièces de la maison">
          {P.map((a, n) => { const x = prixDe(a); return (
            <li key={n} className={n === k ? "la" : undefined}>
              <button type="button" className="chb-n" aria-expanded={n === k} onClick={() => (n === k ? voir(-1) : montrer(n))}>{a.nom}</button>
              <span className={"chb-p" + (x.rien ? " sd" : "")}>{x.n}{x.ex && <small>prix d'exemple</small>}</span>
              <div className="chb-d"><div><p>{a.dit.replace(/ × /g, "\u00a0×\u00a0")}</p>
                {a.h ? <Link className="bouton bouton-or" href={a.h}>{a.b}</Link> : x.rien ? <a className="bouton bouton-or" href="#rappel" data-sujet={`${a.nom}, ${a.lignes!.map((l) => `${l.slug.replace(/-/g, " ")} ${l.dim}`).join(" et ")}`}>Demander le prix</a>
                  : <button type="button" className="bouton bouton-or" onClick={() => ajouter(a.lignes!)} aria-label={`${a.b} au panier : ${a.nom}`}>{a.b}</button>}</div></div>
            </li>); })}
        </ul>
      </div>
    </section>
  );
}
