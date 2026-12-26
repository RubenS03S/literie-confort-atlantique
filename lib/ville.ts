import POINTS from "@/data/zone-points.json";
import { VILLES, type Ville } from "@/data/villes";

// « à Rezé », « aux Herbiers », « au Loroux-Bottereau » : la bonne préposition devant le nom d'une ville.
export const aVille = (nom: string) => (nom.startsWith("Les ") ? "aux " + nom.slice(4) : nom.startsWith("Le ") ? "au " + nom.slice(3) : "à " + nom);

/** les six villes les plus proches qui ont leur page, d'après leur place sur la carte de livraison */
const P = POINTS as Record<string, number[]>;
const loin = (a: Ville, b: Ville) => Math.hypot(P[a.cp][0] - P[b.cp][0], P[a.cp][1] - P[b.cp][1]);
export const proches = (v: Ville) =>
  VILLES.filter((x) => x.slug !== v.slug)
    .sort((a, b) => loin(v, a) - loin(v, b))
    .slice(0, 6);
