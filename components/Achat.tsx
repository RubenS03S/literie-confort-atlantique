"use client";
// Ce que le haut de l'accueil, les cases du catalogue et la page des matelas ont en commun : le prix à montrer, et le bouton « Ajouter au panier ».
import Link from "next/link";
import { demander, euros, sansPrix, type Produit } from "@/data/catalogue";
import { ajour, enCm, offre, taillesDites, type Offre } from "@/lib/boutique";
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
        {demander(p)}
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

/** Dans une case du catalogue : les tailles, le prix et le bouton. Si le client a déjà donné sa taille, les trois parlent de celle-là.
 *  `children` : ce qui vient au-dessus, la photo et le nom. */
export function AchatCarte({ p: dHier, taille, children }: { p: Produit; taille?: string; children: React.ReactNode }) {
  const p = ajour(dHier);
  const { taille: mienne } = useMaTaille();
  const o = offre(p, taille || mienne);
  return (
    <>
      <div>
        {children}
        <p className="carte-tailles">{o.choisie && !o.pour ? enCm(o.choisie.dimensions) : taillesDites(p)}</p>
      </div>
      <p className="carte-prix">
        {o.montre?.prix != null ? (
          <strong>
            {o.varie && <small>dès </small>}
            {euros(o.montre.prix)} <small>TTC</small>
          </strong>
        ) : (
          <strong className="sans-prix">{sansPrix(p)}</strong>
        )}
        {o.pour && <small className="carte-pour">en {o.pour}</small>}
        {o.montre?.exemple && <small className="exemple">prix d'exemple</small>}
      </p>
      <BoutonAchat p={p} o={o} />
    </>
  );
}
