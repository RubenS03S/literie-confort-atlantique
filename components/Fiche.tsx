"use client";
// Le haut de la page d'un article : ses photos qu'on fait glisser, posées sur la vague ;
// dans le bleu, son nom, sa taille, son prix, le bouton, et le numéro. Au téléphone, tout tient sur le premier écran.
// Sert aussi sur les catégories qui n'ont qu'un article : surmatelas, oreillers.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUUpLeft, Phone, ShieldCheck, Truck, Wrench } from "@phosphor-icons/react/dist/ssr";
import { demander, euros, garantieDe, sansPrix, STOCK, type Produit } from "@/data/catalogue";
import { FAUTEUILS } from "@/data/images";
import { SITE } from "@/data/site";
import { articleDe } from "@/data/vitrine";
import { ajour, enBoutons, enCm } from "@/lib/boutique";
import { fr } from "@/lib/typo";
import { DEBOUT, MER } from "@/lib/vague";
import Eco from "./boutique/Eco";
import { usePanier } from "./boutique/Panier";
import Prix from "./boutique/Prix";
import Francais from "./Francais";
import { useDimension, type Dimension } from "./MaTaille";
import { Piste, usePhotos, Vignettes } from "./Photos";
import type { PhotoPoster } from "./Poster";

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
  const [barre, setBarre] = useState(false);
  const ph = usePhotos(p.slug);
  const achat = useRef<HTMLDivElement>(null);

  const a = articleDe(p.slug);
  const fauteuil = FAUTEUILS[p.slug];
  const unique = p.tailles.length === 1;
  const t = p.tailles.find((x) => x.dimensions === dim) || p.tailles[0];
  const chips = enBoutons(p);
  const reste = p.tailles.filter((x) => !chips.includes(x));
  // le fauteuil de l'affiche prend la couleur choisie
  const c = fauteuil?.vues[dim];
  const nomPhoto = fauteuil && `${fauteuil.modele}-${dim.toLowerCase()}-assis.webp`;
  const photo: PhotoPoster | undefined = c && { ...c, src: `/fauteuils/${nomPhoto}`, petite: `/fauteuils/m/${nomPhoto}` };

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
        { root: document, rootMargin: marge }, // `document` : la marge compte aussi quand la page est ouverte dans une application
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

  const bouton =
    t.prix !== null ? (
      <button type="button" className="bouton bouton-or" onClick={() => ajouter([{ slug: p.slug, dim, qte: 1 }])}>
        Ajouter au panier
      </button>
    ) : (
      <Link className="bouton bouton-or" href={`/commander?produit=${p.slug}&taille=${encodeURIComponent(dim)}`}>
        {demander(p)}
      </Link>
    );

  // sur la page d'une catégorie, elles passent sous le bouton : il reste sur le premier écran
  const vignettes = <Vignettes ph={ph} affiche={photo} />;

  return (
    <section className={`fi ${a.monde}` + (seule ? " seule" : "")} aria-label={a.nom}>
      <div className="fi-vues">
        {fil}
        <Piste ph={ph} affiche={photo} sizes={fauteuil ? "(max-width: 899px) 70vw, 42vw" : "(max-width: 899px) 100vw, 60vw"} vite />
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
          {!seule && vignettes}
          {p.gamme && <p className="gamme">{p.gamme}</p>}
          <H>{a.nom}</H>
          <p className="fi-dit">{fr(a.dit)}</p>
          {p.francais && (
            <p className="surs">
              <Francais />
            </p>
          )}
          {!unique && (
            <fieldset className={"fi-choix" + (fauteuil ? " couleurs" : chips.length > 4 ? " rangs" : "")}>
              <legend className="visually-hidden">{fauteuil ? "La couleur du tissu" : "La taille"}</legend>
              {chips.map((x) => (
                <label key={x.dimensions}>
                  <input
                    type="radio"
                    name={`taille-${p.slug}`}
                    value={x.dimensions}
                    checked={dim === x.dimensions}
                    onChange={() => {
                      prendre(x.dimensions);
                      if (fauteuil) ph.montrer(0);
                    }}
                  />
                  <span>
                    {fauteuil && <i className={x.dimensions === "Gris" ? "tissu-gris" : ""} aria-hidden="true" />}
                    {x.dimensions}
                  </span>
                </label>
              ))}
              {reste.length > 0 && (
                <select
                  aria-label="Une autre taille"
                  className={reste.some((x) => x.dimensions === dim) ? "pris" : ""}
                  value={reste.some((x) => x.dimensions === dim) ? dim : ""}
                  onChange={(e) => e.target.value && prendre(e.target.value)}
                >
                  <option value="">Autres…</option>
                  {reste.map((x) => (
                    <option key={x.dimensions}>{x.dimensions}</option>
                  ))}
                </select>
              )}
            </fieldset>
          )}
          <div className="fi-achat" ref={achat}>
            <p className="fi-prix" aria-live="polite">
              <strong className={t.prix === null ? "sans-prix" : ""}>
                {t.prix !== null ? (
                  <>
                    <Prix n={t.prix} /> <span className="ttc">TTC</span>
                  </>
                ) : (
                  sansPrix(p)
                )}
              </strong>
              {t.exemple ? <small>prix d'exemple</small> : p.epuise ? null : <small>{unique ? `en ${enCm(dim)}` : "livraison gratuite"}</small>}
              <Eco n={t.eco} />
            </p>
            {bouton}
          </div>
          {p.stock && <p className="stock">{STOCK}</p>}
          <ul className="fi-plus">
            <li>
              <Truck size={26} aria-hidden />
              <b>Livraison gratuite</b> à 100 km de Nantes
            </li>
            {garantieDe(p) ? (
              <li>
                <ShieldCheck size={26} aria-hidden />
                <b>Garanti {p.garantieAns} ans</b> {p.rayon === "matelas" ? "sur un sommier adapté" : "avec un certificat"}
              </li>
            ) : (
              <li>
                <Wrench size={26} aria-hidden />
                <b>{fauteuil ? "Installé et branché" : "Installé chez vous"}</b> gratuitement
              </li>
            )}
            <li>
              <ArrowUUpLeft size={26} aria-hidden />
              <b>{p.essaiGratuit ? "15 jours" : "14 jours"}</b> {p.essaiGratuit ? "pour l'essayer" : "pour changer d'avis"}
            </li>
          </ul>
          {seule && vignettes}
          {SITE.telephone && (
            <p className="fi-question">
              Une question ?{" "}
              <a href={`tel:${SITE.telephoneLien}`}>
                <Phone size={18} weight="fill" aria-hidden /> {SITE.telephone}
              </a>
            </p>
          )}
          {seule && (
            <p className="voir-page">
              <Link href={`/produit/${p.slug}`}>Voir toutes les photos et les détails</Link>
            </p>
          )}
        </div>
      </div>

      <div className={"barre-achat" + (barre ? " vue" : "")} inert={!barre}>
        <div className="in">
          {SITE.telephone && (
            <a className="barre-tel" href={`tel:${SITE.telephoneLien}`} aria-label={`Appeler le ${SITE.telephone}`}>
              <Phone size={22} weight="fill" aria-hidden />
            </a>
          )}
          <p>
            <strong>{t.prix !== null ? euros(t.prix) : unique ? a.nom : enCm(dim)}</strong>
            <span>{t.prix === null ? sansPrix(p) : unique ? a.nom : enCm(dim)}</span>
          </p>
          {bouton}
        </div>
      </div>
    </section>
  );
}

/** Le même bloc, seul, sur la page d'une catégorie. */
export function FicheSeule({ p }: { p: Produit }) {
  const a = ajour(p);
  return <Fiche p={a} d={useDimension(a)} niveau="h2" seule />;
}
