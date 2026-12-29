// Les réglages de la boutique, côté serveur : les lire, les vérifier, les garder, et prévenir la boutique par e-mail à chaque changement.
import { euros, tarifs } from "../data/catalogue";
import { ARTICLES } from "../data/vitrine";
import type { Magasin } from "./commandes";
import { boite, cadre, type Env, envoyer, esc, ligne, lignes, p, petit } from "./courriel";
import { direHoraires, type Horaires, MESSAGE_MAX, PRIX_MAX, type Reglages } from "./reglages";

/** Lève une erreur si Cloudflare ne répond pas : on ne doit jamais croire « rien de réglé » à tort. */
export const lus = async (k: Magasin) => ((await k.get("reglages", "json")) as Reglages | null) || {};

const objet = (x: unknown): x is Record<string, unknown> => !!x && typeof x === "object" && !Array.isArray(x),
  entier = (x: unknown, a: number, b: number): x is number => Number.isInteger(x) && (x as number) >= a && (x as number) <= b,
  demi = (x: unknown): x is number => typeof x === "number" && x >= 0 && x <= 24 && Number.isInteger(x * 2);

/** Pose un changement sur les réglages d'avant. Rien de bizarre ne passe : article et taille connus, prix en euros entiers. null : refusé. */
export function fusionner(avant: Reglages, d: Record<string, unknown>): Reglages | null {
  const T = tarifs(),
    r: Reglages = { ...avant, v: new Date().toISOString() };
  if (d.prix !== undefined) {
    if (!objet(d.prix)) return null;
    r.prix = { ...avant.prix };
    for (const [slug, l] of Object.entries(d.prix)) {
      const a = T.find((x) => x.slug === slug);
      if (!a || !objet(l)) return null;
      const neufs: Record<string, number | null> = { ...avant.prix?.[slug] };
      for (const [dim, n] of Object.entries(l)) {
        if (!a.tailles.some((t) => t.dimensions === dim) || !(n === null || entier(n, 1, PRIX_MAX))) return null;
        neufs[dim] = n;
      }
      r.prix[slug] = neufs;
    }
  }
  if (d.epuise !== undefined) {
    if (!objet(d.epuise)) return null;
    r.epuise = { ...avant.epuise };
    for (const [slug, oui] of Object.entries(d.epuise)) {
      if (!T.some((x) => x.slug === slug) || typeof oui !== "boolean") return null;
      r.epuise[slug] = oui;
    }
  }
  if (d.message !== undefined) {
    if (typeof d.message !== "string") return null;
    r.message = d.message
      .replace(/\s*[—–]\s*/g, ", ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, MESSAGE_MAX);
  }
  if (d.horaires !== undefined) {
    const h = d.horaires;
    if (!objet(h) || !entier(h.du, 0, 6) || !entier(h.au, 0, 6) || h.au < h.du || !demi(h.de) || !demi(h.a) || h.a <= h.de) return null;
    r.horaires = { du: h.du, au: h.au, de: h.de, a: h.a } as Horaires;
  }
  return r;
}

const dit = (n: number | null | undefined) => (n == null ? "sur demande" : euros(n));
/** Ce qui a changé, en clair, article par article. */
export function differences(avant: Reglages, apres: Reglages) {
  const l: [string, string][] = [];
  for (const a of tarifs()) {
    const nom = ARTICLES.find((x) => x.slug === a.slug)?.nom || a.nom,
      prix = a.tailles.flatMap((t) => {
        const d = t.dimensions,
          lu = (r: Reglages) => (r.prix?.[a.slug] && d in r.prix[a.slug] ? r.prix[a.slug][d] : t.prix),
          [x, y] = [lu(avant), lu(apres)];
        return x === y ? [] : [`${d} : ${dit(x)} → ${dit(y)}`];
      }),
      [x, y] = [!!avant.epuise?.[a.slug], !!apres.epuise?.[a.slug]];
    if (x !== y) prix.unshift(y ? "Épuisé : on ne peut plus l'acheter" : "De nouveau en vente");
    if (prix.length) l.push([nom, prix.join("\n")]);
  }
  if ((avant.message || "") !== (apres.message || "")) l.push(["Le message en haut du site", apres.message || "Enlevé"]);
  if (apres.horaires && JSON.stringify(avant.horaires) !== JSON.stringify(apres.horaires)) l.push(["Vos horaires", direHoraires(apres.horaires)]);
  return l;
}

/** Demande à GitHub de refaire le site tout de suite. Sans clé, ou si GitHub ne répond pas, le passage régulier (reglages.yml) s'en charge plus tard. */
const relancer = (env: Env, attendu: string) =>
  env.GITHUB_DEPART
    ? fetch(env.GITHUB_URL || "https://api.github.com/repos/RubenS03S/literie-confort-atlantique/actions/workflows/site.yml/dispatches", {
        method: "POST",
        headers: { Authorization: "Bearer " + env.GITHUB_DEPART, Accept: "application/vnd.github+json", "User-Agent": "literie-confort-atlantique" },
        body: JSON.stringify({ ref: "main", inputs: { attendu } }),
      })
        .then((r) => r.ok)
        .catch(() => false)
    : Promise.resolve(false);

/** Garde le changement et prévient la boutique. Si ce n'est pas elle, elle le sait tout de suite. */
export async function changer(k: Magasin, d: Record<string, unknown>, env: Env, site: string) {
  const avant = await lus(k),
    apres = fusionner(avant, d);
  if (!apres) return null;
  const l = differences(avant, apres);
  if (!l.length) return { r: avant, vite: false };
  await k.put("reglages", JSON.stringify(apres));
  const vite = await relancer(env, apres.v!);
  await envoyer(env, {
    from: env.CONTACT_FROM,
    to: [env.CONTACT_TO],
    subject:
      "Votre site a changé : " +
      l
        .map((x) => x[0])
        .join(", ")
        .slice(0, 90),
    html: cadre({
      titre: "Votre site a changé",
      apercu: l.map((x) => x[0]).join(", "),
      site,
      bandeau: "m-boutique",
      corps:
        p("C'est enregistré. Votre site se met à jour tout seul.") +
        boite("Ce qui change", lignes(...l.map(([a, b]) => ligne(esc(a), esc(b))))) +
        petit("Ce n'est pas vous ? Ouvrez votre page, onglet Boutique, puis « Votre accès », et coupez les autres accès."),
    }),
  }).catch(() => null);
  return { r: apres, vite };
}
