// La page de la boutique, pour de faux : des clients inventés, rien ne part. Sert à l'essai (/gestion/essai) et à la maquette.
import { prochaines, type Commande, type LigneBon } from "./bon";
import { fusionner } from "./reglages-serveur";
import { REGLAGES, type Reglages } from "./reglages";
import { resume, type Resume } from "./commandes";

export type Rep = {
  commandes?: Resume[];
  commande?: Commande;
  ok?: boolean;
  envoye?: boolean;
  erreur?: string;
  reglages?: Reglages;
  /** le réglage déjà sur le site */ enLigne?: string;
  /** le site est déjà en train de se refaire */ vite?: boolean;
};
const il = (h: number) => new Date(Date.now() - h * 36e5).toISOString(),
  num = (h: number, n: number) => `LCA-${il(h).slice(2, 10).replace(/-/g, "")}-${n}`,
  P: Record<string, LigneBon> = {
    mousse: { slug: "matelas-mousse-19-cm", nom: "Matelas mousse 19 cm", dim: "90 × 190", qte: 2, prix: 89 },
    royal: { slug: "surmatelas-royal-palace", nom: "Surmatelas Royal Palace", dim: "140 × 190", qte: 1, prix: 499 },
    paris: { slug: "fauteuil-relax-paris", nom: "Fauteuil relax releveur Paris", dim: "Gris", qte: 1, prix: 1590 },
    bordeaux: { slug: "fauteuil-relax-bordeaux", nom: "Fauteuil relax releveur Bordeaux", dim: "Beige", qte: 1, prix: 1990 },
  };
const f = (x: Partial<Commande> & Pick<Commande, "n" | "le" | "etat" | "nom" | "adresse" | "cp" | "ville" | "lignes">): Commande => ({
  telephone: "06 00 00 00 00",
  email: "client@exemple.fr",
  jours: [],
  moments: [],
  reprise: true,
  total: x.lignes.reduce((s, l) => s + l.prix * l.qte, 0),
  ...x,
});
const depart = (): Commande[] => {
  const mardi = prochaines({ jours: ["mardi"] }, 1)[0];
  return [
    f({
      n: num(2, 7314),
      le: il(2),
      etat: "payee",
      paye: il(1.9),
      nom: "Solange Briand",
      adresse: "8 rue des Pêcheurs",
      cp: "44510",
      ville: "Le Pouliguen",
      etage: "1er étage",
      ascenseur: "non",
      jours: ["lundi", "mercredi"],
      moments: ["matin"],
      lignes: [P.royal],
      detail: "Escalier tournant, pas très large",
    }),
    f({
      n: num(20, 2086),
      le: il(20),
      etat: "recue",
      nom: "Hervé Cosson",
      adresse: "31 route de Clisson",
      cp: "44120",
      ville: "Vertou",
      etage: "Rez-de-chaussée",
      lignes: [P.paris],
      reprise: false,
    }),
    f({
      n: num(52, 5590),
      le: il(52),
      etat: "jour",
      paye: il(51.8),
      nom: "Yasmina Aubert",
      adresse: "4 allée des Tilleuls",
      cp: "49300",
      ville: "Cholet",
      etage: "3e étage",
      ascenseur: "oui",
      lignes: [P.mousse],
      livraison: { jour: mardi, creneau: "entre 9\u00a0h et 12\u00a0h" },
    }),
    f({
      n: num(70, 1437),
      le: il(70),
      etat: "jour",
      nom: "Gérard Pasquier",
      adresse: "17 rue de la Forge",
      cp: "85600",
      ville: "Montaigu-Vendée",
      lignes: [P.bordeaux],
      livraison: { jour: mardi, creneau: "entre 15\u00a0h et 18\u00a0h" },
    }),
    f({
      n: num(190, 8802),
      le: il(190),
      etat: "livree",
      paye: il(189),
      livree: il(60),
      nom: "Camille Robin",
      adresse: "2 quai Ceineray",
      cp: "44000",
      ville: "Nantes",
      lignes: [P.mousse],
      livraison: { jour: il(60).slice(0, 10), creneau: "entre 15\u00a0h et 18\u00a0h" },
    }),
  ];
};
let R: Reglages = REGLAGES;
let L: Commande[] | null = null;
/** Répond comme functions/api/gestion.ts. `en_plus` : une commande passée pour de vrai dans la maquette. */
export function pourDeFaux(corps?: Record<string, unknown>, q = "", enPlus?: Commande | null): Rep {
  if (q === "?reglages") return { reglages: R, enLigne: R.v };
  if (corps?.action === "couper") return { ok: true };
  if (corps?.action === "reglages") {
    const x = fusionner(R, corps);
    if (!x) return { erreur: "prix" };
    R = x;
    return { reglages: R, enLigne: REGLAGES.v || "", vite: true };
  }
  L ??= depart();
  if (enPlus && enPlus.etat !== "attente" && !L.some((x) => x.n === enPlus.n)) L.unshift(structuredClone(enPlus));
  if (!corps && !q) return { commandes: L.map(resume).sort((a, b) => b.le.localeCompare(a.le)) };
  const n = corps ? String(corps.n) : decodeURIComponent(q.split("=")[1] || ""),
    i = L.findIndex((x) => x.n === n);
  if (i < 0) return { erreur: "inconnue" };
  if (!corps) return { commande: L[i] };
  const c = L[i],
    a = corps.action;
  L[i] =
    a === "jour"
      ? { ...c, etat: "jour", livraison: { jour: String(corps.jour), creneau: String(corps.creneau) } }
      : a === "payee"
        ? { ...c, etat: c.livraison ? "jour" : "payee", paye: c.paye || new Date().toISOString() }
        : a === "livree"
          ? { ...c, etat: "livree", livree: new Date().toISOString() }
          : a === "annulee"
            ? { ...c, etat: "annulee" }
            : { ...c, etat: c.livraison ? "jour" : c.paye ? "payee" : "recue", livree: undefined };
  return { commande: L[i], envoye: a !== "livree" && a !== "rouvrir" };
}
