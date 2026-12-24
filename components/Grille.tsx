// Le catalogue : des cases toutes pareilles, bien rangées. La photo, le nom, le prix. On touche, on arrive sur la page de l'article.
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { PRODUITS, type Produit } from "@/data/catalogue";
import { trouver } from "@/lib/boutique";
import Carte from "./Carte";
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
};

export default function Grille({ titre, produits, taille, litComplet, vite, vague }: Props) {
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
        <div className={"grille" + (n === 1 ? " une" : n % 4 === 0 ? " par-quatre" : "")}>
          {lits.map((p, i) => (
            <Carte key={p.slug} p={p} taille={taille} vite={vite && i < 2} />
          ))}
          {litComplet && (
            <article className="carte carte-lit">
              <Link href="/composer-mon-lit">
                <span className="carte-photo" data-photo>
                  <img src="/accueil/lit-complet.webp" alt="" width={900} height={1189} loading="lazy" />
                  <i className="carte-aller" aria-hidden="true">
                    <ArrowRight size={20} weight="bold" />
                  </i>
                </span>
                <h3>Le lit complet</h3>
                <span className="carte-prix">
                  <small>Tout arrive ensemble</small>
                </span>
              </Link>
            </article>
          )}
          {fauteuils.map((p) => (
            <Carte key={p.slug} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
