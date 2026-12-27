// Le catalogue : des cases toutes pareilles, bien rangées. Juste en dessous, de quoi joindre la boutique : le numéro, ou être rappelé.
import Link from "next/link";
import { PRODUITS, type Produit } from "@/data/catalogue";
import { LIT_COMPLET } from "@/data/images";
import { trouver } from "@/lib/boutique";
import Carte, { CartePhoto } from "./Carte";
import { ChampRecherche } from "./Recherche";
import { BoutonHesite } from "./Hesite";
import Rappel from "./Rappel";
import Titre from "./Titre";
import Vague from "./Vague";

type Props = {
  titre: string;
  /** les produits à montrer (leurs noms d'adresse) ; sans rien, toute la boutique */
  produits?: string[];
  /** taille déjà choisie par la page */
  taille?: string;
  /** ajoute la case « Le lit complet » */
  litComplet?: boolean;
  /** les premières photos se chargent tout de suite */
  vite?: boolean;
  /** la vague du logo passe de la partie du dessus à celle-ci */
  vague?: boolean;
  /** pas de quoi nous joindre ici : la page le montre déjà ailleurs */
  sansRappel?: boolean;
};

export default function Grille({ titre, produits, taille, litComplet, vite, vague, sansRappel }: Props) {
  const liste = (produits ? produits.map(trouver) : PRODUITS).filter((p): p is Produit => !!p);
  // la case « Le lit complet » passe avant les fauteuils
  const lits = liste.filter((p) => p.rayon !== "fauteuils-releveurs");
  const fauteuils = liste.filter((p) => p.rayon === "fauteuils-releveurs");
  const n = liste.length + (litComplet ? 1 : 0);
  return (
    <section className={"bloc catalogue" + (vague ? " avec-vague" : "")} id="produits">
      {vague && <Vague />}
      <div className="in">
        <Titre>{titre}</Titre>
        {litComplet && vague && titre.startsWith("Tout") && (
          <>
            <ChampRecherche />
            <BoutonHesite />
          </>
        )}
        <div className={"grille" + (n === 1 ? " une" : n % 4 === 0 ? " par-quatre" : "")}>
          {lits.map((p, i) => (
            <Carte key={p.slug} p={p} taille={taille} vite={vite && i < 2} />
          ))}
          {litComplet && (
            <article className="carte">
              <div>
                <CartePhoto nom="lit" v={LIT_COMPLET} />
                <h3>
                  <Link href="/composer-mon-lit">Le lit complet</Link>
                </h3>
                <p>Matelas, sommier et oreillers</p>
                <p className="carte-tailles">90, 140 ou 160 de large</p>
              </div>
              <p className="carte-prix">
                <strong className="sans-prix">Prix selon vos choix</strong>
              </p>
              <Link className="bouton bouton-or" href="/composer-mon-lit">
                Composer mon lit
              </Link>
            </article>
          )}
          {fauteuils.map((p) => (
            <Carte key={p.slug} p={p} />
          ))}
        </div>
        {!sansRappel && <Rappel fauteuil={!lits.length} />}
      </div>
    </section>
  );
}
