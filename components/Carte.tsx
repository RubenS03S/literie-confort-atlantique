"use client";
// Une case de la boutique : la photo, le nom, le prix, un bouton. On touche, c'est dans le panier.
import Link from "next/link";
import { euros, type Produit } from "@/data/catalogue";
import { VUES } from "@/data/images";
import { TAILLES_LIT, enCm } from "@/lib/boutique";
import Eco from "./boutique/Eco";
import { usePanier } from "./boutique/Panier";
import { useFeuilleTaille } from "./FeuilleTaille";
import { useMaTaille } from "./MaTaille";

type Props = {
  p: Produit;
  /** case sur toute la largeur du téléphone (les matelas) */
  large?: boolean;
  /** la page parle déjà d'une taille : la case la prend, sans regarder « ma taille » */
  taille?: string;
  /** visible dès l'ouverture de la page : la photo se charge tout de suite */
  vite?: boolean;
};

export default function Carte({ p, large, taille: imposee, vite }: Props) {
  const { taille } = useMaTaille();
  const { ajouter } = usePanier();
  const ouvrirTailles = useFeuilleTaille();
  const vue = VUES[p.slug]?.[0];

  const voulue = imposee || taille;
  const lit = p.tailles.some((t) => TAILLES_LIT.some((x) => x.dim === t.dimensions)); // un produit qui se vend par taille de lit
  const choisie = p.tailles.length === 1 ? p.tailles[0] : lit ? p.tailles.find((t) => t.dimensions === voulue) : undefined;
  const absente = lit && !!voulue && !choisie;
  const connus = p.tailles.filter((t) => t.prix !== null);
  const moins = connus.length ? connus.reduce((a, b) => (b.prix! < a.prix! ? b : a)) : null;
  const montre = choisie || moins; // ce que dit le prix affiché
  const varie = !choisie && connus.some((t) => t.prix !== moins?.prix);

  const adresse = `/produit/${p.slug}${choisie && p.tailles.length > 1 ? `?taille=${encodeURIComponent(choisie.dimensions)}` : ""}`;
  const detail = absente
    ? `en ${p.tailles.map((t) => t.dimensions.split(" ")[0]).join(" et ")} de large`
    : choisie
      ? `en ${enCm(choisie.dimensions)}`
      : p.tailles.length > 1
        ? `${p.tailles.length} ${lit ? "tailles" : "couleurs"}`
        : "";

  const fauteuil = p.rayon === "fauteuils-releveurs"; // une photo de salon : sur ordinateur, elle prend deux cases
  return (
    <article className={"carte" + (large ? " carte-large" : fauteuil ? " carte-fauteuil" : "")}>
      <Link href={adresse} className={"carte-photo" + (vue?.fond ? " fond" : "") + (vue && vue.l === vue.h ? " carree" : "")} tabIndex={-1} aria-hidden="true">
        {vue ? (
          <img
            src={vue.src}
            srcSet={`${vue.petite} ${large ? 900 : 640}w, ${vue.src} ${vue.l}w`}
            sizes={large || fauteuil ? `(max-width: 899px) ${large ? 94 : 46}vw, 620px` : "(max-width: 899px) 46vw, 300px"}
            alt=""
            width={vue.l}
            height={vue.h}
            loading={vite ? "eager" : "lazy"}
          />
        ) : (
          <span className="cadre-vide">Photo à fournir : {p.nom.toLowerCase()}</span>
        )}
      </Link>
      <div className="carte-texte">
        <h3>
          <Link href={adresse}>{p.nom}</Link>
        </h3>
        <p className="carte-court">{p.court}</p>
        <p className="carte-prix">
          {montre?.prix != null ? (
            <strong>
              {varie && <span>dès </span>}
              {euros(montre.prix)}
            </strong>
          ) : (
            <strong className="sans-prix">Prix sur demande</strong>
          )}
          {detail && <span>{detail}</span>}
          {montre?.exemple && <small>prix d'exemple</small>}
          {choisie && <Eco n={choisie.eco} />}
        </p>
      </div>
      {!connus.length || (choisie && choisie.prix === null) ? (
        <Link className="bouton bouton-ligne" href={`/commander?produit=${p.slug}${choisie ? `&taille=${encodeURIComponent(choisie.dimensions)}` : ""}`}>
          Demander le prix
        </Link>
      ) : choisie ? (
        <button
          type="button"
          className="bouton"
          onClick={() => ajouter([{ slug: p.slug, dim: choisie.dimensions, qte: 1 }])}
          aria-label={`Ajouter au panier : ${p.nom}, ${enCm(choisie.dimensions)}`}
        >
          Ajouter au panier
        </button>
      ) : (
        <button
          type="button"
          className="bouton"
          onClick={() => ouvrirTailles(p)}
          aria-label={`Ajouter au panier : ${p.nom}, choisir ${lit ? "la taille" : "la couleur"}`}
          aria-haspopup="dialog"
        >
          Ajouter au panier
        </button>
      )}
    </article>
  );
}
