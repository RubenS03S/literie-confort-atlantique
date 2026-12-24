"use client";
// Les catégories, en une seule ligne, sous l'en-tête : on passe de l'une à l'autre sans ouvrir le menu.
// Celle où l'on est porte le ruban du logo. Sur ordinateur, l'en-tête les montre déjà : la ligne disparaît (app/article.css).
import { useEffect, useRef } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/images";
import { TITRE } from "@/lib/vague";

const LIENS = [...CATEGORIES.map((c) => ({ slug: c.slug, nom: c.nom })), { slug: "composer-mon-lit", nom: "Lit complet" }];

export default function Rayons({ actif }: { actif?: string }) {
  const liste = useRef<HTMLUListElement>(null);
  // sur un petit écran, celle où l'on est peut être hors de vue, à droite
  useEffect(() => {
    const l = liste.current!,
      a = l.querySelector<HTMLElement>("[aria-current]");
    if (a) l.scrollLeft = a.offsetLeft - (l.clientWidth - a.offsetWidth) / 2;
  }, []);
  return (
    <nav className="rayons" aria-label="Les catégories de la boutique">
      <ul ref={liste}>
        {LIENS.map((c) => (
          <li key={c.slug}>
            <Link href={`/${c.slug}`} aria-current={actif === c.slug ? "page" : undefined}>
              {c.nom}
              {actif === c.slug && (
                <svg viewBox="0 0 390 50" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <path className="v-or" d={TITRE.or} />
                  <path className="v-bleu" d={TITRE.bleu} />
                </svg>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
