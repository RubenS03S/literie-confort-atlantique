"use client";
// Le titre d'une partie de la page : bleu, avec le ruban jaune et bleu du logo dessous, sans jamais toucher les lettres.
// Le ruban se déroule une fois, de gauche à droite, quand le titre arrive à l'écran. Tracé : lib/vague.ts. Couleurs : app/vague.css.
import { useEffect, useRef, type RefObject } from "react";
import { TITRE } from "@/lib/vague";

let guetteur: IntersectionObserver | null = null;
const guetter = () =>
  (guetteur ||= new IntersectionObserver(
    (l) =>
      l.forEach((x) => {
        if (!x.isIntersecting) return;
        x.target.classList.remove("attend");
        guetteur!.unobserve(x.target);
      }),
    { rootMargin: "0px 0px -10% 0px", threshold: 0.5 },
  ));

/** le ruban attend, enroulé, que `quoi` arrive à l'écran */
function useDeroule(quoi: RefObject<Element | null>) {
  useEffect(() => {
    const t = quoi.current!;
    // déjà à l'écran : le ruban est là, on ne le rejoue pas
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || t.getBoundingClientRect().top < innerHeight * 0.9) return;
    t.classList.add("attend");
    guetter().observe(t);
    return () => guetteur?.unobserve(t);
  }, [quoi]);
}

const Traits = () => (
  <>
    <path className="v-or" d={TITRE.or} />
    <path className="v-bleu" d={TITRE.bleu} />
  </>
);
const DESSIN = { viewBox: "0 0 390 32", preserveAspectRatio: "none", "aria-hidden": true, focusable: false } as const;

type Props = { children: React.ReactNode; id?: string; niveau?: "h1" | "h2" | "h3" | "p" };

export default function Titre({ children, id, niveau: H = "h2" }: Props) {
  const titre = useRef<HTMLElement>(null);
  useDeroule(titre);
  return (
    <H id={id} className="titre" ref={titre as React.Ref<never>}>
      {children}
      <svg className="titre-ruban" {...DESSIN}>
        <Traits />
      </svg>
    </H>
  );
}

/** Le même ruban, sans titre : dans « Composez votre lit », au téléphone, il passe sur le mur, derrière le lit. */
export function Ruban({ className }: { className: string }) {
  const boite = useRef<HTMLDivElement>(null);
  useDeroule(boite);
  return (
    <div className={`${className} ruban-seul sur-bleu`} ref={boite} aria-hidden="true">
      <svg className="titre-ruban" {...DESSIN}>
        <Traits />
      </svg>
    </div>
  );
}
