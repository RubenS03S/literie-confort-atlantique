"use client";
// Le titre d'une partie de la page : bleu, avec le ruban jaune et bleu du logo qui passe derrière.
// Le ruban se déroule une fois, de gauche à droite, quand le titre arrive à l'écran. Tracé : lib/vague.ts. Couleurs : app/vague.css.
import { useEffect, useRef } from "react";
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

type Props = { children: React.ReactNode; id?: string; niveau?: "h1" | "h2" | "h3" | "p" };

export default function Titre({ children, id, niveau: H = "h2" }: Props) {
  const titre = useRef<HTMLElement>(null);
  useEffect(() => {
    const t = titre.current!;
    // déjà à l'écran : le ruban est là, on ne le rejoue pas
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || t.getBoundingClientRect().top < innerHeight * 0.9) return;
    t.classList.add("attend");
    guetter().observe(t);
    return () => guetteur?.unobserve(t);
  }, []);
  return (
    <H id={id} className="titre" ref={titre as React.Ref<never>}>
      {children}
      <svg className="titre-ruban" viewBox="0 0 390 50" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="v-or" d={TITRE.or} />
        <path className="v-bleu" d={TITRE.bleu} />
      </svg>
    </H>
  );
}
