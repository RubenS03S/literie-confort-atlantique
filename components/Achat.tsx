"use client";
// Ce que les cases et les affiches ont en commun : le prix à montrer, et le bouton « Ajouter au panier ».
import Link from "next/link";
import type { Produit } from "@/data/catalogue";
import { TAILLES_LIT, enCm } from "@/lib/boutique";
import { usePanier } from "./boutique/Panier";
import { useFeuilleTaille } from "./FeuilleTaille";
import { useMaTaille } from "./MaTaille";

/** Le prix, la taille et le lien d'un produit, selon la taille de lit que le client a déjà donnée.
 *  `imposee` : la page parle déjà d'une taille (par exemple « matelas 140 × 190 »). */
export function useOffre(p: Produit, imposee?: string) {
  const { taille } = useMaTaille();
  const voulue = imposee || taille;
  const lit = p.tailles.some((t) => TAILLES_LIT.some((x) => x.dim === t.dimensions)); // un produit qui se vend par taille de lit
  const choisie = p.tailles.length === 1 ? p.tailles[0] : lit ? p.tailles.find((t) => t.dimensions === voulue) : undefined;
  const absente = lit && !!voulue && !choisie;
  const connus = p.tailles.filter((t) => t.prix !== null);
  const moins = connus.length ? connus.reduce((a, b) => (b.prix! < a.prix! ? b : a)) : null;
  const montre = choisie || moins; // ce que dit le prix affiché
  return {
    lit,
    choisie,
    absente,
    montre,
    connu: connus.length > 0,
    varie: !choisie && p.tailles.some((t) => t.prix !== moins?.prix), // « dès » : une autre taille a un autre prix, ou pas encore de prix
    adresse: `/produit/${p.slug}${choisie && p.tailles.length > 1 ? `?taille=${encodeURIComponent(choisie.dimensions)}` : ""}`,
    detail: absente
      ? `en ${p.tailles.map((t) => t.dimensions.split(" ")[0]).join(" et ")} de large`
      : choisie
        ? `en ${enCm(choisie.dimensions)}`
        : p.tailles.length > 1
          ? `${p.tailles.length} ${lit ? "tailles" : "couleurs"}`
          : "",
  };
}
export type Offre = ReturnType<typeof useOffre>;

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
