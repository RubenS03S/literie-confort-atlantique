// La zone de livraison, vérifiée sur le site et une seconde fois sur le serveur au moment de la commande.
import { CP_ZONE } from "../data/zone";

export type Reponse = { etat: "oui" | "limite" | "non" | "inconnu"; ville?: string; km?: number };
export function verifierCp(cp: string): Reponse {
  const z = CP_ZONE[cp];
  if (!z) return { etat: /^(44|49|85)/.test(cp) ? "inconnu" : "non" };
  return { etat: z[0] <= 97 ? "oui" : z[0] <= 105 ? "limite" : "non", ville: z[1], km: z[0] };
}
export const phraseZone = (r: Reponse) =>
  r.etat === "oui"
    ? r.km! < 3
      ? "Oui, on livre chez vous, à Nantes. C'est gratuit."
      : `Oui, on livre chez vous, c'est gratuit. Secteur ${r.ville}, à ${r.km} km de Nantes.`
    : r.etat === "limite"
      ? `Vous êtes juste à la limite des 100 km (secteur ${r.ville}). Laissez-nous votre numéro, on vous dit.`
      : r.etat === "inconnu"
        ? "On vérifie pour vous : laissez-nous votre numéro, on vous rappelle."
        : "Vous êtes à plus de 100 km de Nantes. Laissez-nous votre numéro, on regarde ce qu'on peut faire.";
