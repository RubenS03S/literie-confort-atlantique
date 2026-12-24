"use client";
// « Juste une pièce à changer ? » Le sommier, le surmatelas ou les oreillers, vendus seuls.
// Ce que le client achète est montré en vrai ; son lit à lui reste pâle. On change de pièce, de taille ou de nombre, tout bouge ensemble.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, MagnifyingGlassPlus } from "@phosphor-icons/react/dist/ssr";
import { PRODUITS } from "@/data/catalogue";
import { enCm, taille, TAILLES_LIT } from "@/lib/boutique";
import { volerPhoto } from "@/lib/voler";
import { usePanier } from "./Panier";
import LitStudio from "./net/LitStudio";
import { IMG, PRES, ZOOM, type EtatLit, type Studio } from "./net/studio";
import Prix from "./Prix";
import Eco from "./Eco";

const P = [
  { k: "som", slug: "sommier", nom: "Sommier", dit: "Fabriqué en France. On le monte dans votre chambre, et on repart avec l'ancien." },
  { k: "sur", slug: "surmatelas-royal-palace", nom: "Surmatelas", dit: "7 cm de mémoire de forme sur votre matelas. La housse se lave en machine." },
  { k: "ore", slug: "oreiller-confort", nom: "Oreillers", dit: "Ils gardent la tête et la nuque dans l'axe du dos. Livrés avec votre literie." },
] as const;
type K = (typeof P)[number]["k"];
const DIMS = TAILLES_LIT.map((t) => t.dim), T = (d: string) => +d.split(" ")[0] as EtatLit["T"];
const etat = (k: K, d: string, n: 1 | 2): EtatLit => ({ T: T(d), mat: "mou", pale: true, som: k === "som", sur: k === "sur", ore: k === "ore" ? n : 0, fait: false });

export default function UnePiece({ depart = "som", titre = "Juste une pièce à changer ?" }: { depart?: K; titre?: string }) {
  const { ajouter } = usePanier(), [k, setK] = useState<K>(depart), [dim, setDim] = useState("140 × 190"), [n, setN] = useState<1 | 2>(2), [pres, setPres] = useState(false), [vu, setVu] = useState(false);
  const boite = useRef<HTMLElement>(null), cadre = useRef<HTMLDivElement>(null), st = useRef<Studio | null>(null);
  const x = P.find((y) => y.k === k)!, p = PRODUITS.find((y) => y.slug === x.slug)!, dims = DIMS.filter((d) => k === "ore" || taille(p, d)), d = dims.includes(dim) ? dim : "140 × 190", t = k === "ore" ? p.tailles[0] : taille(p, d)!, q = k === "ore" ? n : 1;
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); setVu(true); st.current?.prevoir(P.map((y) => etat(y.k, "140 × 190", 2))); } }, { rootMargin: "300px" }); o.observe(boite.current!); return () => o.disconnect(); }, []);
  useEffect(() => { if (vu) st.current?.prevoir(k === "ore" ? [etat(k, d, 1), etat(k, d, 2)] : dims.map((y) => etat(k, y, 2))); }, [vu, k, d]); // eslint-disable-line react-hooks/exhaustive-deps
  const [px, py] = PRES[`${k}-${T(d)}`], z = (ZOOM as unknown as Record<string, number>)[k];
  async function acheter() { let ph: string | undefined; try { ph = st.current?.photo(); } catch { /* sans photo */ } await volerPhoto(ph, cadre.current?.getBoundingClientRect()); ajouter([{ slug: p.slug, dim: t.dimensions, qte: q }]); }
  return (
    <section className={"pl up" + (pres ? " pres" : "")} id="une-piece" ref={boite}>
      <div className="in up-g">
        <h2>{titre}</h2>
        <div className="up-i">
          <div className="cn-cadre" ref={cadre} style={{ "--px": px, "--py": py, "--z": z } as React.CSSProperties}><LitStudio etat={etat(k, d, n)} nom={`${p.nom}, sur un lit`} cotes={k !== "ore" && !pres} studio={st} sizes={(w) => `(max-width: 860px) ${Math.round(100 * w)}vw, ${Math.round(700 * w)}px`} /></div>
          {(vu || pres) && <img className="cn-macro" src={`${IMG}m/pres-${k}.webp`} alt={pres ? "Le tissu et les coutures, de près" : ""} aria-hidden={!pres} draggable={false} loading="lazy" />}
          <p className="up-l">En pâle, votre lit actuel</p>
          <div className="cn-vues"><button type="button" aria-pressed={pres} onClick={() => setPres(!pres)}>{pres ? <ArrowLeft size={20} aria-hidden /> : <MagnifyingGlassPlus size={20} aria-hidden />}{pres ? "Tout le lit" : "Voir de près"}</button></div>
        </div>
        <div className="up-p">
          <div className="up-o" role="group" aria-label="Quelle pièce">{P.map((y) => <button key={y.k} type="button" aria-pressed={k === y.k} onClick={() => { setPres(false); setK(y.k); }}>{y.nom}</button>)}</div>
          <h3><Link href={`/produit/${p.slug}`}>{p.nom}</Link></h3><p>{x.dit}</p>
          {k === "ore" ? <div className="ca-tailles" style={{ "--k": n - 1, "--nb": 2 } as React.CSSProperties} role="group" aria-label="Combien d'oreillers">{([1, 2] as const).map((y) => <button key={y} type="button" aria-pressed={n === y} onClick={() => setN(y)}>{y === 1 ? "1 oreiller" : "2 oreillers"}</button>)}</div>
            : <div className="ca-tailles" style={{ "--k": dims.indexOf(d), "--nb": dims.length } as React.CSSProperties} role="group" aria-label="Taille">{dims.map((y) => <button key={y} type="button" aria-pressed={d === y} onClick={() => setDim(y)}>{y}</button>)}</div>}
          <div className="ca-bas"><p className={"ca-prix" + (t.prix === null ? " sd" : "")}>{t.prix !== null ? <Prix n={t.prix * q} /> : "Prix sur demande"}{t.exemple && <small>prix d'exemple</small>}<Eco n={t.eco && t.eco * q} /></p>
            {t.prix !== null ? <button type="button" className="bouton bouton-or" onClick={acheter} aria-label={`Ajouter ${p.nom}, ${enCm(t.dimensions)}, au panier`}>Ajouter au panier</button> : <Link className="bouton bouton-or" href={`/commander?produit=${p.slug}&taille=${encodeURIComponent(t.dimensions)}`}>Demander le prix</Link>}</div>
        </div>
      </div>
    </section>
  );
}
