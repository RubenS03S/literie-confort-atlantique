// Les villes écrites sur la carte de livraison. Calculé pendant la fabrication du site : le visiteur ne télécharge que ce qui s'affiche.
import { VILLES } from "@/data/villes";
import CARTE from "@/data/zone-carte.json";

export type VilleCarte = {
  slug: string;
  nom: string;
  /** où elle est sur la carte, en pourcentages */ place: number[];
  /** de quel côté du point s'écrit son nom : d, g, h, b, ou x si on ne la montre pas */ grand: string;
  /** idem sur téléphone, où l'on montre moins de villes */ petit: string;
};
const PLACE = CARTE.villes as Record<string, number[]>,
  GRAND = CARTE.g as Record<string, string>,
  PETIT = CARTE.m as Record<string, string>;
export const CARTE_VILLES: VilleCarte[] = VILLES.filter((v) => GRAND[v.slug] || PETIT[v.slug]).map((v) => ({
  slug: v.slug,
  nom: v.nom,
  place: PLACE[v.slug],
  grand: GRAND[v.slug] || "x",
  petit: PETIT[v.slug] || "x",
}));
