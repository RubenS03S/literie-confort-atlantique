// Règles communes de la boutique : photos détourées, tailles, prix, envoi des formulaires.
import { PRODUITS, type Produit, type Taille } from "@/data/catalogue";

// Photos sans fond (dossier public/photos/detoure). Les originaux avaient un fond noir.
const DETOURE: Record<string, [string, number, number]> = {
  "matelas-mousse-21-cm": ["/photos/detoure/matelas-mousse-21-cm.webp", 1500, 668],
  "matelas-latex-mal-de-dos": ["/photos/detoure/matelas-latex-mal-de-dos.webp", 1499, 573],
  "fauteuil-relax-paris": ["/photos/detoure/fauteuil-paris.webp", 1039, 1211],
  "fauteuil-relax-bordeaux": ["/photos/detoure/fauteuil-bordeaux.webp", 999, 1155],
};
// ⚠️ Images de synthèse, en attendant les vraies photos de William : le studio bleu nuit (public/lit-net).
const LIT = process.env.NEXT_PUBLIC_DEMO === "1" ? "lit-net/" : "/lit-net/";
const GROS: Record<string, string> = { "matelas-mousse-21-cm": "mou", "matelas-latex-mal-de-dos": "lat", sommier: "som", "surmatelas-royal-palace": "sur", "oreiller-confort": "ore" };
/** Le tissu de près, pour la fiche produit. */
export const grosPlan = (slug: string) => (GROS[slug] ? `${LIT}pres-${GROS[slug]}.webp` : null);
/** Photo sans fond d'un produit, s'il y en a une. */
export const decoupe = (slug: string) => DETOURE[slug];
/** jeu : la même image en petit et en grand, le navigateur prend la bonne. */
export type Visuel = { src: string; w: number; h: number; detoure: boolean; jeu?: string } | null;
export const visuel = (p: Produit): Visuel => {
  const d = DETOURE[p.slug];
  if (d && !p.slug.startsWith("fauteuil")) return { src: d[0], w: d[1], h: d[2], detoure: true };
  const g = !p.slug.startsWith("matelas") && grosPlan(p.slug); if (g) return { src: g, w: 1250, h: 1150, detoure: false, jeu: `${g.replace("lit-net/", "lit-net/m/")} 1080w, ${g} 1250w` };
  return p.photo ? { src: p.photo, w: 1600, h: 1067, detoure: false } : null;
};

export const trouver = (slug: string) => PRODUITS.find((p) => p.slug === slug);
export const taille = (p: Produit, dim: string): Taille | undefined => p.tailles.find((t) => t.dimensions === dim);
/** Des oreillers sans literie : ils voyagent avec une livraison, on en parle d'abord au téléphone (c'est écrit sur le rayon). */
export const oreillersSeuls = (l: { slug: string }[]) => l.length > 0 && l.every((x) => trouver(x.slug)?.rayon === "oreillers-couettes");
export const enCm = (dim: string) => (/^\d/.test(dim) ? `${dim} cm` : dim);
export const TAILLES_LIT = [
  { dim: "90 × 190", l: 90, L: 190, places: 1, nom: "1 personne" },
  { dim: "140 × 190", l: 140, L: 190, places: 2, nom: "2 personnes" },
  { dim: "160 × 200", l: 160, L: 200, places: 2, nom: "Queen size" },
];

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
  const f = document.createElement("form"); f.method = "post"; f.action = p.url;
  for (const [n, v] of p.champs) { const i = document.createElement("input"); i.type = "hidden"; i.name = n; i.value = v; f.append(i); }
  document.body.append(f); f.submit();
}
