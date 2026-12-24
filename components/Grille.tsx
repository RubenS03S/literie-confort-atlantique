"use client";
// Les cases de la boutique, rangées. Les matelas prennent toute la largeur, le reste va par deux.
import Link from "next/link";
import { PRODUITS, type Produit } from "@/data/catalogue";
import { TAILLES_LIT, trouver } from "@/lib/boutique";
import Carte from "./Carte";
import { ChoixMaTaille } from "./MaTaille";
import Vague from "./Vague";

type Props = {
  titre: string;
  /** niveau du titre : h2 le plus souvent */
  niveau?: "h2" | "h3";
  /** les produits à montrer (leurs noms d'adresse) ; sans rien, toute la boutique */
  produits?: string[];
  /** taille déjà choisie par la page */
  taille?: string;
  /** montre la case « Le lit complet » */
  litComplet?: boolean;
  /** cache les boutons de taille */
  sansTailles?: boolean;
  /** le produit à montrer en grand */
  grand?: string;
  /** sur téléphone, cache ce titre quand le grand titre de la page dit déjà la même chose */
  titreDiscret?: boolean;
  vite?: boolean;
  /** toutes les cases de la même taille, chaque article montré dans la chambre bleue */
  chambre?: boolean;
  /** la vague du logo passe de la partie du dessus à celle-ci */
  vague?: boolean;
};

export default function Grille({ titre, niveau: H = "h2", produits, taille, litComplet, sansTailles, titreDiscret, grand, vite, chambre, vague }: Props) {
  const liste = (produits ? produits.map(trouver) : PRODUITS).filter((p): p is Produit => !!p);
  const tailles = !sansTailles && !taille && liste.some((p) => p.tailles.some((t) => TAILLES_LIT.some((x) => x.dim === t.dimensions)));
  const large = (p: Produit) => !chambre && (p.rayon === "matelas" || p.slug === grand || liste.length === 1);
  // les fauteuils passent après la case « Le lit complet »
  const avant = liste.filter((p) => p.rayon !== "fauteuils-releveurs");
  const apres = liste.filter((p) => p.rayon === "fauteuils-releveurs");
  return (
    <section className={"bloc" + (vague ? " avec-vague" : "")} id="produits">
      {vague && <Vague />}
      <div className="in">
        <div className={"grille-tete" + (titreDiscret ? " discret" : "")}>
          <H>{titre}</H>
          {tailles && <ChoixMaTaille />}
        </div>
        <div className={"grille" + (chambre ? " grille-chambre" : liste.length === 1 && !litComplet ? " grille-une" : "")}>
          {avant.map((p, i) => (
            <Carte key={p.slug} p={p} large={large(p)} taille={taille} vite={vite && i < 2} chambre={chambre} />
          ))}
          {litComplet && (
            <Link href="/composer-mon-lit" className="carte-lit">
              <img src="/accueil/lit-complet.webp" alt="" width={900} height={1040} loading="lazy" />
              <span>
                <strong>Le lit complet</strong>
                <small>Matelas, sommier, oreillers : tout arrive ensemble.</small>
                <em className="bouton bouton-blanc">Composer mon lit</em>
              </span>
            </Link>
          )}
          {apres.map((p) => (
            <Carte key={p.slug} p={p} large={large(p)} />
          ))}
        </div>
      </div>
    </section>
  );
}
