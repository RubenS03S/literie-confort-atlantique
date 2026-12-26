// Fonction Cloudflare Pages : la page de gestion des commandes (/gestion). Fermée tant que COMMANDES (KV) n'est pas branché.
// Rien à retenir pour entrer : un code à 6 chiffres (et un lien) part à la boîte de la boutique, il ouvre la page pour 90 jours sur l'appareil. GESTION_MDP (un mot de passe) est facultatif.
import "../../lib/serveur";
import { type Commande } from "../../lib/bon";
import { lire, type Magasin, numero, pareil, permis, ranger, rate, signer, toutes, trop } from "../../lib/commandes";
import { bouton, cadre, encadre, type Env, envoyer, esc, p, petit, siteDe } from "../../lib/courriel";
import { auClient, piece } from "../../lib/courriels-commande";

const dit = (o: unknown, status = 200, h: Record<string, string> = {}) => Response.json(o, { status, headers: { "Cache-Control": "no-store", ...h } }),
  MOIS = 7776000, // 90 jours, repoussés à chaque visite
  QUART = 9e5;
/** Ce qui signe les liens et les connexions. Changer la clé d'e-mail (ou le mot de passe) ferme toutes les pages ouvertes. */
const secret = (env: Env) => (env.GESTION_MDP || "") + env.RESEND_API_KEY;
const temoin = async (env: Env, fin: number, pour = "gestion") => `${fin}.${await signer(secret(env), `${pour}:${fin}`)}`;
/** Vrai si « fin.signature » vient bien de nous et n'est pas passé. */
const valable = async (env: Env, t: string, pour?: string) => {
  const m = t.match(/^(\d{13})\.[0-9a-f]{32}$/);
  return !!m && Number(m[1]) > Date.now() && pareil(t, await temoin(env, Number(m[1]), pour));
};
/** Une demande de code : signée, elle marche un quart d'heure et seulement sur l'appareil qui l'a faite. Le code à 6 chiffres en est calculé, il n'est gardé nulle part. */
const nouveauJeton = async (env: Env) => {
  const d = `${Date.now() + QUART}.${[...crypto.getRandomValues(new Uint8Array(12))].map((x) => x.toString(16).padStart(2, "0")).join("")}`;
  return `${d}.${await signer(secret(env), "jeton:" + d)}`;
};
const codeDe = async (env: Env, jeton: string) => String(parseInt((await signer(secret(env), "code:" + jeton)).slice(0, 12), 16) % 1e6).padStart(6, "0");
async function bonCode(env: Env, k: Magasin, code: string, jeton: string) {
  const m = jeton.match(/^((\d{13})\.[0-9a-f]{24})\.([0-9a-f]{32})$/);
  if (!m || Number(m[2]) < Date.now() || !pareil(m[3], await signer(secret(env), "jeton:" + m[1]))) return false;
  // cinq essais par demande. Si le compteur ne peut pas s'écrire (trop d'essais à la fois), on refuse.
  const cle = "j:" + m[3],
    n = Number(await k.get(cle).catch(() => 9)) || 0;
  if (n >= 5) return false;
  try {
    await k.put(cle, String(n + 1), { expirationTtl: 1800 });
  } catch {
    return false;
  }
  return pareil(code, await codeDe(env, jeton));
}
/** co•••@exemple.fr */
const cache = (m: string) => m.replace(/^([^@]{1,2})[^@]*@/, "$1•••@");
const cookie = (v: string, age: number) => ({ "Set-Cookie": `lca_g=${v}; Path=/api/gestion; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict` });
const entrer = async (env: Env) => cookie(await temoin(env, Date.now() + MOIS * 1000), MOIS);

export const onRequest = async ({ request, env }: { request: Request; env: Env }) => {
  const k = env.COMMANDES;
  if (!k || !env.RESEND_API_KEY) return dit({ erreur: "ferme" }, 503);
  const t = (request.headers.get("cookie") || "").match(/(?:^|;\s*)lca_g=([0-9a-f.]+)/)?.[1] || "",
    ouvert = await valable(env, t),
    non = () => dit({ erreur: "connexion", mdp: !!env.GESTION_MDP }, 401);
  if (request.method === "GET") {
    if (!ouvert) return non();
    const n = new URL(request.url).searchParams.get("n");
    if (n) {
      const c = await lire(k, numero(n));
      return c ? dit({ commande: c }) : dit({ erreur: "inconnue" }, 404);
    }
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
    const n = numero(String(d.n || "")),
      jeton = await nouveauJeton(env),
      code = await codeDe(env, jeton),
      url = new URL(`/gestion${n ? "?n=" + n : ""}#${await temoin(env, Date.now() + QUART, "lien")}`, request.url);
    const r = await envoyer(env, {
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      subject: `${code} : votre code pour ouvrir les commandes`,
      html: cadre({
        titre: "Voici votre code",
        apercu: "Il marche un quart d'heure.",
        site: siteDe(request.url),
        bandeau: "m-liste",
        corps:
          p("Tapez-le dans l'appli « Commandes ».") +
          encadre(siteDe(request.url), "ok", "Votre code", `${code.slice(0, 3)}&nbsp;${code.slice(3)}`, "Il marche un quart d'heure.") +
          p("Vous êtes sur un ordinateur ? Touchez plutôt ce bouton.") +
          bouton(esc(url.toString()), "Ouvrir mes commandes", true) +
          petit("Vous n'avez rien demandé ? Ne faites rien : sans cet e-mail, personne ne peut entrer."),
      }),
    }).catch(() => null);
    return r?.ok ? dit({ ok: true, jeton, vers: cache(env.CONTACT_TO) }) : dit({ erreur: "mail" }, 502);
  }
  if (typeof d.code === "string" || typeof d.mdp === "string") {
    if (await trop(k, ip)) return dit({ erreur: "attendre" }, 429);
    const bon =
      typeof d.code === "string"
        ? typeof d.jeton === "string"
          ? await bonCode(env, k, d.code, d.jeton)
          : await valable(env, d.code, "lien")
        : !!env.GESTION_MDP && pareil(await signer("x", String(d.mdp)), await signer("x", env.GESTION_MDP));
    if (bon) return dit({ ok: true }, 200, await entrer(env));
    await rate(k, ip);
    return dit({ erreur: typeof d.jeton === "string" ? "code" : typeof d.code === "string" ? "lien" : "mdp" }, 401);
  }
  if (!ouvert) return non();
  if (d.action === "sortir") return dit({ ok: true }, 200, cookie("", 0));
  const c = await lire(k, numero(String(d.n || "")));
  if (!c) return dit({ erreur: "inconnue" }, 404);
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
