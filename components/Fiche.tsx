"use client";
// Le haut de la page d'un article : son affiche et ses vraies photos qu'on fait glisser, posées sur la vague ;
// dans le bleu, son nom, sa taille, son prix et le bouton. Au téléphone, tout tient sur le premier écran.
// Sert aussi sur les catégories qui n'ont qu'un article : sommiers, surmatelas, oreillers.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";
import { euros, type Produit } from "@/data/catalogue";
import { FAUTEUILS, VUES } from "@/data/images";
import { articleDe } from "@/data/vitrine";
import { enCm } from "@/lib/boutique";
import { fr } from "@/lib/typo";
import { DEBOUT, MER } from "@/lib/vague";
import Eco from "./boutique/Eco";
import { usePanier } from "./boutique/Panier";
import Prix from "./boutique/Prix";
import { useDimension, type Dimension } from "./MaTaille";
import Poster, { type PhotoPoster } from "./Poster";

type Props = {
  p: Produit;
  d: Dimension;
  niveau?: "h1" | "h2";
  fil?: React.ReactNode;
  /** sur la page d'une catégorie : plus court, avec un lien vers la page de l'article */ seule?: boolean;
};

export default function Fiche({ p, d, niveau: H = "h1", fil, seule }: Props) {
  const { ajouter } = usePanier();
  const { dim, prendre } = d;
  const [vue, setVue] = useState(0);
  const [pretes, setPretes] = useState(1); // les photos se préparent une d'avance, pas toutes à l'ouverture
  const [barre, setBarre] = useState(false);
  const photos = useRef<HTMLUListElement>(null);
  const achat = useRef<HTMLDivElement>(null);

  const a = articleDe(p.slug);
  const vues = VUES[p.slug] || [];
  const fauteuil = FAUTEUILS[p.slug];
  const unique = p.tailles.length === 1;
  const t = p.tailles.find((x) => x.dimensions === dim) || p.tailles[0];
  const n = vues.length + 1;
  // le fauteuil de l'affiche prend la couleur choisie
  const c = fauteuil?.vues[dim];
  const nomPhoto = fauteuil && `${fauteuil.modele}-${dim.toLowerCase()}-assis.webp`;
  const photo: PhotoPoster | undefined = c && { ...c, src: `/fauteuils/${nomPhoto}`, petite: `/fauteuils/m/${nomPhoto}` };

  // la photo au milieu de l'écran est celle dont la petite image est entourée
  useEffect(() => {
    const piste = photos.current!;
    const o = new IntersectionObserver((l) => l.forEach((e) => e.isIntersecting && setVue([...piste.children].indexOf(e.target))), {
      root: piste,
      threshold: 0.6,
    });
    [...piste.children].forEach((x) => o.observe(x));
    return () => o.disconnect();
  }, []);

  useEffect(() => setPretes((x) => Math.max(x, vue + 1)), [vue]);

  // la petite barre d'achat n'apparaît que quand le grand bouton est passé au-dessus de l'écran, et s'efface au pied de page
  useEffect(() => {
    const cible = achat.current!;
    const pied = document.querySelector(".pied");
    let passe = false;
    let bas = false;
    const suivre = (note: (vu: boolean) => void, marge = "0px") =>
      new IntersectionObserver(
        ([e]) => {
          note(e.isIntersecting);
          setBarre(passe && !bas);
        },
        { rootMargin: marge },
      );
    // la zone descend jusqu'au bout de la page : le bouton n'en sort que par le haut, même après un grand saut
    const haut = suivre((vu) => (passe = !vu), "0px 0px 99999px 0px");
    const fin = suivre((vu) => (bas = vu));
    haut.observe(cible);
    if (pied) fin.observe(pied);
    return () => {
      haut.disconnect();
      fin.disconnect();
    };
  }, []);

  const montrer = (i: number) => {
    const k = (i + n) % n;
    setPretes((x) => Math.max(x, k + 1));
    photos.current?.scrollTo({
      left: photos.current.clientWidth * k,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  const bouton =
    t.prix !== null ? (
      <button type="button" className="bouton bouton-or" onClick={() => ajouter([{ slug: p.slug, dim, qte: 1 }])}>
        Ajouter au panier
      </button>
    ) : (
      <Link className="bouton bouton-or" href={`/commander?produit=${p.slug}&taille=${encodeURIComponent(dim)}`}>
        Demander le prix
      </Link>
    );

  return (
    <section className={`fi ${a.monde}` + (seule ? " seule" : "")} aria-label={a.nom}>
      <div className="fi-vues">
        {fil}
        <ul ref={photos} tabIndex={0} aria-label={`Photos : ${a.nom}`}>
          <li data-arrivee="">
            <Poster slug={p.slug} photo={photo} sizes={fauteuil ? "(max-width: 899px) 70vw, 42vw" : "(max-width: 899px) 100vw, 60vw"} vite />
          </li>
          {vues.map((v, i) => (
            <li key={v.src}>
              {i < pretes && (
                <img
                  src={v.petite}
                  srcSet={`${v.petite} ${v.src.startsWith("/affiches/") ? 900 : 800}w, ${v.src} ${v.l}w`}
                  sizes="(max-width: 899px) 100vw, 60vw"
                  alt={v.alt}
                  width={v.l}
                  height={v.h}
                  fetchPriority="low"
                />
              )}
            </li>
          ))}
        </ul>
        <button type="button" className="fi-fleche avant" onClick={() => montrer(vue - 1)} aria-label="Photo précédente">
          <CaretLeft size={24} aria-hidden />
        </button>
        <button type="button" className="fi-fleche apres" onClick={() => montrer(vue + 1)} aria-label="Photo suivante">
          <CaretRight size={24} aria-hidden />
        </button>
      </div>

      <div className="fi-bas">
        <svg className="fi-vague" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="v-or" d={MER.or} />
          <path className="v-filet" d={MER.filet} />
          <path className="v-corps" d={MER.corps} />
        </svg>
        <svg className="fi-debout" viewBox="340 0 60 1200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="v-or" d={DEBOUT.or} />
          <path className="v-filet" d={DEBOUT.filet} />
          <path className="v-corps" d={DEBOUT.bleu} />
        </svg>
        <div className="fi-in">
          <div className="fi-vignettes" role="group" aria-label="Les photos">
            {[null, ...vues].map((v, i) => (
              <button
                key={v?.src ?? "affiche"}
                type="button"
                onClick={() => montrer(i)}
                aria-label={`Photo ${i + 1} : ${v?.alt ?? a.nom}`}
                aria-current={vue === i ? "true" : undefined}
              >
                <img
                  src={v ? v.src.replace(/([^/]+)$/, "p/$1") : (photo?.petite ?? `/vitrine/p/${a.img}.webp`)}
                  alt=""
                  width={96}
                  height={72}
                  loading="lazy"
                  className={v ? "" : "entiere"}
                />
              </button>
            ))}
          </div>
          <H>{a.nom}</H>
          <p className="fi-dit">{fr(a.dit)}</p>
          {!unique && (
            <fieldset className={"fi-choix" + (fauteuil ? " couleurs" : "")}>
              <legend className="visually-hidden">{fauteuil ? "La couleur du tissu" : "La taille"}</legend>
              {p.tailles.map((x) => (
                <label key={x.dimensions}>
                  <input
                    type="radio"
                    name={`taille-${p.slug}`}
                    value={x.dimensions}
                    checked={dim === x.dimensions}
                    onChange={() => {
                      prendre(x.dimensions);
                      if (fauteuil) montrer(0);
                    }}
                  />
                  <span>
                    {fauteuil && <i className={x.dimensions === "Gris" ? "tissu-gris" : ""} aria-hidden="true" />}
                    {x.dimensions}
                  </span>
                </label>
              ))}
            </fieldset>
          )}
          <div className="fi-achat" ref={achat}>
            <p className="fi-prix" aria-live="polite">
              <strong className={t.prix === null ? "sans-prix" : ""}>{t.prix !== null ? <Prix n={t.prix} /> : "Prix sur demande"}</strong>
              {t.exemple ? <small>prix d'exemple</small> : <small>{unique ? `en ${enCm(dim)}` : fauteuil ? "livré et branché" : "livré et installé"}</small>}
              <Eco n={t.eco} />
            </p>
            {bouton}
          </div>
          <p className="fi-plus">
            <span>Livré gratuitement à 100 km de Nantes.</span> <span>{p.essaiGratuit ? "15 jours pour l'essayer." : "14 jours pour changer d'avis."}</span>
          </p>
          {seule && (
            <p className="voir-page">
              <Link href={`/produit/${p.slug}`}>Voir toutes les photos et les détails</Link>
            </p>
          )}
        </div>
      </div>

      <div className={"barre-achat" + (barre ? " vue" : "")} inert={!barre}>
        <div className="in">
          <p>
            <strong>{t.prix !== null ? euros(t.prix) : "Prix sur demande"}</strong>
            <span>{unique ? a.nom : enCm(dim)}</span>
          </p>
          {bouton}
        </div>
      </div>
    </section>
  );
}

/** Le même bloc, seul, sur la page d'une catégorie. */
export function FicheSeule({ p }: { p: Produit }) {
  return <Fiche p={p} d={useDimension(p)} niveau="h2" seule />;
}
