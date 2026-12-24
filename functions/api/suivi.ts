// Fonction Cloudflare Pages : « Où en est ma commande ? » Rend une commande seulement à celui qui connaît le numéro ET l'e-mail, ou qui a le lien signé reçu par e-mail.
import "../../lib/serveur";
import { lire, numero, pareil, rate, signer, trop } from "../../lib/commandes";
import type { Env } from "../../lib/courriel";

const dit = (o: unknown, status = 200) => Response.json(o, { status, headers: { "Cache-Control": "no-store" } });
export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  const k = env.COMMANDES;
  if (!k) return dit({ erreur: "ferme" }, 503);
  const ip = request.headers.get("cf-connecting-ip") || "?";
  if (await trop(k, ip)) return dit({ erreur: "attendre" }, 429);
  const d = (await request.json().catch(() => ({}))) as { n?: string; email?: string; code?: string },
    n = numero(String(d.n || "")),
    c = await lire(k, n);
  const lien = !!d.code && !!n && pareil(String(d.code), await signer(env.RESEND_API_KEY, n)),
    mail = !!c && !!d.email && pareil(String(d.email).trim().toLowerCase(), c.email.toLowerCase());
  if (!c || !(lien || mail)) {
    await rate(k, ip);
    return dit({ erreur: "inconnue" }, 404);
  }
  return dit({ commande: c });
};
