"use client";
// La grande affiche d'un matelas, posé sur la vague du logo : on touche sa taille, le prix suit, on ajoute au panier.
import Link from "next/link";
import { PRODUITS, type Produit } from "@/data/catalogue";
import { AFFICHES } from "@/data/images";
import { fr } from "@/lib/typo";
import { MER } from "@/lib/vague";
import { BoutonAchat, useOffre } from "./Achat";
import Eco from "./boutique/Eco";
import Prix from "./boutique/Prix";
import { useMaTaille } from "./MaTaille";
import Scene from "./Scene";

export function Affiche({ p, vite }: { p: Produit; vite?: boolean }) {
  const o = useOffre(p);
  const { choisir } = useMaTaille();
  const a = AFFICHES[p.slug];
  const prise = o.choisie?.dimensions;
  return (
    <article className={`affiche ${a.monde}`}>
      <Link href={o.adresse} className="affiche-scene" tabIndex={-1} aria-hidden="true" data-photo>
        <Scene slug={p.slug} sizes="(max-width: 899px) 100vw, 50vw" vite={vite} />
      </Link>
      <div className="affiche-bas">
        <svg className="affiche-vague" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="v-or" d={MER.or} />
          <path className="v-filet" d={MER.filet} />
          <path className="v-corps" d={MER.corps} />
        </svg>
        <h3>
          <Link href={o.adresse}>{p.nom}</Link>
        </h3>
        <p className="affiche-dit">{fr(a.dit)}</p>
        <div className="affiche-tailles" role="group" aria-label={`La taille du ${p.nom.toLowerCase()}`}>
          {p.tailles.map((t) => (
            <button key={t.dimensions} type="button" aria-pressed={prise === t.dimensions} onClick={() => choisir(prise === t.dimensions ? "" : t.dimensions)}>
              {t.dimensions}
            </button>
          ))}
        </div>
        <div className="affiche-achat">
          <p className="affiche-prix" aria-live="polite">
            {o.montre?.prix != null ? (
              <strong>
                {o.varie && <span>dès </span>}
                <Prix n={o.montre.prix} />
              </strong>
            ) : (
              <strong className="sans-prix">Prix sur demande</strong>
            )}
            {o.absente ? <small>{o.detail}</small> : o.montre?.exemple && <small>prix d'exemple</small>}
            {o.choisie && <Eco n={o.choisie.eco} />}
          </p>
          <BoutonAchat p={p} o={o} />
        </div>
      </div>
    </article>
  );
}

/** Les deux matelas, chacun dans sa couleur, d'un bord à l'autre de l'écran. */
export default function LesMatelas({ vite }: { vite?: boolean }) {
  return (
    <div className="affiches">
      {PRODUITS.filter((p) => AFFICHES[p.slug]).map((p) => (
        <Affiche key={p.slug} p={p} vite={vite} />
      ))}
    </div>
  );
}
