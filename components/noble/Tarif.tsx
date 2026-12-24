"use client";
// Le tarif de la maison, comme sur les anciens catalogues : on choisit sa taille une fois, tous les prix suivent. Le « + » met au panier sans quitter la page.
import { useState } from "react";
import Link from "next/link";
import { Plus } from "@phosphor-icons/react/dist/ssr";
import { PRODUITS, euros } from "@/data/catalogue";
import { TAILLES_LIT, enCm, taille } from "@/lib/boutique";
import { usePanier } from "@/components/boutique/Panier";
import Eco from "@/components/boutique/Eco";

// une ligne par produit : le nom court du tarif, et ce qu'il faut savoir
const LIGNES: [string, string, string][] = [
  ["matelas-mousse-21-cm", "Matelas mousse", "21 cm, soutien ferme et régulier"],
  ["matelas-latex-mal-de-dos", "Matelas latex", "Pour ceux qui ont mal au dos"],
  ["sommier", "Sommier", "Monté dans la chambre"],
  ["surmatelas-royal-palace", "Surmatelas", "Royal Palace, 7 cm de mémoire de forme"],
  ["oreiller-confort", "Oreiller", "60 × 60 cm"],
  ["fauteuil-relax-paris", "Fauteuil Paris", "Relax releveur, 1 moteur"],
  ["fauteuil-relax-bordeaux", "Fauteuil Bordeaux", "Relax releveur, 2 moteurs"],
];
export default function Tarif() {
  const { lignes, ajouter, ouvrir, nombre, total } = usePanier(), [dim, setDim] = useState("140 × 190");
  return (
    <section className="pl tar" id="produits">
      <div className="in tar-g">
        <div>
          <h2>Le tarif de la maison</h2>
          <p className="tar-i">Livraison, installation et reprise comprises.</p>
          <div className="tar-t" role="group" aria-label="Taille du lit">{TAILLES_LIT.map((t) => <button key={t.dim} type="button" aria-pressed={dim === t.dim} onClick={() => setDim(t.dim)}>{t.dim}</button>)}</div>
          <ul className="tar-l">
            {LIGNES.map(([slug, nom, dit]) => {
              const p = PRODUITS.find((x) => x.slug === slug)!, lit = p.tailles.some((x) => TAILLES_LIT.some((y) => y.dim === x.dimensions)), t = lit ? taille(p, dim) : p.tailles[0], mis = t && lignes.find((l) => l.slug === slug && l.dim === t.dimensions)?.qte;
              return (
                <li key={slug} className={t ? "" : "off"}>
                  <Link className="tar-n" href={`/produit/${slug}${t && lit ? `?taille=${encodeURIComponent(t.dimensions)}` : ""}`}>
                    <strong>{nom}</strong><i aria-hidden="true" />{t && t.prix !== null ? <b>{euros(t.prix)}</b> : <b className="sd">{t ? "sur demande" : "à partir de 140"}</b>}
                    <span>{dit}{t?.exemple && ", prix d'exemple"}<Eco n={t?.eco} /></span>
                  </Link>
                  {t && t.prix !== null ? <button type="button" className={"tar-p" + (mis ? " mis" : "")} onClick={() => ajouter([{ slug, dim: t.dimensions, qte: 1 }], undefined, true)} aria-label={`Ajouter ${p.nom}, ${enCm(t.dimensions)}, au panier${mis ? `, déjà ${mis}` : ""}`}>{mis || <Plus size={20} aria-hidden />}</button> : <span />}
                </li>
              );
            })}
          </ul>
          <div className="tar-b" aria-live="polite">{nombre ? <><p><strong>{euros(total)}</strong> pour {nombre} article{nombre > 1 ? "s" : ""}</p><button type="button" className="bouton" onClick={() => ouvrir(true)}>Voir mon panier</button></> : <Link className="lien-fil" href="/comment-choisir-son-matelas">Je ne sais pas lequel choisir</Link>}</div>
        </div>
        <figure className="tar-im"><img src="/noble/tarif.webp" width={1000} height={1250} alt="Le coin d'un matelas posé sur son sommier, au soleil" loading="lazy" /></figure>
      </div>
    </section>
  );
}
