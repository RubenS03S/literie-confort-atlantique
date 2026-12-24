"use client";
// Le haut de l'accueil : une vraie chambre, avec tout ce que la maison vend. On glisse les fiches (ou on touche un produit),
// la vue s'approche et le lit se découvre jusqu'à ce produit. Une seule grande image nette, qu'on déplace : rien ne tremble.
import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowsOut } from "@phosphor-icons/react/dist/ssr";
import { PRODUITS, prixDepuis } from "@/data/catalogue";

const D = "/chambre/";
// L'image complète fait 1715 × 1203 unités. t = téléphone, o = ordinateur : [centre x, centre y, grossissement]. p = le point à toucher.
type Lit = "" | "matelas" | "latex" | "sommier" | "surmatelas" | "couette";
type Vue = [number, number, number];
type Arret = { slug?: string; nom: string; dit: string; lit: Lit; t: Vue; o: Vue; p?: [number, number]; h?: string; b: string };
const TOUT: { t: Vue; o: Vue } = { t: [1083, 673, 1], o: [857, 661, 1] };
const A: Arret[] = [
  { slug: "matelas-mousse-21-cm", nom: "Matelas mousse 21 cm", dit: "Ferme, fabriqué en France. 15 jours pour l'essayer.", lit: "matelas", t: [1165, 806, 1.25], o: [1165, 742, 1.36], p: [1472, 765], b: "Choisir ma taille" },
  { slug: "matelas-latex-mal-de-dos", nom: "Matelas latex", dit: "Spécial mal de dos : il soutient, et reste souple aux épaules.", lit: "latex", t: [1165, 806, 1.25], o: [1165, 742, 1.36], b: "Choisir ma taille" },
  { slug: "sommier", nom: "Sommier", dit: "Fabriqué en France. On le monte dans votre chambre.", lit: "sommier", t: [1165, 850, 1.25], o: [1165, 758, 1.36], p: [1290, 985], b: "Choisir ma taille" },
  { slug: "surmatelas-royal-palace", nom: "Surmatelas Royal Palace", dit: "7 cm de mémoire de forme sur votre matelas. Housse lavable.", lit: "surmatelas", t: [1270, 850, 1.75], o: [1250, 850, 1.8], p: [1215, 722], b: "Choisir ma taille" },
  { slug: "oreiller-confort", nom: "Oreiller confort", dit: "Il garde la nuque dans l'axe du dos.", lit: "couette", t: [1285, 640, 1.85], o: [1285, 650, 1.85], p: [1195, 600], b: "Voir l'oreiller" },
  { nom: "Couettes", dit: "De la légère à la très chaude, selon votre chambre.", lit: "couette", t: [1150, 820, 1.25], o: [1150, 744, 1.36], p: [1010, 800], h: "/oreillers-couettes#quelle-couette", b: "Trouver la mienne" },
  { slug: "fauteuil-relax-bordeaux", nom: "Fauteuil releveur", dit: "Il s'allonge et vous aide à vous lever. 1\u00a0ou\u00a02\u00a0moteurs.", lit: "", t: [792, 598, 2.1], o: [800, 640, 1.8], p: [790, 610], h: "/fauteuils-releveurs", b: "Les comparer" },
];
const LITS = ["matelas", "latex", "sommier", "surmatelas", "couette"] as const;
const vars = ({ t, o }: { t: Vue; o: Vue }) => ({ "--tx": t[0], "--ty": t[1], "--tz": t[2], "--ox": o[0], "--oy": o[1], "--oz": o[2] }) as CSSProperties;
const fauteuils = () => Math.min(...PRODUITS.filter((p) => p.rayon === "fauteuils-releveurs").map((p) => prixDepuis(p) ?? Infinity));
const prix = (a: Arret): { n: string; ex?: boolean } => {
  const p = a.slug ? PRODUITS.find((x) => x.slug === a.slug) : undefined; if (!p) return { n: "Prix sur demande" };
  if (p.rayon === "fauteuils-releveurs") return { n: `dès ${fauteuils().toLocaleString("fr-FR")} €` };
  const m = prixDepuis(p); if (m === null) return { n: "Prix sur demande" };
  return { n: (p.tailles.length > 1 ? "dès " : "") + m.toLocaleString("fr-FR") + " €", ex: p.tailles.find((x) => x.prix === m)?.exemple };
};

/** `titre` : un titre simple quand la section n'est pas en haut de la page. Sans lui, elle porte le grand titre de l'accueil. */
export default function Chambre({ titre }: { titre?: string }) {
  const T = titre ? "h2" : "h1";
  const [k, setK] = useState(-1), [lit, setLit] = useState<{ la: Lit; av: Lit }>({ la: "", av: "" }), [net, setNet] = useState(false);
  const boite = useRef<HTMLElement>(null), liste = useRef<HTMLUListElement>(null), tour = useRef(0), ici = useRef(-1), cible = useRef(-1), verrou = useRef(0), doigt = useRef<[number, number]>([0, 0]);
  // le lit change seulement quand la nouvelle image est prête à être peinte : jamais de trou, jamais de retour en arrière
  const voir = useCallback((n: number) => {
    setK(n); ici.current = n; const e: Lit = n < 0 ? "" : A[n].lit, moi = ++tour.current; setNet(true);
    const im = e ? boite.current?.querySelector<HTMLImageElement>(`[data-e=${e}]`) : null;
    const pret = im?.src ? im.decode().catch(() => {}) : Promise.resolve();
    pret.then(() => { if (moi === tour.current) setLit((l) => (l.la === e ? l : { la: e, av: l.la })); });
  }, []);
  // les fiches : celle qui est devant commande la vue
  const montrer = (n: number) => {
    const u = liste.current, c = u?.children[n] as HTMLElement | undefined; voir(n);
    if (u && c && u.scrollWidth > u.clientWidth + 4) { cible.current = n; clearTimeout(verrou.current); verrou.current = window.setTimeout(() => { cible.current = -1; }, 700); u.scrollTo({ left: c.offsetLeft - (u.children[0] as HTMLElement).offsetLeft, behavior: "smooth" }); }
  };
  useEffect(() => {
    const u = liste.current; if (!u) return; let bouge = false; const parti = () => { bouge = true; };
    const o = new IntersectionObserver((L) => {
      if (!bouge || u.scrollWidth <= u.clientWidth + 4) return;
      const e = L.filter((x) => x.intersectionRatio >= 0.75).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      // la première fiche commence à partir : la vue s'approche tout de suite, sans attendre la fiche suivante
      if (ici.current < 0 && cible.current < 0 && u.scrollLeft > 6) voir(0);
      if (!e) return; const n = [...u.children].indexOf(e.target); if (n === ici.current || (cible.current >= 0 && cible.current !== n) || (n === 0 && ici.current < 0)) return; voir(n);
    }, { root: u, threshold: [0.75, 0.96] });
    [...u.children].forEach((c) => o.observe(c)); u.addEventListener("touchstart", parti, { passive: true }); u.addEventListener("wheel", parti, { passive: true });
    return () => { o.disconnect(); u.removeEventListener("touchstart", parti); u.removeEventListener("wheel", parti); clearTimeout(verrou.current); };
  }, [voir]);
  // les grandes images arrivent après l'affichage de la page
  useEffect(() => { let t = 0; const f = () => { t = window.setTimeout(() => setNet(true), 500); }; if (document.readyState === "complete") f(); else window.addEventListener("load", f, { once: true }); return () => { clearTimeout(t); window.removeEventListener("load", f); }; }, []);
  // glisser sur l'image passe au produit d'à côté
  const finDoigt = (e: React.TouchEvent) => { const c = e.changedTouches[0], x = c.clientX - doigt.current[0], y = c.clientY - doigt.current[1]; if (Math.abs(x) > 44 && Math.abs(x) > 1.4 * Math.abs(y)) montrer(Math.max(0, Math.min(A.length - 1, k + (x < 0 ? 1 : -1)))); };
  return (
    <section className={"pl chb" + (net ? " vif" : "") + (k < 0 ? "" : " pres")} id="chambre" ref={boite}>
      <T className="chb-h">{titre ?? "Literie à Nantes : matelas et sommiers livrés et installés chez vous"}</T>
      <div className="chb-vue" onTouchStart={(e) => { doigt.current = [e.touches[0].clientX, e.touches[0].clientY]; }} onTouchEnd={finDoigt}>
        <div className={"chb-plan" + (lit.la ? "" : " nu")} style={vars(k < 0 ? TOUT : A[k])}>
          <picture className="chb-b"><source media="(max-width: 860px)" srcSet={D + "t1.webp"} /><img src={D + "o1.webp"} width={1715} height={1203} fetchPriority="high" alt="Une chambre avec un lit complet (sommier, matelas, surmatelas, oreillers, couette) et un fauteuil releveur" draggable={false} /></picture>
          {net && <picture className="chb-b"><source media="(max-width: 860px)" srcSet={D + "t2.webp"} /><img src={D + "o2.webp"} width={3430} height={2406} alt="" decoding="async" draggable={false} /></picture>}
          {net && LITS.map((e) => <picture key={e} className={"chb-e" + (lit.la === e ? " la" : lit.av === e ? " av" : "")}><source media="(max-width: 860px)" srcSet={`${D}m/${e}.webp`} /><img data-e={e} src={`${D}${e}.webp`} width={1887} height={1431} alt="" decoding="async" draggable={false} /></picture>)}
          {A.map((a, n) => a.p && <button key={n} type="button" className="chb-pt" style={{ left: `${(a.p[0] / 1715) * 100}%`, top: `${(a.p[1] / 1203) * 100}%` }} aria-label={`Voir : ${a.nom}`} tabIndex={k < 0 ? 0 : -1} onClick={() => montrer(n)} />)}
        </div>
        <button type="button" className="chb-tout" onClick={() => voir(-1)} tabIndex={k < 0 ? -1 : 0}><ArrowsOut size={18} aria-hidden />Toute la chambre</button>
      </div>
      <ul className="chb-l" ref={liste} aria-label="Nos produits">
        {A.map((a, n) => { const x = prix(a); return (
          <li key={n} className={n === k ? "la" : undefined}>
            <button type="button" className="chb-n" aria-expanded={n === k} onClick={() => (n === k ? voir(-1) : montrer(n))}>{a.nom}</button>
            <span className={"chb-p" + (/\d/.test(x.n) ? "" : " sd")}>{x.n}{x.ex && <small>prix d'exemple</small>}</span>
            <div className="chb-d"><div><p>{a.dit}</p><Link className="bouton bouton-or" href={a.h ?? `/produit/${a.slug}`} aria-label={`${a.b} : ${a.nom}`}>{a.b}</Link></div></div>
          </li>); })}
      </ul>
    </section>
  );
}
