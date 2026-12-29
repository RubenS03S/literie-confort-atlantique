// Côté navigateur : la commande en cours, l'envoi, le suivi, et le bon de commande à télécharger.
import { enregistrer } from "@/lib/enregistrer";
import { taille, trouver } from "./boutique";
import { bonPdf, nomFichier, numeroNeuf, type Commande, type LigneBon } from "./bon";
import { assembler } from "./pdf";
import type { Ligne } from "@/components/boutique/Panier";

export const DEMO = process.env.NEXT_PUBLIC_DEMO === "1";
export type Paiement = { url: string; champs: [string, string][] };
export type Coord = {
  nom: string;
  telephone: string;
  email: string;
  adresse: string;
  cp: string;
  ville: string;
  etage: string;
  ascenseur: string;
  reprise: string;
  detail: string;
  jours: string[];
  moments: string[];
};
export const VIDE: Coord = {
  nom: "",
  telephone: "",
  email: "",
  adresse: "",
  cp: "",
  ville: "",
  etage: "",
  ascenseur: "",
  reprise: "oui",
  detail: "",
  jours: [],
  moments: [],
};

// Gardé dans l'onglet seulement (sessionStorage) : rien ne reste sur l'ordinateur une fois l'onglet fermé.
const lis = <T>(k: string): T | null => {
  try {
    return JSON.parse(sessionStorage.getItem(k) || "null");
  } catch {
    return null;
  }
};
const ecris = (k: string, v: unknown) => {
  try {
    v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* navigation privée : tant pis */
  }
};
export const coordGardees = () => lis<Coord>("lca-coord"),
  garderCoord = (c: Coord | null) => ecris("lca-coord", c);
export const derniere = () => lis<Commande>("lca-commande"),
  garder = (c: Commande | null) => ecris("lca-commande", c);

export const lignesBon = (l: Ligne[]): LigneBon[] =>
  l.flatMap((x) => {
    const p = trouver(x.slug),
      t = p && taille(p, x.dim);
    return p && t && t.prix !== null
      ? [{ slug: p.slug, nom: p.nom, dim: t.dimensions, qte: x.qte, prix: t.prix, ...(t.eco ? { eco: t.eco } : {}), ...(t.exemple ? { exemple: true } : {}) }]
      : [];
  });
/** La commande telle que le client la voit, avant que le serveur lui donne son numéro. */
export const ebauche = (c: Coord, l: Ligne[]): Commande => {
  const lignes = lignesBon(l);
  return {
    n: numeroNeuf(),
    le: new Date().toISOString(),
    etat: "recue",
    nom: c.nom.trim(),
    telephone: c.telephone.trim(),
    email: c.email.trim(),
    adresse: c.adresse.trim(),
    cp: c.cp,
    ville: c.ville.trim(),
    etage: c.etage || undefined,
    ascenseur: c.ascenseur || undefined,
    jours: c.jours,
    moments: c.moments,
    reprise: c.reprise !== "non",
    detail: c.detail.trim() || undefined,
    lignes,
    total: lignes.reduce((s, x) => s + x.prix * x.qte, 0),
  };
};

export type Retour =
  { commande: Commande; paiement?: Paiement; /** l'e-mail au client est parti */ confirme?: boolean } | { erreur: "reseau" | "zone" | "champs" | "prix" };
export async function commander(f: FormData, c: Coord, l: Ligne[], enLigne: boolean): Promise<Retour> {
  if (DEMO) {
    await new Promise((r) => setTimeout(r, 650));
    const x = ebauche(c, l);
    return enLigne ? { commande: { ...x, etat: "attente" }, paiement: { url: "/paiement-exemple", champs: [] } } : { commande: x };
  }
  try {
    const r = await fetch("/api/commande", { method: "POST", body: f, headers: { Accept: "application/json" } }),
      j = await r.json();
    return r.ok && j.commande ? j : { erreur: j.erreur || "reseau" };
  } catch {
    return { erreur: "reseau" };
  }
}
/** Retrouve une commande : son numéro et l'e-mail, ou le code secret du lien reçu par e-mail. */
export async function retrouver(n: string, email: string, code = ""): Promise<Commande | "inconnue" | "reseau"> {
  if (DEMO) {
    await new Promise((r) => setTimeout(r, 500));
    const c = derniere();
    return c && c.n.replace(/\D/g, "") === n.replace(/\D/g, "") ? c : "inconnue";
  }
  try {
    const r = await fetch("/api/suivi", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ n, email, code }) });
    if (r.status === 404 || r.status === 400) return "inconnue";
    return r.ok ? (await r.json()).commande : "reseau";
  } catch {
    return "reseau";
  }
}

let debut: Promise<Uint8Array> | null = null;
/** Le début du PDF (polices, logo, cachet) se charge en avance, pour que le bouton réponde tout de suite. */
export const preparerBon = () =>
  (debut ??= fetch(DEMO ? "bon/bon.txt" : "/bon/bon.bin")
    .then(async (r) => {
      if (!r.ok) throw new Error(String(r.status));
      return DEMO ? Uint8Array.from(atob((await r.text()).trim()), (c) => c.charCodeAt(0)) : new Uint8Array(await r.arrayBuffer());
    })
    .catch((e) => {
      debut = null;
      throw e;
    }));
/** Le bon en PDF, fabriqué dans le navigateur. */
export async function telechargerBon(c: Commande) {
  const u = assembler(await preparerBon(), bonPdf(c));
  await enregistrer(new File([u.buffer as ArrayBuffer], nomFichier(c), { type: "application/pdf" }));
}

export type Adresse = { rue: string; cp: string; ville: string };
/** Propositions d'adresses : le service public de l'IGN (Base Adresse Nationale), gratuit et sans compte. En panne, le client tape son adresse à la main. */
export async function chercherAdresse(q: string, stop: AbortSignal): Promise<Adresse[]> {
  if (DEMO) {
    const m = q.match(/^(\d+\s*(?:bis|ter)?)\s+(.{2,})/i);
    return m
      ? [
          ["Nantes", "44000"],
          ["Rezé", "44400"],
          ["Saint-Herblain", "44800"],
        ].map(([ville, cp]) => ({ rue: `${m[1].trim()} ${m[2].trim()}`, cp, ville }))
      : [];
  }
  const r = await fetch(`https://data.geopf.fr/geocodage/search?index=address&autocomplete=1&limit=4&lat=47.2184&lon=-1.5536&q=${encodeURIComponent(q)}`, {
    signal: stop,
  });
  if (!r.ok) return [];
  return ((await r.json()).features || [])
    .map((x: { properties: { name: string; postcode: string; city: string } }) => ({
      rue: x.properties.name,
      cp: x.properties.postcode,
      ville: x.properties.city,
    }))
    .filter((x: Adresse) => x.rue && x.cp);
}
