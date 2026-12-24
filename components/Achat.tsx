"use client";
// Ce que le haut de l'accueil et les affiches ont en commun : le prix à montrer, et le bouton « Ajouter au panier ».
import Link from "next/link";
import type { Produit } from "@/data/catalogue";
import { enCm, offre, type Offre } from "@/lib/boutique";
import { usePanier } from "./boutique/Panier";
import { useFeuilleTaille } from "./FeuilleTaille";
import { useMaTaille } from "./MaTaille";

/** L'offre d'un produit, selon la taille de lit que le client a déjà donnée. */
export function useOffre(p: Produit) {
  const { taille } = useMaTaille();
  return offre(p, taille);
}

/** Taille connue : c'est dans le panier. Sinon la feuille « Quelle taille ? » s'ouvre. */
export function BoutonAchat({ p, o }: { p: Produit; o: Offre }) {
  const { ajouter } = usePanier();
  const ouvrirTailles = useFeuilleTaille();
  const { choisie, lit } = o;
  if (!o.connu || (choisie && choisie.prix === null))
    return (
      <Link className="bouton bouton-ligne" href={`/commander?produit=${p.slug}${choisie ? `&taille=${encodeURIComponent(choisie.dimensions)}` : ""}`}>
        Demander le prix
      </Link>
    );
  if (choisie)
    return (
      <button
        type="button"
        className="bouton bouton-or"
        onClick={() => ajouter([{ slug: p.slug, dim: choisie.dimensions, qte: 1 }])}
        aria-label={`Ajouter au panier : ${p.nom}, ${enCm(choisie.dimensions)}`}
      >
        Ajouter au panier
      </button>
    );
  return (
    <button
      type="button"
      className="bouton bouton-or"
      onClick={() => ouvrirTailles(p)}
      aria-label={`Ajouter au panier : ${p.nom}, choisir ${lit ? "la taille" : "la couleur"}`}
      aria-haspopup="dialog"
    >
      Ajouter au panier
    </button>
  );
}
