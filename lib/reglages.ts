// Ce que la boutique règle elle-même dans /gestion, onglet « Ma boutique » : les prix, les articles épuisés, le message du haut et les horaires.
// Gardé dans Cloudflare (KV, clé « reglages »), puis recopié dans data/reglages.json par outils/reglages.mjs à chaque fabrication du site.
// Ces réglages passent AVANT les prix écrits dans data/catalogue.ts. Le fichier du dépôt reste vide : on ne le remplit pas à la main.
import brut from "../data/reglages.json";

export type Horaires = { du: number; au: number; de: number; a: number }; // jours : 0 = lundi ; heures : 7 = 7 h, 7.5 = 7 h 30
export type Reglages = {
  /** l'instant du dernier changement : sert à savoir si le site en ligne est à jour */ v?: string;
  prix?: Record<string, Record<string, number | null>>;
  epuise?: Record<string, boolean>;
  message?: string;
  horaires?: Horaires;
};
export const REGLAGES = brut as Reglages;
export const JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
const SCHEMA = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
export const MESSAGE_MAX = 60;
export const PRIX_MAX = 9999;

export const heure = (n: number) => `${Math.floor(n)} h${n % 1 ? " 30" : ""}`;
export const direHoraires = (h: Horaires) =>
  `${h.du === h.au ? `Le ${JOURS[h.du]}` : `Du ${JOURS[h.du]} au ${JOURS[h.au]}`}, de ${heure(h.de)} à ${heure(h.a)}`;
export const schemaHoraires = (h: Horaires) => {
  const hm = (n: number) => `${String(Math.floor(n)).padStart(2, "0")}:${n % 1 ? "30" : "00"}`;
  return [`${SCHEMA[h.du]}${h.du === h.au ? "" : "-" + SCHEMA[h.au]} ${hm(h.de)}-${hm(h.a)}`];
};
