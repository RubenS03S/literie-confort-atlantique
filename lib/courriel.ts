// Les e-mails du site (Resend) : la mise en page et l'envoi, partagés par la commande et le paiement.
import type { Magasin } from "./commandes";
export interface Env {
  RESEND_API_KEY: string;
  CONTACT_TO: string;
  CONTACT_FROM: string;
  MYPOS_CONFIG?: string;
  MYPOS_TEST?: string;
  /** les commandes gardées (KV), pour le suivi et la gestion */ COMMANDES?: Magasin;
  /** facultatif : un mot de passe pour /gestion, en plus du lien par e-mail */ GESTION_MDP?: string;
  /** les fichiers du site, fourni par Cloudflare */ ASSETS?: { fetch(u: string): Promise<Response> };
  /** pour les essais seulement */ RESEND_URL?: string;
}

export const NOM = "Literie Confort Atlantique";
export const SITE = "https://literie-confort-atlantique.fr";
/** L'adresse mise dans les boutons des e-mails : le vrai domaine, ou l'adresse de test quand la commande y a été faite. */
export const siteDe = (url: string) => {
  const u = new URL(url);
  return /(^|\.)pages\.dev$|^localhost$/.test(u.hostname) ? u.origin : SITE;
};
export const BLEU = "#1d3a6b";
export const OR = "#b8902f";
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Un bouton qui s'affiche partout, même dans les vieilles messageries. */
export const bouton = (url: string, texte: string, clair = false) =>
  `<a href="${url}" style="display:inline-block;background:${clair ? "#ffffff" : BLEU};color:${clair ? BLEU : "#ffffff"};border:2px solid ${BLEU};padding:11px 24px;border-radius:9px;text-decoration:none;font-weight:700;font-size:16px;">${texte}</a>`;

export const ligne = (label: string, valeur: string, fort = false) =>
  valeur
    ? `
  <tr><td style="padding:9px 0;border-bottom:1px solid #e3e6ee;">
    <div style="font-size:12px;color:#5b6478;font-weight:600;text-transform:uppercase;">${label}</div>
    <div style="font-size:${fort ? 18 : 16}px;color:#1d2433;font-weight:${fort ? 700 : 500};white-space:pre-wrap;">${valeur}</div>
  </td></tr>`
    : "";

export const cadre = (titre: string, contenu: string) => `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"></head>
<body style="margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#f7f8fb;">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:20px 10px;">
<table width="600" cellpadding="0" cellspacing="0" style="background:#fff;max-width:600px;width:100%;border-radius:12px;overflow:hidden;">
<tr><td style="background:${BLEU};padding:24px 20px;text-align:center;">
  <div style="font-size:13px;font-weight:700;color:#ecca78;letter-spacing:1px;">${NOM}</div>
  <h1 style="margin:8px 0 0;font-size:22px;color:#fff;">${titre}</h1>
</td></tr>
<tr><td style="padding:24px 20px;">${contenu}</td></tr>
<tr><td style="background:#122545;padding:18px;text-align:center;color:#c9d3e8;font-size:13px;">${NOM}<br>Le confort au meilleur prix<br><a href="${SITE}" style="color:#ecca78;">literie-confort-atlantique.fr</a></td></tr>
</table></td></tr></table></body></html>`;

export const envoyer = (env: Env, corps: Record<string, unknown>) =>
  fetch(env.RESEND_URL || "https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${(env.RESEND_API_KEY || "").trim()}`, "Content-Type": "application/json" },
    body: JSON.stringify(corps),
  });
