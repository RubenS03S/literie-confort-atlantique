// Les e-mails du site (Resend) : la mise en page et l'envoi, partagés par la commande, les messages et le paiement.
// Les images sont dans public/mail/. Rien d'autre à régler ici : les textes sont dans courriels-commande.ts et courriels-messages.ts.
import { SITE as S } from "../data/site";
import { ARTICLES } from "../data/vitrine";
import { dateLongue, paris } from "./bon";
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
export const BLEU = "#143a7e";
export const OR = "#f3b72f";
const ENCRE = "#17223a",
  GRIS = "#505d77",
  TRAIT = "#d8e1ee",
  PALE = "#f3f7fd",
  LETTRES = "font-family:'Trebuchet MS','Segoe UI',Arial,sans-serif;";
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
/** 06 12 34 56 78 */
export const beauTel = (t: string) => {
  const d = t.replace(/[^\d+]/g, "").replace(/^\+33/, "0");
  return /^0\d{9}$/.test(d) ? d.replace(/(\d{2})(?=\d)/g, "$1\u00a0") : t.trim(); // espaces insécables : un numéro ne se coupe jamais en deux
};
export const lienTel = (t: string) => "tel:" + t.replace(/[^\d+]/g, "");
/** 26 décembre 2026 à 14 h 05, heure de Paris */
export const quand = (iso = new Date().toISOString()) => {
  const d = paris(iso);
  return `${dateLongue(iso)} à ${d.getUTCHours()} h ${String(d.getUTCMinutes()).padStart(2, "0")}`;
};

/* ---------- les morceaux d'un e-mail : des tableaux et des styles en ligne, la seule chose que toutes les messageries comprennent ---------- */
const typo = (t: string) => t.replace(/ ([:;?!»€])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
export const p = (t: string) => `<p style="font-size:17px;line-height:1.6;margin:0 0 16px;color:${ENCRE};">${typo(t)}</p>`;
export const petit = (t: string) => `<p style="font-size:15px;line-height:1.6;margin:0 0 14px;color:${GRIS};">${typo(t)}</p>`;
export const inter = (t: string) => `<h2 style="${LETTRES}font-size:19px;line-height:1.3;margin:28px 0 12px;color:${BLEU};">${t}</h2>`;
export const lien = (url: string, texte: string) => `<a href="${url}" style="color:${BLEU};font-weight:700;">${texte}</a>`;

/** Un bouton qui s'affiche partout, même dans les vieilles messageries. */
export const bouton = (url: string, texte: string, clair = false) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 14px;"><tr><td align="center" bgcolor="${clair ? "#ffffff" : OR}" style="border-radius:10px;border:2px solid ${clair ? BLEU : OR};background-color:${clair ? "#ffffff" : OR};"><a href="${url}" style="display:block;padding:14px 18px;color:${clair ? BLEU : "#0d2146"};text-decoration:none;font-weight:700;font-size:18px;line-height:1.3;">${texte}</a></td></tr></table>`;

/** Une information : son nom, puis sa valeur en gros. Vide, elle ne s'affiche pas. */
export const ligne = (label: string, valeur: string) =>
  valeur
    ? `<tr><td style="padding:11px 0;border-bottom:1px solid ${TRAIT};"><span style="font-size:14px;color:${GRIS};">${label}</span><br><span style="font-size:17px;line-height:1.45;color:${ENCRE};font-weight:600;white-space:pre-line;">${valeur}</span></td></tr>`
    : "";
export const lignes = (...l: string[]) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px;">${l.join("")}</table>`;

/** Ce qui va se passer, dans l'ordre. */
export const etapes = (l: [string, string][]) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 10px;">${l
    .map(
      ([t, d], i) =>
        `<tr><td width="44" valign="top" style="padding:0 0 16px;"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td width="32" height="32" align="center" bgcolor="${BLEU}" style="border-radius:16px;background-color:${BLEU};color:#ffffff;font-size:16px;font-weight:700;">${i + 1}</td></tr></table></td><td valign="top" style="padding:4px 0 16px;"><b style="font-size:17px;color:${ENCRE};">${t}</b><br><span style="font-size:16px;line-height:1.5;color:${GRIS};">${d}</span></td></tr>`,
    )
    .join("")}</table>`;

/** L'encadré qui compte : le numéro qui va appeler, ou la date de livraison. */
export const encadre = (haut: string, gros: string, bas = "") =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px;"><tr><td align="center" bgcolor="${PALE}" style="padding:20px 16px;border-radius:12px;background-color:${PALE};"><span style="font-size:16px;color:${GRIS};">${haut}</span><br><b style="${LETTRES}display:inline-block;padding:6px 0;font-size:27px;line-height:1.25;color:${BLEU};">${gros}</b>${bas ? `<br><span style="font-size:15px;line-height:1.5;color:${GRIS};">${bas}</span>` : ""}</td></tr></table>`;
/** Le client sait de quel numéro on l'appelle : il décroche. */
export const onAppelle = (tel: string) =>
  encadre(
    `On vous appelle au <b style="color:${ENCRE};">${esc(beauTel(tel))}</b>, depuis le`,
    `<a href="tel:${S.telephoneLien}" style="color:${BLEU};text-decoration:none;">${S.telephone}</a>`,
    "Enregistrez ce numéro : vous saurez que c'est nous.",
  );

/** Un article, avec sa photo. `droite` : son prix. */
export const article = (site: string, slug: string | undefined, nom: string, detail: string, droite = "") => {
  const img = (slug && IMAGES[slug]) || "lit";
  return `<tr><td width="84" valign="top" style="padding:12px 0;border-bottom:1px solid ${TRAIT};"><img src="${site}/mail/${img}.jpg" width="72" height="72" alt="" style="display:block;border-radius:8px;border:0;"></td><td valign="middle" style="padding:12px 8px 12px 0;border-bottom:1px solid ${TRAIT};"><b style="font-size:17px;line-height:1.35;color:${ENCRE};">${esc(nom)}</b>${detail ? `<br><span style="font-size:15px;color:${GRIS};">${detail}</span>` : ""}</td><td align="right" valign="middle" style="padding:12px 0;border-bottom:1px solid ${TRAIT};white-space:nowrap;font-size:17px;font-weight:700;color:${ENCRE};">${droite}</td></tr>`;
};
const IMAGES: Record<string, string> = Object.fromEntries(ARTICLES.map((a) => [a.slug, a.img]));

type Cadre = {
  titre: string;
  /** la ligne grise sous l'objet, dans la liste des e-mails */ apercu: string;
  corps: string;
  /** l'adresse du site, pour les images et les liens */ site: string;
  /** e-mail pour la boutique : vague dorée, pied court */ maison?: boolean;
  /** le client a donné son e-mail : la boutique peut lui répondre */ repondre?: boolean;
};
/** La page. L'en-tête est une seule image (logo intact sur blanc, puis la vague) : il reste lisible quand le téléphone est en mode sombre. */
export const cadre = ({
  titre,
  apercu,
  corps,
  site,
  maison,
  repondre,
}: Cadre) => `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><meta name="format-detection" content="telephone=no"><title>${titre}</title></head>
<body style="margin:0;padding:0;background-color:#e6eefa;font-family:'Segoe UI',Arial,sans-serif;">
<div style="display:none;max-height:0;overflow:hidden;">${apercu}${"&#8199;&#847; ".repeat(40)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#e6eefa"><tr><td align="center" style="padding:16px 8px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="width:100%;max-width:600px;background-color:#ffffff;border-radius:14px;overflow:hidden;">
<tr><td><img src="${site}/mail/entete${maison ? "-maison" : ""}.jpg" width="600" alt="${NOM}" style="display:block;width:100%;height:auto;border:0;font-size:22px;font-weight:700;color:${BLEU};"></td></tr>
<tr><td style="padding:28px 22px 12px;"><h1 style="${LETTRES}margin:0 0 18px;font-size:27px;line-height:1.2;color:${BLEU};">${titre}</h1>${corps}</td></tr>
<tr><td align="center" bgcolor="${PALE}" style="padding:20px 22px;background-color:${PALE};font-size:15px;line-height:1.7;color:${GRIS};">${
  maison
    ? "Cet e-mail vient de votre site." + (repondre ? "<br>Répondez ici pour écrire au client." : "")
    : `<b style="color:${BLEU};">${NOM}</b><br><a href="tel:${S.telephoneLien}" style="color:${BLEU};font-weight:700;text-decoration:none;">${S.telephone}</a><br>${S.horaires}<br>${S.adresse.rue}, ${S.adresse.codePostal} ${S.adresse.ville}<br><a href="${site}" style="color:${BLEU};">${SITE.replace("https://", "")}</a>`
}</td></tr>
</table></td></tr></table></body></html>`;

/** Le même e-mail en texte simple : les messageries le demandent, et sans lui on finit plus facilement dans les indésirables. */
const enTexte = (h: string) =>
  h
    .slice(h.indexOf("<body"))
    .replace(/<div style="display:none[\s\S]*?<\/div>/, "")
    .replace(/<a href="(https?:[^"]+)"[^>]*>([\s\S]*?)<\/a>/g, "$2 ($1)")
    .replace(/<br>|<\/(p|h1|h2|tr)>/g, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[ \t\u00a0]+/g, " ")
    .replace(/ *\n\s*/g, "\n")
    .trim();

export const envoyer = (env: Env, corps: Record<string, unknown>) =>
  fetch(env.RESEND_URL || "https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${(env.RESEND_API_KEY || "").trim()}`, "Content-Type": "application/json" },
    body: JSON.stringify({ ...corps, text: enTexte(String(corps.html || "")) }),
  });
