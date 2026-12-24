// Fonction Cloudflare Pages : la page de gestion des commandes (/gestion). Fermée tant que COMMANDES (KV) et GESTION_MDP ne sont pas réglés.
import "../../lib/serveur";
import { type Commande } from "../../lib/bon";
import { lire, numero, pareil, ranger, rate, signer, toutes, trop } from "../../lib/commandes";
import { type Env } from "../../lib/courriel";
import { auClient, piece } from "../../lib/courriels-commande";

const dit = (o: unknown, status = 200, h: Record<string, string> = {}) => Response.json(o, { status, headers: { "Cache-Control": "no-store", ...h } }),
  MOIS = 2592000;
const temoin = async (env: Env, fin: number) => `${fin}.${await signer(env.GESTION_MDP!, "gestion:" + fin)}`;
const ouvert = async (r: Request, env: Env) => {
  const t = (r.headers.get("cookie") || "").match(/(?:^|;\s*)lca_g=(\d+)\.([0-9a-f]+)/);
  return !!t && Number(t[1]) > Date.now() && pareil(`${t[1]}.${t[2]}`, await temoin(env, Number(t[1])));
};
const cookie = (v: string, age: number) => ({ "Set-Cookie": `lca_g=${v}; Path=/api/gestion; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict` });

export const onRequest = async ({ request, env }: { request: Request; env: Env }) => {
  const k = env.COMMANDES;
  if (!k || !env.GESTION_MDP) return dit({ erreur: "ferme" }, 503);
  if (request.method === "GET") {
    if (!(await ouvert(request, env))) return dit({ erreur: "connexion" }, 401);
    const n = new URL(request.url).searchParams.get("n");
    if (n) {
      const c = await lire(k, numero(n));
      return c ? dit({ commande: c }) : dit({ erreur: "inconnue" }, 404);
    }
    return dit({ commandes: await toutes(k) });
  }
  // seulement du JSON envoyé par la page elle-même : une autre page ne peut pas agir à la place de la maison
  if (request.method !== "POST" || !(request.headers.get("content-type") || "").startsWith("application/json")) return dit({ erreur: "refuse" }, 405);
  const d = (await request.json().catch(() => ({}))) as Record<string, unknown>,
    ip = request.headers.get("cf-connecting-ip") || "?";
  if (typeof d.mdp === "string") {
    if (await trop(k, ip)) return dit({ erreur: "attendre" }, 429);
    if (!pareil(await signer("x", d.mdp), await signer("x", env.GESTION_MDP))) {
      await rate(k, ip);
      return dit({ erreur: "mdp" }, 401);
    }
    return dit({ ok: true }, 200, cookie(await temoin(env, Date.now() + MOIS * 1000), MOIS));
  }
  if (!(await ouvert(request, env))) return dit({ erreur: "connexion" }, 401);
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
  const envoye = mail && d.prevenir !== false ? await auClient(x, env, mail === "annulee" ? [] : await piece(x, env, request.url), mail) : false;
  return dit({ commande: x, envoye });
};
