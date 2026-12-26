// Une case du catalogue, comme dans toutes les boutiques : l'article chez soi, son nom, ce que c'est, ses tailles, son prix, et « Ajouter au panier ».
// On touche n'importe où, sa page s'ouvre. Le bouton, lui, met dans le panier.
import Link from "next/link";
import type { Produit } from "@/data/catalogue";
import { photoDe, secondeDe, taillesDe, type Vue } from "@/data/images";
import { articleDe } from "@/data/vitrine";
import { fr } from "@/lib/typo";
import Francais from "./Francais";
import { AchatCarte } from "./Achat";

type Props = {
  p: Produit;
  /** la page parle déjà d'une taille : la case donne son prix */
  taille?: string;
  /** visible dès l'ouverture de la page : la photo se charge tout de suite */
  vite?: boolean;
};

export default function Carte({ p, taille, vite }: Props) {
  const a = articleDe(p.slug);
  return (
    <article className="carte">
      <AchatCarte p={p} taille={taille}>
        <CartePhoto nom={a.img} v={photoDe(p.slug)} seconde={secondeDe(p.slug)} vite={vite} />
        <h3>
          <Link href={`/produit/${p.slug}`}>{a.nom}</Link>
        </h3>
        <p>{fr(a.quoi)}</p>
        {p.francais && <Francais />}
      </AchatCarte>
    </article>
  );
}

/** La photo. Au téléphone, elle est carrée et cadrée de plus près (public/rayon/c/). Avec une souris, une seconde photo apparaît quand on passe dessus ;
 *  un téléphone ne la charge pas. */
export function CartePhoto({ nom, v, seconde, vite }: { nom: string; v: Vue; seconde?: Vue; vite?: boolean }) {
  return (
    <div className="carte-photo">
      <picture>
        <source media="(max-width: 699px)" srcSet={`/rayon/c/${nom}.webp`} />
        <img src={v.petite} srcSet={taillesDe(v)} sizes="(max-width: 1099px) 42vw, 520px" alt="" width={v.l} height={v.h} loading={vite ? "eager" : "lazy"} />
      </picture>
      {seconde && <img className="carte-seconde" src={seconde.petite} alt="" width={seconde.l} height={seconde.h} loading="lazy" />}
    </div>
  );
}
