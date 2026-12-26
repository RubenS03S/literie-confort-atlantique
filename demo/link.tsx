// Démonstration seulement : remplace next/link par une navigation dans la même page.
import type { AnchorHTMLAttributes } from "react";
import { passer } from "../lib/passage";
import { derniere, garder } from "../lib/commander";
import { ouvrir, route } from "./route";
/** « /produit/sommier » devient « produit--sommier » */
const nomDe = (h: string) =>
  h
    .replace(/[?#].*/, "")
    .slice(1)
    .replace(/\//g, "--") || "accueil";
// « Après l'achat » et « Suivi » ont besoin d'une commande : s'il n'y en a pas, on en montre une d'exemple.
const EXEMPLE = () => {
  const t = new Date(Date.now() - 6e4).toISOString();
  return {
    n: `LCA-${t.slice(2, 10).replace(/-/g, "")}-4821`,
    le: t,
    etat: "payee" as const,
    paye: t,
    nom: "Marie Lefèvre",
    telephone: "06 00 00 00 00",
    email: "marie@exemple.fr",
    adresse: "12 rue Félix Faure",
    cp: "44400",
    ville: "Rezé",
    etage: "2e étage",
    ascenseur: "oui",
    jours: ["mardi", "jeudi"],
    moments: ["matin"],
    reprise: true,
    lignes: [
      { slug: "matelas-premium-special-dos", nom: "Matelas Confort Premium, spécial dos", dim: "160 × 200", qte: 1, prix: 790, exemple: true },
      { slug: "sommier", nom: "Sommier", dim: "160 × 200", qte: 1, prix: 249, exemple: true },
      { slug: "oreiller-confort", nom: "Oreiller confort", dim: "60 × 60", qte: 2, prix: 29, exemple: true },
    ],
    total: 1097,
  };
};
export function aller(href: string) {
  if (/^\/(merci|suivi)/.test(href) && !derniere()) garder(EXEMPLE());
  const [avant, ancre] = href.split("#");
  const [, q] = avant.split("?");
  (window as any).__q = q || "";
  (window as any).__ancre = ancre || "";
  ouvrir(avant ? nomDe(avant) : route());
}
const attendre = () => new Promise<void>((r) => setTimeout(r, 60)); // le temps que la page se dessine
/** Change de page sous la vague, quand ce n'est pas un lien qui le demande. */
export const allerDoux = (href: string) =>
  passer(() => {
    aller(href);
    return attendre();
  });
/** Pas de `href` : pour une application qui montre la maquette, ce n'est pas un lien vers une autre page. */
export default function Link({ href, onClick, prefetch: _, ...r }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; prefetch?: boolean }) {
  const va = (e: React.MouseEvent<HTMLAnchorElement> | React.KeyboardEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const ici = nomDe(href.split("#")[0]) === route();
    // depuis le menu, c'est lui qui découvre la nouvelle page en se retirant
    if (href.includes("#") || ici || e.currentTarget.closest(".menu")) aller(href);
    else allerDoux(href);
  };
  return (
    <a
      {...r}
      role="link"
      tabIndex={r.tabIndex ?? 0}
      data-vers={href}
      onClick={(e) => {
        onClick?.(e);
        va(e);
      }}
      onKeyDown={(e) => e.key === "Enter" && e.currentTarget.click()}
    />
  );
}
