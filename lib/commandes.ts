// Les commandes gardées sur le serveur (Cloudflare KV, gratuit jusqu'à 1 000 écritures par jour). Une commande = une entrée « c:LCA-261223-4821 ».
// Sans KV branché, le site marche quand même : les commandes arrivent par e-mail, seuls le suivi et la page de gestion sont fermés.
import { disponible, type Commande, type Etat } from "./bon";

export interface Magasin {
  get(cle: string, type?: "json"): Promise<unknown>;
  put(cle: string, valeur: string, o?: { expirationTtl?: number; metadata?: unknown }): Promise<void>;
  delete(cle: string): Promise<void>;
  list(o: {
    prefix: string;
    limit?: number;
    cursor?: string;
  }): Promise<{ keys: { name: string; metadata?: unknown }[]; list_complete: boolean; cursor?: string }>;
}
/** Ce qu'on voit dans la liste sans ouvrir la commande. */
export type Resume = {
  n: string;
  le: string;
  etat: Etat;
  nom: string;
  ville: string;
  total: number;
  /** la date fixée */ jour?: string;
  creneau?: string;
  tel: string;
  /** les jours où le client est chez lui (vide : tous) */ jours?: string[];
  dispo?: string;
  /** la photo du premier article */ slug?: string;
  paye?: boolean;
  /** pour le trajet du jour */ lieu?: string;
};
const DEUX_ANS = 63072000;
export const numero = (s: string) => {
  const m = String(s || "")
    .replace(/\D/g, "")
    .match(/^(\d{6})(\d{4})$/);
  return m ? `LCA-${m[1]}-${m[2]}` : "";
};
export const resume = (c: Commande): Resume => ({
  n: c.n,
  le: c.le,
  etat: c.etat,
  // 1 024 octets au plus, tout compris (limite de Cloudflare) : les textes longs sont coupés
  nom: c.nom.slice(0, 60),
  ville: c.ville.slice(0, 50),
  total: c.total,
  tel: c.telephone.slice(0, 20),
  slug: c.lignes[0]?.slug,
  paye: !!c.paye,
  lieu: `${c.adresse}, ${c.cp} ${c.ville}`.slice(0, 120),
  ...(c.livraison ? { jour: c.livraison.jour, creneau: c.livraison.creneau } : { jours: c.jours, dispo: disponible(c) }),
});
export const ranger = (k: Magasin | undefined, c: Commande) =>
  k?.put("c:" + c.n, JSON.stringify(c), { expirationTtl: DEUX_ANS, metadata: resume(c) }).catch(() => {}) ?? Promise.resolve();
export const lire = async (k: Magasin | undefined, n: string) => (k && n ? ((await k.get("c:" + n, "json").catch(() => null)) as Commande | null) : null);
export async function toutes(k: Magasin): Promise<Resume[]> {
  const r: Resume[] = [];
  let cursor: string | undefined;
  do {
    const p = await k.list({ prefix: "c:", limit: 1000, cursor });
    for (const x of p.keys) if (x.metadata) r.push(x.metadata as Resume);
    cursor = p.list_complete ? undefined : p.cursor;
  } while (cursor && r.length < 5000);
  return r.sort((a, b) => b.le.localeCompare(a.le));
}

// Signatures : le lien de suivi envoyé par e-mail et la connexion de la page de gestion.
const u8 = (s: string) => new TextEncoder().encode(s),
  hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
export async function signer(secret: string, texte: string) {
  const c = await crypto.subtle.importKey("raw", u8("lca:" + secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", c, u8(texte))).slice(0, 32);
}
/** Comparaison qui prend toujours le même temps. */
export const pareil = (a: string, b: string) => {
  let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
};
/** Au plus 8 essais ratés par quart d'heure et par adresse. */
export async function trop(k: Magasin, ip: string) {
  return Number(await k.get("e:" + ip).catch(() => 0)) >= 8;
}
export async function rate(k: Magasin, ip: string) {
  await k.put("e:" + ip, String(Number(await k.get("e:" + ip).catch(() => 0)) + 1), { expirationTtl: 900 }).catch(() => {});
}
/** Au plus `max` fois pour cette clé avant que le compteur s'efface (après `s` secondes). Dit si c'est permis, et compte. */
export async function permis(k: Magasin, cle: string, max: number, s: number) {
  const n = Number(await k.get(cle).catch(() => 0)) || 0;
  if (n >= max) return false;
  await k.put(cle, String(n + 1), { expirationTtl: s }).catch(() => {});
  return true;
}
