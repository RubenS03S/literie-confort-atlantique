// Démonstration : prix d'EXEMPLE là où William n'a pas encore donné les siens. Jamais dans le vrai site.
import * as R from "../data/catalogue";
export * from "../data/catalogue";
const EX: Record<string, Record<string, number>> = {
  "matelas-mousse-21-cm": { "140 × 190": 229, "160 × 200": 279 },
  "matelas-premium-special-dos": { "140 × 190": 690, "160 × 200": 790 },
  sommier: { "90 × 190": 179, "140 × 190": 229, "160 × 200": 279 },
  "surmatelas-royal-palace": { "160 × 200": 990 },
  "oreiller-confort": { "60 × 60": 29 },
};
export const PRODUITS = R.PRODUITS.map((p) => ({
  ...p,
  tailles: p.tailles.map((t) => (t.prix === null && EX[p.slug]?.[t.dimensions] ? { ...t, prix: EX[p.slug][t.dimensions], exemple: true } : t)),
}));
