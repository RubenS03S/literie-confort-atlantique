// Fonction Cloudflare Pages : les réglages de la boutique, lus par chaque page qui s'ouvre (components/Direct.tsx), et par GitHub pour refaire le site.
// Rien de privé : ce sont les prix, le message et les horaires, déjà affichés sur le site. Pour les changer, il faut passer par /gestion.
import "../../lib/serveur";
import type { Env } from "../../lib/courriel";
import { lus } from "../../lib/reglages-serveur";
import { REGLAGES } from "../../lib/reglages";

export const onRequestGet = async ({ env }: { env: Env }) => {
  const sans = { headers: { "Cache-Control": "no-store" } };
  try {
    return Response.json({ reglages: env.COMMANDES ? await lus(env.COMMANDES) : {}, enLigne: REGLAGES.v || "" }, sans);
  } catch {
    return Response.json({ erreur: "reseau" }, { ...sans, status: 503 });
  }
};
