// Démonstration seulement : remplace next/link par une navigation dans la même page.
import type { AnchorHTMLAttributes } from "react";
import { passer } from "../lib/passage";
export const versHash = (h: string) =>
  "#" +
  (h
    .replace(/[?#].*/, "")
    .slice(1)
    .replace(/\//g, "--") || "accueil");
import { derniere, garder } from "../lib/commander";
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
      { slug: "matelas-latex-mal-de-dos", nom: "Matelas latex spécial mal de dos", dim: "160 × 200", qte: 1, prix: 790, exemple: true },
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
  const h = versHash(avant || "/");
  if (location.hash === h) window.dispatchEvent(new Event("hashchange"));
  else location.hash = h;
}
/** Le même changement de page, en fondu, quand ce n'est pas un lien qui le demande. */
export const allerDoux = (href: string) =>
  passer(null, () => {
    aller(href);
    return new Promise((r) => setTimeout(r, 60));
  });
export default function Link({ href, onClick, prefetch: _, ...r }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; prefetch?: boolean }) {
  return (
    <a
      {...r}
      href={versHash(href)}
      onClick={(e) => {
        onClick?.(e);
        if (e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        const h = versHash(href.split("#")[0]);
        if (href.includes("#") || location.hash === h) aller(href);
        else
          passer(e.currentTarget, () => {
            aller(href);
            return new Promise((r) => setTimeout(r, 60)); // le temps que la page se dessine
          });
      }}
    />
  );
}
