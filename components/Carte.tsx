"use client";
// Une case de la boutique : la photo, le nom, le prix, un bouton. On touche, c'est dans le panier.
import Link from "next/link";
import { euros, type Produit } from "@/data/catalogue";
import { AFFICHES, VUES } from "@/data/images";
import { BoutonAchat, useOffre } from "./Achat";
import Eco from "./boutique/Eco";
import Scene from "./Scene";

type Props = {
  p: Produit;
  /** case sur toute la largeur du téléphone */
  large?: boolean;
  /** la page parle déjà d'une taille : la case la prend, sans regarder « ma taille » */
  taille?: string;
  /** visible dès l'ouverture de la page : la photo se charge tout de suite */
  vite?: boolean;
  /** l'article montré dans la chambre bleue, plutôt que sur son affiche */
  chambre?: boolean;
};

export default function Carte({ p, large, taille, vite, chambre }: Props) {
  const o = useOffre(p, taille);
  const affiche = !chambre && !!AFFICHES[p.slug];
  const vue = chambre ? VUES[p.slug]?.find((v) => !v.scene && !v.fond) : VUES[p.slug]?.[0];
  const fauteuil = p.rayon === "fauteuils-releveurs"; // une photo de salon : sur ordinateur, elle prend deux cases
  const sizes = large || fauteuil ? `(max-width: 899px) ${large ? 94 : 46}vw, 620px` : "(max-width: 899px) 46vw, 300px";
  return (
    <article className={"carte" + (large ? " carte-large" : fauteuil ? " carte-fauteuil" : "")}>
      <Link href={o.adresse} className="carte-photo" tabIndex={-1} aria-hidden="true" data-photo>
        {affiche ? (
          <Scene slug={p.slug} sizes={sizes} vite={vite} />
        ) : vue ? (
          <img
            src={vue.src}
            srcSet={`${vue.petite} ${vue.src.includes("/affiches/") ? 900 : 800}w, ${vue.src} ${vue.l}w`}
            sizes={sizes}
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
          <Link href={o.adresse}>{p.nom}</Link>
        </h3>
        <p className="carte-court">{p.court}</p>
        <p className="carte-prix">
          {o.montre?.prix != null ? (
            <strong>
              {o.varie && <span>dès </span>}
              {euros(o.montre.prix)}
            </strong>
          ) : (
            <strong className="sans-prix">Prix sur demande</strong>
          )}
          {o.detail && <span>{o.detail}</span>}
          {o.montre?.exemple && <small>prix d'exemple</small>}
          {o.choisie && <Eco n={o.choisie.eco} />}
        </p>
      </div>
      <BoutonAchat p={p} o={o} />
    </article>
  );
}
