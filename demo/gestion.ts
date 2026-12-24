// Maquette seulement : des commandes inventées pour montrer la page de la maison, plus celle que le visiteur vient de passer.
import { prochaines, type Commande } from "../lib/bon";
import { resume } from "../lib/commandes";
import { derniere } from "../lib/commander";
const il = (h: number) => new Date(Date.now() - h * 36e5).toISOString(),
  dans = (j: number) => new Date(Date.now() + j * 864e5).toISOString().slice(0, 10),
  num = (h: number, n: number) => `LCA-${il(h).slice(2, 10).replace(/-/g, "")}-${n}`,
  H = "entre 9\u00a0h et 12\u00a0h",
  S = "entre 15\u00a0h et 18\u00a0h";
const P = {
  mou: { nom: "Matelas mousse 21 cm", dim: "140 × 190", qte: 1, prix: 229, exemple: true },
  lat: { nom: "Matelas latex spécial mal de dos", dim: "160 × 200", qte: 1, prix: 790, exemple: true },
  som: { nom: "Sommier", dim: "160 × 200", qte: 1, prix: 249, exemple: true },
  par: { nom: "Fauteuil relax releveur Paris", dim: "Gris", qte: 1, prix: 1590 },
  ore: { nom: "Oreiller confort", dim: "60 × 60", qte: 2, prix: 29, exemple: true },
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
const L: Commande[] = [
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
    lignes: [P.lat, P.som, P.ore],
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
    lignes: [P.par],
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
    lignes: [P.mou],
    livraison: { jour: prochaines({ jours: ["mardi"] }, 1)[0], creneau: H },
  }),
  f({
    n: num(70, 1437),
    le: il(70),
    etat: "jour",
    nom: "Gérard et Monique Pasquier",
    adresse: "17 rue de la Forge",
    cp: "85600",
    ville: "Montaigu-Vendée",
    lignes: [P.lat, P.ore],
    livraison: { jour: prochaines({ jours: ["mardi"] }, 1)[0], creneau: S },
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
    lignes: [P.mou, { ...P.som, dim: "140 × 190", prix: 229 }],
    livraison: { jour: dans(-3), creneau: S },
  }),
];
(window as unknown as { __gestion: unknown }).__gestion = (corps?: Record<string, unknown>, q = "") => {
  const d = derniere();
  if (d && d.etat !== "attente" && !L.some((x) => x.n === d.n)) L.unshift(structuredClone(d));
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
            : { ...c, etat: c.livraison ? "jour" : c.paye ? "payee" : "recue" };
  return { commande: L[i], envoye: a !== "livree" && a !== "rouvrir" };
};
