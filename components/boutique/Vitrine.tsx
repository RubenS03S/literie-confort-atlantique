"use client";
// La vitrine d'entrée : un produit, un mot géant, une couleur. Un drap de satin passe et tout change.
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";
import { PRODUITS } from "@/data/catalogue";
import { enCm } from "@/lib/boutique";
import { voler } from "@/lib/voler";
import { usePanier } from "./Panier";
import { passerDrap } from "./drap";
import Prix from "./Prix";
import Eco from "./Eco";

type U = { slug: string; mot: string; img: string; w: number; h: number; fond: string; encre: string; motC: string; drap: [number, number, number]; dit: string; dim?: string };
const UNIVERS: U[] = [
  { slug: "matelas-mousse-21-cm", mot: "MOUSSE", img: "/photos/detoure/matelas-mousse-21-cm.webp", w: 1500, h: 668, fond: "#b9d1f6", encre: "#0d2146", motC: "#1c4fa3", drap: [0.36, 0.55, 0.9], dit: "21 cm d'épaisseur, ferme, fabriqué en France. 15 jours pour l'essayer.", dim: "140 × 190" },
  { slug: "matelas-latex-mal-de-dos", mot: "LATEX", img: "/photos/detoure/matelas-latex-mal-de-dos.webp", w: 1499, h: 573, fond: "#f3cdbb", encre: "#3d1710", motC: "#b8452b", drap: [0.93, 0.5, 0.38], dit: "Il soutient le dos sur toute la longueur et reste souple aux épaules.", dim: "140 × 190" },
  { slug: "fauteuil-relax-paris", mot: "PARIS", img: "/photos/detoure/fauteuil-paris.webp", w: 1039, h: 1211, fond: "#f6cf6d", encre: "#33230a", motC: "#a8620a", drap: [0.98, 0.72, 0.2], dit: "Il s'allonge et vous aide à vous lever, d'une pression sur la télécommande." },
  { slug: "fauteuil-relax-bordeaux", mot: "BORDEAUX", img: "/photos/detoure/fauteuil-bordeaux.webp", w: 999, h: 1155, fond: "#6f1a33", encre: "#ffeef1", motC: "#e98aa0", drap: [0.55, 0.08, 0.2], dit: "2 moteurs : le dossier et le repose-pieds se règlent séparément." },
];

// la taille montrée au départ : la plus vendue si son prix est connu, sinon la première qui a un prix
const depart = (x: U) => { const q = PRODUITS.find((y) => y.slug === x.slug)!, d = q.tailles.find((y) => y.dimensions === x.dim); return (d && d.prix !== null ? d : q.tailles.find((y) => y.prix !== null) || d || q.tailles[0]).dimensions; };

/** `haut` : en haut de l'accueil, elle porte le grand titre de la page. Plus bas, un titre simple. */
export default function Vitrine({ haut }: { haut?: boolean }) {
  const T = haut ? "h1" : "h2";
  const [i, setI] = useState(0); const [dim, setDim] = useState(() => depart(UNIVERS[0])); const [vol, setVol] = useState(false); const [vif, setVif] = useState(false), [fini, setFini] = useState(0); // vif : les entrées ne s'animent qu'après un premier clic, jamais à l'ouverture de la page
  const boite = useRef<HTMLElement>(null), occupe = useRef(false), suite = useRef<number | null>(null), toucher = useRef(0); const { ajouter } = usePanier();
  const u = UNIVERS[i], p = PRODUITS.find((x) => x.slug === u.slug)!; const t = p.tailles.find((x) => x.dimensions === dim) || p.tailles[0];
  // deuxième couleur du fauteuil : la photo est éclaircie ou assombrie en douceur
  const teinte = p.rayon === "fauteuils-releveurs" && t !== p.tailles[0] ? (u.mot === "PARIS" ? "brightness(.52) saturate(.5) contrast(1.1) drop-shadow(0 26px 22px rgba(10,16,36,.26))" : "brightness(1.72) sepia(.14) contrast(.86) drop-shadow(0 26px 22px rgba(10,16,36,.26))") : "";
  // une demi-seconde par passage ; un clic pendant le passage n'est jamais perdu, il part juste après
  const aller = useCallback((n: number) => {
    const k = (n + UNIVERS.length) % UNIVERS.length; if (!boite.current) return; if (occupe.current) { suite.current = k; return; } if (k === i) return;
    occupe.current = true; const x = UNIVERS[k];
    passerDrap(boite.current, x.drap, () => { setVif(true); setI(k); setDim(depart(x)); }).then(() => { occupe.current = false; setFini((y) => y + 1); });
  }, [i]);
  useEffect(() => { const k = suite.current; suite.current = null; if (k !== null) aller(k); }, [fini, aller]);
  useEffect(() => { const x = requestIdleCallback2(() => UNIVERS.forEach((y) => { new Image().src = y.img; })); return x; }, []);
  // le produit suit un peu la souris
  const bouge = (e: React.PointerEvent) => { const b = boite.current; if (!b || e.pointerType === "touch") return; const r = b.getBoundingClientRect(); b.style.setProperty("--mx", String((e.clientX - r.left) / r.width - 0.5)); b.style.setProperty("--my", String((e.clientY - r.top) / r.height - 0.5)); };
  async function acheter(e: React.MouseEvent) { void e; setVol(true); await voler(boite.current?.querySelector(".v-prod img")); ajouter([{ slug: p.slug, dim: t.dimensions, qte: 1 }]); setVol(false); }
  return (
    <section className={"pl vit " + (u.h > u.w ? "haut" : "large-p") + (vif ? " vif" : "")} id="vitrine" ref={boite} style={{ "--fond": u.fond, "--e": u.encre, "--mot": u.motC } as React.CSSProperties} onPointerMove={bouge}
      onTouchStart={(e) => { toucher.current = e.touches[0].clientX; }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - toucher.current; if (Math.abs(d) > 60) aller(i + (d < 0 ? 1 : -1)); }}>
      <T className="v-h">{haut ? "Literie à Nantes : matelas et sommiers livrés et installés chez vous" : "Nos matelas et nos fauteuils, un par un"}</T>
      <div className="v-mot" aria-hidden="true" key={"m" + i} style={{ "--n": u.mot.length } as React.CSSProperties}>{u.mot.split("").map((c, k) => <span key={k}><b style={{ animationDelay: `${k * 14}ms` }}>{c}</b></span>)}</div>
      <div className={"v-prod" + (vol ? " parti" : "")} key={"p" + i}><div><img src={u.img} style={teinte ? { filter: teinte } : undefined} alt={p.nom} width={u.w} height={u.h} fetchPriority={i ? "auto" : "high"} /></div><i /></div>
      <div className="v-info" key={"i" + i}>
        <h3><Link href={`/produit/${p.slug}`}>{p.nom}</Link></h3><p>{u.dit}</p>
        <div className="v-tailles" role="group" aria-label={p.rayon === "matelas" ? "Taille" : "Couleur"}>{p.tailles.map((x) => <button key={x.dimensions} type="button" aria-pressed={x.dimensions === t.dimensions} onClick={() => setDim(x.dimensions)}>{x.dimensions}</button>)}</div>
        <div className="v-achat"><span className={"v-prix" + (t.prix === null ? " sd" : "")}>{t.prix !== null ? <Prix n={t.prix} /> : "Prix sur demande"}{t.exemple && <small>prix d'exemple</small>}<Eco n={t.eco} /></span>
          {t.prix !== null ? <button type="button" className="bouton bouton-or" onClick={acheter} aria-label={`Ajouter ${p.nom}, ${enCm(t.dimensions)}, au panier`}>Ajouter au panier</button> : <Link className="bouton bouton-or" href={`/commander?produit=${p.slug}&taille=${encodeURIComponent(t.dimensions)}`}>Demander le prix</Link>}</div>
      </div>
      <nav className="v-nav" aria-label="Produits en vitrine"><button type="button" className="rond" onClick={() => aller(i - 1)} aria-label="Produit précédent"><CaretLeft size={22} aria-hidden /></button>{UNIVERS.map((x, k) => <button key={x.slug} type="button" className="v-min" aria-current={k === i} aria-label={x.mot} onClick={() => aller(k)}><img src={x.img} alt="" width={64} height={48} /></button>)}<button type="button" className="rond" onClick={() => aller(i + 1)} aria-label="Produit suivant"><CaretRight size={22} aria-hidden /></button></nav>
    </section>
  );
}
function requestIdleCallback2(f: () => void) { const t = setTimeout(f, 700); return () => clearTimeout(t); }
