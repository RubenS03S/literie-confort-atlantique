// Une case du catalogue : l'article sur sa couleur, son nom, son prix. On touche n'importe où, sa page s'ouvre.
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { euros, type Produit } from "@/data/catalogue";
import { articleDe, imagesDe } from "@/data/vitrine";
import { offre } from "@/lib/boutique";

type Props = {
  p: Produit;
  /** la page parle déjà d'une taille : la case donne son prix */
  taille?: string;
  /** visible dès l'ouverture de la page : la photo se charge tout de suite */
  vite?: boolean;
};

export default function Carte({ p, taille, vite }: Props) {
  const a = articleDe(p.slug);
  const o = offre(p, taille);
  return (
    <article className={`carte ${a.monde}`}>
      <Link href={o.adresse}>
        <span className="carte-photo" data-photo>
          <img
            className={`ca-${a.img}`}
            src={`/vitrine/m/${a.img}.webp`}
            srcSet={imagesDe(a)}
            sizes="(max-width: 699px) 46vw, 380px"
            alt=""
            width={a.l}
            height={a.h}
            loading={vite ? "eager" : "lazy"}
          />
          <i className="carte-aller" aria-hidden="true">
            <ArrowRight size={20} weight="bold" />
          </i>
        </span>
        <h3>{a.nom}</h3>
        <span className="carte-prix">
          {o.montre?.prix != null ? (
            <strong>
              {o.varie && <small>dès </small>}
              {euros(o.montre.prix)}
            </strong>
          ) : (
            <strong className="sans-prix">Prix sur demande</strong>
          )}
          {taille && o.detail && <small>{o.detail}</small>}
          {o.montre?.exemple && <small className="exemple">prix d'exemple</small>}
        </span>
      </Link>
    </article>
  );
}
