import type { Metadata } from "next";
import Link from "next/link";
import Grille from "@/components/Grille";
import Rayons from "@/components/Rayons";

export const metadata: Metadata = {
  title: "Page introuvable | Literie Confort Atlantique",
  description: "Cette page n'existe pas ou plus. Retrouvez nos matelas, sommiers et fauteuils livrés à 100 km autour de Nantes.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Rayons />
      <div className="in page-tete">
        <h1>Cette page n'existe plus</h1>
        <p>
          Ou l'adresse est mal écrite. Tout ce qu'on vend est juste en dessous. <Link href="/">Retour à l'accueil</Link>
        </p>
      </div>
      <Grille titre="Toute la boutique" litComplet />
    </>
  );
}
