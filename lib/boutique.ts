// Règles communes de la boutique : tailles, prix, envoi des formulaires.
import { A_VENDRE, vedette, type Produit, type Taille } from "@/data/catalogue";

export const trouver = (slug: string) => A_VENDRE.find((p) => p.slug === slug);
/** Le même article, avec ses prix du moment : une page fabriquée d'avance peut en donner un d'hier (components/Direct.tsx). */
export const ajour = (p: Produit) => trouver(p.slug) || p;
export const taille = (p: Produit, dim: string): Taille | undefined => p.tailles.find((t) => t.dimensions === dim);
/** Des oreillers sans literie : ils voyagent avec une livraison, on en parle d'abord au téléphone (c'est écrit sur le rayon). */
export const oreillersSeuls = (l: { slug: string }[]) => l.length > 0 && l.every((x) => trouver(x.slug)?.rayon === "oreillers-couettes");
export const enCm = (dim: string) => (/^\d/.test(dim) ? `${dim} cm` : dim);
export const TAILLES_LIT = [
  { dim: "90 × 190", l: 90, L: 190, places: 1, nom: "1 personne" },
  { dim: "140 × 190", l: 140, L: 190, places: 2, nom: "2 personnes" },
  { dim: "160 × 200", l: 160, L: 200, places: 2, nom: "2 personnes, au large" },
];

/** Les tailles montrées en boutons : toutes, ou, au-delà de huit, celles qui ont un prix et les plus demandées (les autres vont dans une liste). */
export const enBoutons = (p: Produit) =>
  p.tailles.length > 8 ? p.tailles.filter((t) => t.prix !== null || TAILLES_LIT.some((x) => x.dim === t.dimensions)) : p.tailles;

/** « 90, 140 ou 160 de large » pour un lit, « Beige ou gris » pour un fauteuil, « 60 × 60 cm » quand il n'y a pas le choix */
export function taillesDites(p: Produit) {
  const T = p.tailles.map((t) => t.dimensions);
  if (T.length === 1) return enCm(T[0]);
  const lit = /^\d/.test(T[0]);
  const m = lit ? [...new Set(T.map((x) => x.split(" ")[0]))] : T.map((x, i) => (i ? x.toLowerCase() : x));
  if (m.length > 4) return `${T.length} tailles, de ${m[0]} à ${m[m.length - 1]} de large`;
  return m.slice(0, -1).join(", ") + " ou " + m[m.length - 1] + (lit ? " de large" : "");
}

export type Paiement = { url: string; champs: [string, string][] };
/** Envoie un formulaire à /api/commande sans quitter la page. true = bien parti, false = erreur, ou la page de paiement à ouvrir. */
export async function envoyer(donnees: FormData): Promise<boolean | Paiement> {
  if (process.env.NEXT_PUBLIC_DEMO === "1") {
    await new Promise((r) => setTimeout(r, 700));
    return true;
  }
  try {
    const r = await fetch("/api/commande", { method: "POST", body: donnees, headers: { Accept: "application/json" } });
    if ((r.headers.get("content-type") || "").includes("json")) return (await r.json()).paiement;
    return r.ok && new URL(r.url).pathname === "/merci";
  } catch {
    return false;
  }
}
/** Ouvre la page sécurisée myPOS. */
export function payer(p: Paiement) {
  const f = document.createElement("form");
  f.method = "post";
  f.action = p.url;
  for (const [n, v] of p.champs) {
    const i = document.createElement("input");
    i.type = "hidden";
    i.name = n;
    i.value = v;
    f.append(i);
  }
  document.body.append(f);
  f.submit();
}

/** Le prix, la taille et le lien d'un produit. `voulue` : la taille dont parle la page, ou celle que le client a déjà donnée. */
export function offre(p: Produit, voulue?: string) {
  const lit = p.tailles.some((t) => TAILLES_LIT.some((x) => x.dim === t.dimensions)); // un produit qui se vend par taille de lit
  const choisie = p.tailles.length === 1 ? p.tailles[0] : lit ? p.tailles.find((t) => t.dimensions === voulue) : undefined;
  const absente = lit && !!voulue && !choisie;
  const connus = p.tailles.filter((t) => t.prix !== null);
  const phare = vedette(p);
  const montre = choisie || phare; // ce que dit le prix affiché
  return {
    lit,
    choisie,
    absente,
    montre,
    connu: connus.length > 0,
    varie: !choisie && !lit && connus.some((t) => t.prix !== phare!.prix), // « dès » : inutile pour un lit, la taille du prix est écrite à côté
    pour: lit && montre?.prix != null ? enCm(montre.dimensions) : "", // la taille de ce prix, écrite à côté (demande de William, 27/12/2026)
    adresse: `/produit/${p.slug}${choisie && p.tailles.length > 1 ? `?taille=${encodeURIComponent(choisie.dimensions)}` : ""}`,
    detail: absente
      ? `en ${p.tailles.map((t) => t.dimensions.split(" ")[0]).join(" et ")} de large`
      : choisie
        ? `en ${enCm(choisie.dimensions)}`
        : p.tailles.length > 1
          ? `${p.tailles.length} ${lit ? "tailles" : "couleurs"}`
          : "",
  };
}
export type Offre = ReturnType<typeof offre>;

/** Le sommier proposé avec un matelas : l'offre pour le matelas mousse, le Luxe pour les plus beaux, le Confort pour les autres. */
export const sommierPour = (matelas: string) =>
  matelas === "matelas-mousse-19-cm"
    ? "ensemble-mousse-sommier"
    : ["matelas-grand-luxe-30-cm", "matelas-terre-d-origine"].includes(matelas)
      ? "sommier-luxe"
      : "sommier";
