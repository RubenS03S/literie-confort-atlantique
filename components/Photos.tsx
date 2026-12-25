"use client";
// Les photos d'un article, qu'on fait glisser avec le doigt : l'article dans une chambre, puis seul sur sa couleur, puis ses vraies photos de près.
// Sert en haut de la page d'un article (Fiche.tsx) et sur la page des matelas (Affiche.tsx). Les photos se préparent une d'avance, pas toutes à l'ouverture.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";
import { CHAMBRE, VUES, taillesDe, type Vue } from "@/data/images";
import { articleDe } from "@/data/vitrine";
import Poster, { type PhotoPoster } from "./Poster";

/** l'ordre des photos ; la case vide est l'affiche de couleur (Poster.tsx), la première pour un fauteuil parce qu'elle suit la couleur choisie */
const suiteDe = (slug: string): (Vue | null)[] => (CHAMBRE[slug] ? [CHAMBRE[slug], null, ...VUES[slug]] : [null, ...(VUES[slug] || [])]);

export function usePhotos(slug: string) {
  const suite = suiteDe(slug);
  const n = suite.length;
  const piste = useRef<HTMLUListElement>(null);
  const [vue, setVue] = useState(0);
  const [pretes, setPretes] = useState(1);

  // la photo au milieu de l'écran est celle dont la petite image est entourée
  useEffect(() => {
    const l = piste.current!;
    const o = new IntersectionObserver((v) => v.forEach((e) => e.isIntersecting && setVue([...l.children].indexOf(e.target))), { root: l, threshold: 0.6 });
    [...l.children].forEach((x) => o.observe(x));
    return () => o.disconnect();
  }, []);
  useEffect(() => setPretes((x) => Math.max(x, vue + 1)), [vue]);

  const montrer = (i: number) => {
    const k = (i + n) % n;
    setPretes((x) => Math.max(x, k + 1));
    piste.current?.scrollTo({
      left: piste.current.clientWidth * k,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };
  return { slug, suite, piste, vue, pretes, montrer };
}
export type Photos = ReturnType<typeof usePhotos>;

type Props = {
  ph: Photos;
  sizes: string;
  /** le fauteuil dans la couleur choisie */ affiche?: PhotoPoster;
  /** toucher une photo ouvre cette page */ lien?: string;
  /** la première photo se charge tout de suite */ vite?: boolean;
};

export function Piste({ ph, sizes, affiche, lien, vite }: Props) {
  const { slug, suite, piste, vue, pretes, montrer } = ph;
  const nom = articleDe(slug).nom;
  return (
    <>
      <ul className="piste" ref={piste} tabIndex={0} aria-label={`Photos : ${nom}`}>
        {suite.map((v, i) => {
          const photo = v ? (
            i <= pretes && (
              <img
                src={v.petite}
                srcSet={taillesDe(v)}
                sizes={sizes}
                alt={v.alt}
                width={v.l}
                height={v.h}
                loading={i || vite ? "eager" : "lazy"}
                fetchPriority={i ? "low" : vite ? "high" : "auto"}
              />
            )
          ) : (
            <Poster slug={slug} photo={affiche} sizes={sizes} vite={!i && vite} />
          );
          return (
            <li key={v?.src ?? "affiche"} data-arrivee={i ? undefined : ""} className={v === CHAMBRE[slug] ? "chambre" : undefined}>
              {lien ? (
                <Link href={lien} tabIndex={-1} aria-hidden="true">
                  {photo}
                </Link>
              ) : (
                photo
              )}
            </li>
          );
        })}
      </ul>
      <button type="button" className="piste-fleche avant" onClick={() => montrer(vue - 1)} aria-label="Photo précédente">
        <CaretLeft size={24} aria-hidden />
      </button>
      <button type="button" className="piste-fleche apres" onClick={() => montrer(vue + 1)} aria-label="Photo suivante">
        <CaretRight size={24} aria-hidden />
      </button>
    </>
  );
}

/** Les mêmes en tout petit : on en touche une, elle vient. */
export function Vignettes({ ph, affiche }: { ph: Photos; affiche?: PhotoPoster }) {
  const a = articleDe(ph.slug);
  return (
    <div className="vignettes" role="group" aria-label="Les photos">
      {ph.suite.map((v, i) => (
        <button
          key={v?.src ?? "affiche"}
          type="button"
          onClick={() => ph.montrer(i)}
          aria-label={`Photo ${i + 1} : ${v?.alt ?? a.nom}`}
          aria-current={ph.vue === i ? "true" : undefined}
          className={v ? undefined : `seul ${a.monde}`}
        >
          <img src={v ? v.src.replace(/([^/]+)$/, "p/$1") : (affiche?.petite ?? `/vitrine/p/${a.img}.webp`)} alt="" width={96} height={72} loading="lazy" />
        </button>
      ))}
    </div>
  );
}
