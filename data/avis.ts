// Vrais avis Google seulement, recopiés mot pour mot.
export type Avis = { prenom: string; ville: string; note: 1 | 2 | 3 | 4 | 5; texte: string; produit: string; date: string };
export const LIEN_AVIS = ""; // lien de la fiche Google
export const AVIS: Avis[] = [];
