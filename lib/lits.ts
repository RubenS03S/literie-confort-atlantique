// Un lit = une configuration. « Composez votre lit », le ticket et le panier parlent tous la même langue.
import { PRODUITS } from "@/data/catalogue";
import { TAILLES_LIT, taille } from "./boutique";
import type { Ligne } from "@/components/boutique/Panier";

export type LigneTicket = { cle: string; nom: string; detail?: string; prix: number | null; eco?: number; exemple?: boolean };
export type Config = { dim: string; mat: string; som: boolean; sur: boolean; ore: 0 | 1 | 2 };
// « Composez votre lit » montre des images préparées : seulement les articles qui en ont
export const enImages = (slug: string, dim: string) => dim !== "90 × 190" || !["matelas-premium-special-dos", "surmatelas-royal-palace"].includes(slug);
export const MATELAS = PRODUITS.filter((p) => ["matelas-mousse-19-cm", "matelas-premium-special-dos"].includes(p.slug)),
  SOMMIER = PRODUITS.find((p) => p.slug === "sommier")!,
  SUR = PRODUITS.find((p) => p.slug === "surmatelas-royal-palace")!,
  OREILLER = PRODUITS.find((p) => p.rayon === "oreillers-couettes")!;
export const DEPART: Config = { dim: "140 × 190", mat: MATELAS[0].slug, som: true, sur: false, ore: 2 };

/** Remet une configuration d'aplomb : pas de Premium ni de surmatelas en 90, un seul oreiller pour une personne. */
export function normaliser(c: Config): Config {
  const t = TAILLES_LIT.find((x) => x.dim === c.dim)!,
    dispo = MATELAS.filter((p) => taille(p, c.dim) && enImages(p.slug, c.dim)),
    mat = dispo.some((p) => p.slug === c.mat) ? c.mat : dispo[0].slug;
  return { ...c, mat, sur: c.sur && !!taille(SUR, c.dim) && enImages(SUR.slug, c.dim), ore: t.places === 1 && c.ore === 2 ? 1 : c.ore };
}
export function lignesDe(c: Config): Ligne[] {
  const l: Ligne[] = [{ slug: c.mat, dim: c.dim, qte: 1 }];
  if (c.som) l.push({ slug: SOMMIER.slug, dim: c.dim, qte: 1 });
  if (c.sur) l.push({ slug: SUR.slug, dim: c.dim, qte: 1 });
  if (c.ore) l.push({ slug: OREILLER.slug, dim: OREILLER.tailles[0].dimensions, qte: c.ore });
  return l;
}
const PIECE: Record<string, string> = { matelas: "matelas", sommiers: "sommier", "accessoires-literie": "surmatelas", "oreillers-couettes": "oreillers" };
const COURT: Record<string, string> = {
  "surmatelas-royal-palace": "Surmatelas Royal Palace",
  "oreiller-confort": "Oreiller confort",
  "matelas-premium-special-dos": "Matelas Premium, spécial dos",
};
export function ticketDe(lignes: Ligne[]) {
  const t: LigneTicket[] = lignes.map((l) => {
    const p = PRODUITS.find((x) => x.slug === l.slug)!,
      x = taille(p, l.dim);
    return {
      cle: PIECE[p.rayon] || p.slug,
      nom: (COURT[p.slug] || p.nom) + (l.qte > 1 ? ` x ${l.qte}` : ""),
      detail: /^\d/.test(l.dim) ? `${l.dim} cm` : l.dim,
      prix: x?.prix == null ? null : x.prix * l.qte,
      eco: x?.eco && x.eco * l.qte,
      exemple: x?.exemple,
    };
  });
  return { lignes: t, complet: t.every((x) => x.prix !== null), total: t.reduce((n, x) => n + (x.prix || 0), 0), eco: t.reduce((n, x) => n + (x.eco || 0), 0) };
}
