"use client";
// Carte produit qui vend : la taille se choisit sur la carte, le prix suit, un clic met au panier.
import { useEffect, useState } from "react";
import Link from "next/link";
import { type Produit } from "@/data/catalogue";
import { visuel, enCm } from "@/lib/boutique";
import { usePanier } from "./Panier";
import { voler } from "@/lib/voler";
import Prix from "./Prix";
import Eco from "./Eco";

export function PhotoProduit({ p, prioritaire = false }: { p: Produit; prioritaire?: boolean }) {
  const v = visuel(p);
  if (!v) return <span className="cadre-vide">Photo à fournir : {p.nom.toLowerCase()}</span>;
  return <img className={v.detoure ? "det" : ""} src={v.src} srcSet={v.jeu} sizes={v.jeu && "(max-width: 760px) 92vw, 30vw"} alt={p.nom} width={v.w} height={v.h} loading={prioritaire ? "eager" : "lazy"} />;
}

export function argument(p: Produit) {
  if (p.essaiGratuit) return "Essai 15 jours, satisfait ou remboursé";
  if (p.rayon === "fauteuils-releveurs") return "Livré, installé et branché chez vous";
  if (p.caracteristiques.includes("Fabrication française")) return "Fabriqué en France";
  return "Livré avec votre literie";
}

export default function CarteAchat({ p, dimVoulue }: { p: Produit; dimVoulue?: string }) {
  const { ajouter } = usePanier();
  const [dim, setDim] = useState(p.tailles[0].dimensions);
  useEffect(() => { if (dimVoulue && p.tailles.some((t) => t.dimensions === dimVoulue)) setDim(dimVoulue); }, [dimVoulue, p]);
  const t = p.tailles.find((x) => x.dimensions === dim)!;
  return (
    <article className="ca">
      <Link href={`/produit/${p.slug}?taille=${encodeURIComponent(dim)}`} className={"ca-photo" + (visuel(p)?.detoure ? " fond" : "")} tabIndex={-1} aria-hidden><PhotoProduit p={p} /></Link>
      <h3><Link href={`/produit/${p.slug}?taille=${encodeURIComponent(dim)}`}>{p.nom}</Link></h3>
      <p className="ca-arg">{argument(p)}</p>
      {p.tailles.length > 1 ? (
        <div className="ca-tailles" style={{ "--k": p.tailles.findIndex((x) => x.dimensions === dim), "--nb": p.tailles.length } as React.CSSProperties} role="group" aria-label={`${p.rayon === "fauteuils-releveurs" ? "Couleur" : "Taille"} : ${p.nom}`}>
          {p.tailles.map((x) => <button key={x.dimensions} type="button" aria-pressed={x.dimensions === dim} onClick={() => setDim(x.dimensions)}>{x.dimensions}</button>)}
        </div>
      ) : <p className="ca-une">{enCm(dim)}</p>}
      <div className="ca-bas">
        <p className={"ca-prix" + (t.prix === null ? " sd" : "")}>{t.prix !== null ? <Prix n={t.prix} /> : "Prix sur demande"}{t.exemple && <small>prix d'exemple</small>}<Eco n={t.eco} /></p>
        {t.prix !== null
          ? <button type="button" className="bouton" onClick={async (e) => { await voler(e.currentTarget.closest(".ca")?.querySelector(".ca-photo")); ajouter([{ slug: p.slug, dim, qte: 1 }]); }} aria-label={`Ajouter ${p.nom}, ${enCm(dim)}, au panier`}>Ajouter</button>
          : <Link className="bouton bouton-ligne" href={`/commander?produit=${p.slug}&taille=${encodeURIComponent(dim)}`}>Demander</Link>}
      </div>
    </article>
  );
}
