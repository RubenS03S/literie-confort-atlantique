// Fonction Cloudflare Pages : la page de gestion des commandes (/gestion). Fermée tant que COMMANDES (KV) n'est pas branché.
// Onglet « Ma boutique » : ses prix, ses articles épuisés, son message et ses horaires (lib/reglages-serveur.ts).
// Rien à retenir ni à taper : la boutique ouvre son lien (/gestion?cle=…), le met sur son écran d'accueil, et c'est tout. Changer GESTION_MDP (facultatif) change le lien.
import "../../lib/serveur";
import { type Commande } from "../../lib/bon";
import { lire, numero, pareil, permis, ranger, signer, toutes } from "../../lib/commandes";
import { changer, lus } from "../../lib/reglages-serveur";
import { appliquer } from "../../lib/direct";
import { bouton, cadre, type Env, envoyer, p, petit, siteDe } from "../../lib/courriel";
import { auClient, piece } from "../../lib/courriels-commande";

const dit = (o: unknown, status = 200, h: Record<string, string> = {}) => Response.json(o, { status, headers: { "Cache-Control": "no-store", ...h } }),
  MOIS = 7776000; // 90 jours, repoussés à chaque visite
/** Ce qui signe les liens et les connexions. Changer la clé d'e-mail (ou le mot de passe) ferme toutes les pages ouvertes.
 *  `tour` : change quand la boutique touche « Couper les autres accès ». */
const secret = (env: Env) => (env.GESTION_MDP || "") + env.RESEND_API_KEY + (env.tour || "");
const temoin = async (env: Env, fin: number, pour = "gestion") => `${fin}.${await signer(secret(env), `${pour}:${fin}`)}`;
/** Vrai si « fin.signature » vient bien de nous et n'est pas passé. */
const valable = async (env: Env, t: string, pour?: string) => {
  const m = t.match(/^(\d{13})\.[0-9a-f]{32}$/);
  return !!m && Number(m[1]) > Date.now() && pareil(t, await temoin(env, Number(m[1]), pour));
};
/** La clé du lien de la boutique : /gestion?cle=… Elle ne change pas, pour que l'appli de l'écran d'accueil s'ouvre toute seule. */
const cleDe = (env: Env) => signer(secret(env), "cle");
const cookie = (v: string, age: number) => ({ "Set-Cookie": `lca_g=${v}; Path=/api/gestion; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict` });
const entrer = async (env: Env) => cookie(await temoin(env, Date.now() + MOIS * 1000), MOIS);

const envoyerLien = async (env: Env, url: string) =>
  (
    await envoyer(env, {
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      subject: "Votre lien pour ouvrir votre boutique",
      html: cadre({
        titre: "Voici votre lien",
        apercu: "Il ouvre vos commandes et vos prix, sans mot de passe.",
        site: siteDe(url),
        bandeau: "m-liste",
        corps:
          p("Touchez ce bouton : vos commandes et vos prix s'ouvrent.") +
          bouton(`${siteDe(url)}/gestion?cle=${await cleDe(env)}`, "Ouvrir ma boutique") +
          petit("Gardez ce lien pour vous : la personne qui l'a peut voir vos commandes et changer vos prix."),
      }),
    }).catch(() => null)
  )?.ok;

export const onRequest = async ({ request, env: env0 }: { request: Request; env: Env }) => {
  const k = env0.COMMANDES;
  if (!k || !env0.RESEND_API_KEY) return dit({ erreur: "ferme" }, 503);
  // si Cloudflare ne répond pas, on ferme : un lien coupé ne doit jamais se rouvrir à cause d'une panne
  const tour = await k.get("acces").catch(() => false as const);
  if (tour === false) return dit({ erreur: "reseau" }, 503);
  const env = { ...env0, tour: String(tour || "") };
  const t = (request.headers.get("cookie") || "").match(/(?:^|;\s*)lca_g=([0-9a-f.]+)/)?.[1] || "",
    ouvert = await valable(env, t),
    non = () => dit({ erreur: "connexion" }, 401);
  if (request.method === "GET") {
    // la description de l'appli pour Android, avec le lien de la boutique comme page de départ
    const appli = new URL(request.url).searchParams.get("appli");
    if (appli !== null) {
      if (!pareil(appli, await cleDe(env))) return dit({ erreur: "lien" }, 401);
      const icone = (f: string, t: number, purpose = "any") => ({ src: `/appli/${f}.png`, sizes: `${t}x${t}`, type: "image/png", purpose });
      return dit({
        id: "/gestion",
        name: "Commandes Literie Confort Atlantique",
        short_name: "Commandes",
        start_url: "/gestion?cle=" + appli,
        scope: "/gestion",
        display: "standalone",
        lang: "fr",
        background_color: "#ffffff",
        theme_color: "#ffffff",
        icons: [icone("icone-192", 192), icone("icone-512", 512), icone("icone-plein", 512, "maskable")],
      });
    }
    if (!ouvert) return non();
    const n = new URL(request.url).searchParams.get("n");
    if (n) {
      const c = await lire(k, numero(n));
      return c ? dit({ commande: c }) : dit({ erreur: "inconnue" }, 404);
    }
    if (new URL(request.url).searchParams.has("reglages")) return dit({ reglages: await lus(k) });
    // chaque visite repousse la fermeture : la maison ne se reconnecte que si elle n'est pas venue depuis un mois
    return dit({ commandes: await toutes(k) }, 200, Number(t.slice(0, 13)) < Date.now() + (MOIS - 86400) * 1000 ? await entrer(env) : {});
  }
  // seulement du JSON envoyé par la page elle-même : une autre page ne peut pas agir à la place de la maison
  if (request.method !== "POST" || !(request.headers.get("content-type") || "").startsWith("application/json")) return dit({ erreur: "refuse" }, 405);
  const d = (await request.json().catch(() => ({}))) as Record<string, unknown>,
    ip = request.headers.get("cf-connecting-ip") || "?";
  // Sans mot de passe : le lien part toujours à la boîte de la boutique, jamais à une adresse donnée par la page.
  if (d.lien) {
    if (!(await permis(k, "l:" + ip, 5, 900)) || !(await permis(k, "l:" + new Date().toISOString().slice(0, 10), 20, 86400)))
      return dit({ erreur: "attendre" }, 429);
    return (await envoyerLien(env, request.url)) ? dit({ ok: true }) : dit({ erreur: "mail" }, 502);
  }
  if (typeof d.cle === "string") return pareil(d.cle, await cleDe(env)) ? dit({ ok: true }, 200, await entrer(env)) : dit({ erreur: "lien" }, 401);
  if (!ouvert) return non();
  if (d.action === "sortir") return dit({ ok: true }, 200, cookie("", 0));
  // le lien et toutes les connexions d'avant ne marchent plus ; ce téléphone reste ouvert, et le nouveau lien part à la boîte de la boutique
  if (d.action === "couper") {
    if (!(await permis(k, "coupe", 5, 86400))) return dit({ erreur: "attendre" }, 429);
    const neuf = { ...env, tour: crypto.randomUUID() };
    if (!(await envoyerLien(neuf, request.url))) return dit({ erreur: "mail" }, 502); // sans nouveau lien, on garde l'ancien
    await k.put("acces", neuf.tour);
    return dit({ ok: true }, 200, await entrer(neuf));
  }
  if (d.action === "reglages") {
    const r = await changer(k, d, env, siteDe(request.url));
    return r ? dit({ reglages: r }) : dit({ erreur: "prix" }, 400);
  }
  const c = await lire(k, numero(String(d.n || "")));
  if (!c) return dit({ erreur: "inconnue" }, 404);
  await lus(k).then(appliquer, () => {}); // les horaires écrits dans l'e-mail au client
  let x: Commande = c,
    mail: "jour" | "annulee" | "payee" | null = null;
  if (d.action === "jour" && /^\d{4}-\d{2}-\d{2}$/.test(String(d.jour)) && String(d.creneau || "").trim()) {
    x = { ...c, etat: "jour", livraison: { jour: String(d.jour), creneau: String(d.creneau).trim().slice(0, 60) } };
    mail = "jour";
  } else if (d.action === "payee") {
    x = { ...c, etat: c.livraison ? "jour" : "payee", paye: c.paye || new Date().toISOString() };
    mail = "payee";
  } else if (d.action === "livree") x = { ...c, etat: "livree", livree: new Date().toISOString() };
  else if (d.action === "annulee") {
    x = { ...c, etat: "annulee" };
    mail = "annulee";
  } else if (d.action === "rouvrir") x = { ...c, etat: c.livraison ? "jour" : c.paye ? "payee" : "recue", livree: undefined };
  else return dit({ erreur: "refuse" }, 400);
  await ranger(k, x);
  const envoye =
    mail && d.prevenir !== false ? await auClient(x, env, mail === "annulee" ? [] : await piece(x, env, request.url), mail, siteDe(request.url)) : false;
  return dit({ commande: x, envoye });
};
