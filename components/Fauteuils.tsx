"use client";
// Les deux fauteuils, en grand, chacun sur sa couleur devant son nom.
// Trois boutons montrent ses positions, deux autres sa couleur. Ce ne sont que de vraies photos, détourées :
// public/fauteuils/<modele>-<couleur>-<position>.webp, et les mêmes en petit dans m/.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { euros } from "@/data/catalogue";
import { FAUTEUILS } from "@/data/images";
import { trouver } from "@/lib/boutique";
import { fr } from "@/lib/typo";
import { MER } from "@/lib/vague";
import { usePanier } from "./boutique/Panier";
import Titre from "./Titre";
import Vague from "./Vague";

const POSITIONS = [
  { k: "assis", nom: "Assis" },
  { k: "allonge", nom: "Allongé" },
  { k: "leve", nom: "Relevé" },
] as const;
type Position = (typeof POSITIONS)[number]["k"];
type Modele = {
  slug: string;
  modele: string;
  monde: string;
  mot: string;
  nom: string;
  dit: string;
  /** les photos de chaque couleur : voir FAUTEUILS dans data/images.ts */
  vues: (typeof FAUTEUILS)[string]["vues"];
};
const MODELES: Modele[] = [
  {
    slug: "fauteuil-relax-paris",
    modele: "paris",
    monde: "monde-paris",
    mot: "PARIS",
    nom: "Fauteuil releveur Paris",
    dit: "Un moteur : le dossier et le repose-pieds bougent ensemble.",
    vues: FAUTEUILS["fauteuil-relax-paris"].vues,
  },
  {
    slug: "fauteuil-relax-bordeaux",
    modele: "bordeaux",
    monde: "monde-bordeaux",
    mot: "BORDEAUX",
    nom: "Fauteuil releveur Bordeaux",
    dit: "Deux moteurs : le dossier et le repose-pieds se règlent séparément.",
    vues: FAUTEUILS["fauteuil-relax-bordeaux"].vues,
  },
];
const nomPosition: Record<Position, string> = { assis: "assis", allonge: "allongé, repose-pieds sorti", leve: "relevé, pour aider à se lever" };

/** `suite` : au téléphone, il vient sous l'autre fauteuil, et la vague du dessus descend sur lui */
function Affiche({ m, suite }: { m: Modele; suite?: boolean }) {
  const p = trouver(m.slug)!;
  const { ajouter } = usePanier();
  const couleurs = p.tailles.map((t) => t.dimensions);
  const [couleur, setCouleur] = useState(couleurs[0]);
  const [position, setPosition] = useState<Position>("assis");
  const [pret, setPret] = useState(false); // les autres photos se chargent quand le fauteuil arrive à l'écran
  const boite = useRef<HTMLElement>(null);
  const t = p.tailles.find((x) => x.dimensions === couleur)!;
  useEffect(() => {
    const o = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        o.disconnect();
        setPret(true);
      },
      { rootMargin: "120px" },
    );
    o.observe(boite.current!);
    return () => o.disconnect();
  }, []);
  return (
    <article ref={boite} className={`fa ${m.monde}`}>
      <i className="fa-lumiere" aria-hidden="true" />
      <span className="fa-mot" aria-hidden="true">
        {m.mot}
      </span>
      <div className="fa-photos" role="img" aria-label={`${m.nom} ${couleur.toLowerCase()}, ${nomPosition[position]}`}>
        {couleurs.map((c) =>
          POSITIONS.map((x) => {
            const vu = c === couleur && x.k === position;
            if (!vu && !pret) return null;
            const v = m.vues[c],
              n = `${m.modele}-${c.toLowerCase()}-${x.k}.webp`;
            return (
              <img
                key={n}
                className={vu ? "vu" : ""}
                style={{ "--large": v.large, "--milieu": `-${v.milieu}%` } as React.CSSProperties}
                src={`/fauteuils/${n}`}
                srcSet={`/fauteuils/m/${n} 1000w, /fauteuils/${n} ${v.l}w`}
                sizes="(max-width: 899px) 82vw, 42vw"
                alt=""
                width={v.l}
                height={v.h}
                loading="lazy"
              />
            );
          }),
        )}
      </div>
      {suite && <Vague haut />}
      <div className="fa-bas">
        <svg className="fa-vague" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="v-or" d={MER.or} />
          <path className="v-filet" d={MER.filet} />
          <path className="v-corps" d={MER.corps} />
        </svg>
        <div className="fa-choix" role="group" aria-label="Voir le fauteuil">
          {POSITIONS.map((x) => (
            <button key={x.k} type="button" aria-pressed={position === x.k} onClick={() => setPosition(x.k)}>
              {x.nom}
            </button>
          ))}
        </div>
        <div className="fa-nom">
          <h3>
            <Link href={`/produit/${m.slug}`}>{m.nom}</Link>
          </h3>
          <p>{t.prix !== null ? euros(t.prix) : "Prix sur demande"}</p>
        </div>
        <p className="fa-dit">{fr(m.dit)}</p>
        <div className="fa-couleurs" role="group" aria-label="La couleur du tissu">
          {couleurs.map((c) => (
            <button key={c} type="button" aria-pressed={couleur === c} onClick={() => setCouleur(c)}>
              <i className={`tissu-${c.toLowerCase()}`} aria-hidden="true" />
              {c}
            </button>
          ))}
        </div>
        <div className="fa-achat">
          {t.prix !== null ? (
            <button type="button" className="bouton bouton-or" onClick={() => ajouter([{ slug: p.slug, dim: couleur, qte: 1 }])}>
              Ajouter au panier
            </button>
          ) : (
            <Link className="bouton bouton-or" href={`/commander?produit=${p.slug}&taille=${encodeURIComponent(couleur)}`}>
              Demander le prix
            </Link>
          )}
          <small>Livré, installé et branché chez vous.</small>
        </div>
        <p className="voir-page">
          <Link href={`/produit/${m.slug}`}>Voir toutes les photos et les détails</Link>
        </p>
      </div>
    </article>
  );
}

export default function Fauteuils({ titre = "Nos fauteuils releveurs", discret }: { titre?: string; discret?: boolean }) {
  return (
    <section className="fauteuils" id="fauteuils" aria-labelledby="fauteuils-titre">
      <div className={"in fauteuils-tete" + (discret ? " visually-hidden" : "")}>
        <Titre id="fauteuils-titre">{titre}</Titre>
        <p>Une pression sur la télécommande : il s'allonge pour la sieste, puis il vous aide à vous lever.</p>
      </div>
      <div className="fa-deux">
        {MODELES.map((m, i) => (
          <Affiche key={m.slug} m={m} suite={i > 0} />
        ))}
      </div>
    </section>
  );
}
