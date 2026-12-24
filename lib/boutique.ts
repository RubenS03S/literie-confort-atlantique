// Règles communes de la boutique : tailles, prix, envoi des formulaires.
import { PRODUITS, type Produit, type Taille } from "@/data/catalogue";

export const trouver = (slug: string) => PRODUITS.find((p) => p.slug === slug);
export const taille = (p: Produit, dim: string): Taille | undefined => p.tailles.find((t) => t.dimensions === dim);
/** Des oreillers sans literie : ils voyagent avec une livraison, on en parle d'abord au téléphone (c'est écrit sur le rayon). */
export const oreillersSeuls = (l: { slug: string }[]) => l.length > 0 && l.every((x) => trouver(x.slug)?.rayon === "oreillers-couettes");
export const enCm = (dim: string) => (/^\d/.test(dim) ? `${dim} cm` : dim);
export const TAILLES_LIT = [
  { dim: "90 × 190", l: 90, L: 190, places: 1, nom: "1 personne" },
  { dim: "140 × 190", l: 140, L: 190, places: 2, nom: "2 personnes" },
  { dim: "160 × 200", l: 160, L: 200, places: 2, nom: "2 personnes, au large" },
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
