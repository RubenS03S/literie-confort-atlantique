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
  /** facultatif : le changer change le lien de /gestion */ GESTION_MDP?: string;
  /** facultatif : une clé GitHub qui ne peut que relancer ce site (Actions : write). Avec elle, un changement de prix est en ligne en 2 à 3 minutes */ GITHUB_DEPART?: string;
  /** interne à /gestion : le dernier « couper les autres accès » */ tour?: string;
  /** les fichiers du site, fourni par Cloudflare */ ASSETS?: { fetch(u: string): Promise<Response> };
  /** pour les essais seulement */ RESEND_URL?: string;
  GITHUB_URL?: string;
}

export const NOM = "Literie Confort Atlantique";
export const SITE = "https://www.literie-confort-atlantique.fr";
/** L'adresse mise dans les boutons des e-mails : le vrai domaine, ou l'adresse de test quand la commande y a été faite. */
export const siteDe = (url: string) => {
  const u = new URL(url);
  return /(^|\.)pages\.dev$|^localhost$/.test(u.hostname) ? u.origin : SITE;
};
export const BLEU = "#143a7e";
export const OR = "#f3b72f";
const ENCRE = "#17223a",
  NUIT = "#0d2146",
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
export const inter = (t: string) => `<h2 style="${LETTRES}font-size:22px;line-height:1.25;margin:30px 0 16px;color:${BLEU};text-align:center;">${typo(t)}</h2>`;
export const lien = (url: string, texte: string) =>
  `<a href="${url}" style="color:${BLEU};font-weight:700;${/^tel:/.test(url) ? "white-space:nowrap;" : ""}">${texte}</a>`;
const TABLE = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;`;
type Icone = "tel" | "date" | "camion" | "lit" | "carte" | "ok" | "idee" | "porte" | "prix" | "colis" | "retour";
/** Une icône du site, dans son rond : bleu ou or. Les images sont dans public/mail/. */
const icone = (site: string, i: Icone, or = false, t = 48) =>
  `<img src="${site}/mail/i-${i}-${or ? "o" : "b"}.png" width="${t}" height="${t}" alt="" style="display:block;border:0;">`;

const pave = (url: string, texte: string, clair: boolean, taille: number) =>
  `<td ${taille < 18 ? 'width="48%" ' : ""}align="center" bgcolor="${clair ? "#ffffff" : BLEU}" style="border-radius:12px;border:2px solid ${BLEU};background-color:${clair ? "#ffffff" : BLEU};"><a href="${url}" style="display:block;padding:15px 10px;color:${clair ? BLEU : "#ffffff"};text-decoration:none;font-weight:700;font-size:${taille}px;line-height:1.3;">${texte}</a></td>`;
/** Un bouton qui s'affiche partout, même dans les vieilles messageries. */
export const bouton = (url: string, texte: string, clair = false) => `${TABLE}margin:0 0 16px;"><tr>${pave(url, texte, clair, 18)}</tr></table>`;
/** Deux boutons côte à côte. */
export const deuxBoutons = (...l: [string, string][]) =>
  `${TABLE}margin:0 0 22px;"><tr>${l.map(([u, t]) => pave(u, t, true, 16)).join('<td width="4%" style="font-size:0;">&nbsp;</td>')}</tr></table>`;

/** Un cadre bleu avec son titre : la commande, la livraison, la demande. */
export const boite = (titre: string, dedans: string) =>
  dedans
    ? `${TABLE}margin:0 0 24px;"><tr><td align="center" bgcolor="${BLEU}" style="padding:12px 14px;border-radius:14px 14px 0 0;background-color:${BLEU};${LETTRES}font-size:19px;line-height:1.3;font-weight:700;color:#ffffff;">${titre}</td></tr><tr><td bgcolor="${PALE}" style="padding:6px 16px;border:2px solid ${BLEU};border-top:0;border-radius:0 0 14px 14px;background-color:${PALE};">${dedans}</td></tr></table>`
    : "";
/** Une information : son nom, puis sa valeur en gros. Vide, elle ne s'affiche pas. */
export const ligne = (label: string, valeur: string) =>
  valeur
    ? `<tr><td style="padding:11px 0;border-top:1px solid ${TRAIT};"><span style="font-size:14px;color:${GRIS};">${label}</span><br><span style="font-size:18px;line-height:1.4;color:${ENCRE};font-weight:600;white-space:pre-line;">${valeur}</span></td></tr>`
    : "";
export const lignes = (...l: string[]) => {
  const t = l.join("");
  return t ? `${TABLE}">${t.replace(`border-top:1px solid ${TRAIT};`, "")}</table>` : "";
};

/** Ce qui va se passer, dans l'ordre : une icône, un titre, une phrase. Une fois bleu, une fois or. */
export const etapes = (site: string, l: [Icone, string, string][]) =>
  `${TABLE}margin:0 0 14px;">${l
    .map(
      ([i, t, d], n) =>
        `<tr><td width="64" valign="top" style="padding:0 0 18px;">${icone(site, i, n % 2 > 0)}</td><td valign="top" style="padding:1px 0 18px;"><b style="${LETTRES}font-size:18px;line-height:1.3;color:${BLEU};">${t}</b><br><span style="font-size:16px;line-height:1.5;color:${GRIS};">${d}</span></td></tr>`,
    )
    .join("")}</table>`;

/** L'encadré or, celui qui compte : le numéro qui va appeler, ou la date de livraison. */
export const encadre = (site: string, i: Icone, haut: string, gros: string, bas = "") =>
  `${TABLE}margin:0 0 24px;"><tr><td align="center" bgcolor="${OR}" style="padding:22px 14px 20px;border-radius:14px;background-color:${OR};"><table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto 10px;"><tr><td>${icone(site, i, false, 56)}</td></tr></table><span style="font-size:17px;line-height:1.5;color:${NUIT};">${haut}</span><br><b style="${LETTRES}display:inline-block;padding:6px 0;font-size:31px;line-height:1.15;color:${NUIT};">${gros}</b>${bas ? `<br><span style="font-size:16px;line-height:1.5;color:${NUIT};">${bas}</span>` : ""}</td></tr></table>`;
/** Le client sait de quel numéro on l'appelle : il décroche. */
export const onAppelle = (site: string, tel: string) =>
  encadre(
    site,
    "tel",
    `On vous appelle au <b>${esc(beauTel(tel))}</b>, depuis le`,
    `<a href="tel:${S.telephoneLien}" style="color:${NUIT};text-decoration:none;">${S.telephone}</a>`,
    "Enregistrez ce numéro : vous saurez que c'est nous.",
  );
/** Une consigne ou un conseil, avec sa barre dorée. */
export const conseil = (titre: string, t: string) =>
  `${TABLE}margin:0 0 20px;"><tr><td width="6" bgcolor="${OR}" style="border-radius:8px 0 0 8px;background-color:${OR};font-size:0;">&nbsp;</td><td bgcolor="#fff5d9" style="padding:14px 16px;border-radius:0 8px 8px 0;background-color:#fff5d9;font-size:17px;line-height:1.5;color:${ENCRE};"><b style="color:${BLEU};">${titre}</b><br>${typo(t)}</td></tr></table>`;
/** Ce qui est compris dans tous les prix, en trois icônes. */
export const compris = (site: string) =>
  `${TABLE}margin:10px 0 14px;"><tr>${(
    [
      ["camion", "Livraison gratuite"],
      ["lit", "Installé chez vous"],
      ["retour", "Ancien lit repris"],
    ] as [Icone, string][]
  )
    .map(
      ([i, t]) =>
        `<td width="33%" align="center" valign="top" style="padding:0 4px;"><table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto 8px;"><tr><td>${icone(site, i, true)}</td></tr></table><span style="font-size:15px;line-height:1.3;font-weight:700;color:${BLEU};">${t}</span></td>`,
    )
    .join("")}</tr></table>`;
/** Le lien qui met un jour dans l'agenda Google. `jour` : 2026-12-26. */
export const agenda = (quoi: string, detail: string, jour: string, lieu = "") => {
  const j = (d: number) => new Date(Date.parse(jour) + d * 864e5).toISOString().slice(0, 10).replace(/-/g, "");
  return esc(
    `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(quoi)}&dates=${j(0)}/${j(1)}&details=${encodeURIComponent(detail)}${lieu ? `&location=${encodeURIComponent(lieu)}` : ""}`,
  );
};
export const aujourdhui = () => paris(new Date().toISOString()).toISOString().slice(0, 10);
export const carte = (lieu: string) => `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(lieu)}`;

/** Un article, avec sa photo. `droite` : son prix. */
export const article = (site: string, slug: string | undefined, nom: string, detail: string, droite = "") => {
  const img = (slug && IMAGES[slug]) || "lit";
  return `<tr><td width="96" valign="middle" style="width:96px;padding:12px 0;"><img src="${site}/mail/${img}.jpg" width="80" height="80" alt="" style="display:block;border-radius:10px;border:0;"></td><td colspan="2" valign="middle" style="padding:12px 0;"><b style="font-size:18px;line-height:1.3;color:${ENCRE};">${esc(nom)}</b>${detail ? `<br><span style="font-size:15px;line-height:1.5;color:${GRIS};">${detail}</span>` : ""}${droite ? `<br><b style="font-size:19px;line-height:1.4;color:${BLEU};">${droite}</b>` : ""}</td></tr>`;
};
const IMAGES: Record<string, string> = Object.fromEntries(ARTICLES.map((a) => [a.slug, a.img]));

/** Les bandeaux du haut (logo, photo, vague et titre dans une seule image) : `c-` pour le client, `m-` pour la boutique. Le texte est lu par ceux qui bloquent les images. */
const BANDEAUX = {
  "c-message": "C'est bien reçu !",
  "c-prix": "On prépare votre prix",
  "c-commande": "C'est commandé !",
  "c-payee": "C'est payé, merci !",
  "c-date": "La date est fixée",
  "c-retrait": "Demande enregistrée",
  "c-annulee": "Commande annulée",
  "m-rappel": "À rappeler",
  "m-message": "Nouveau message",
  "m-prix": "Un prix à donner",
  "m-commande": "Nouvelle commande",
  "m-attente": "Paiement en cours",
  "m-payee": "Commande payée",
  "m-refus": "Paiement annulé",
  "m-retrait": "Rétractation",
  "m-liste": "Vos commandes",
  "m-boutique": "Votre boutique",
};
type Cadre = {
  bandeau: keyof typeof BANDEAUX;
  titre: string;
  /** la ligne grise sous l'objet, dans la liste des e-mails */ apercu: string;
  corps: string;
  /** l'adresse du site, pour les images et les liens */ site: string;
  /** le client a donné son e-mail : la boutique peut lui répondre */ repondre?: boolean;
};
/** La page. Le bandeau est une image : la police du site, et un titre qui reste lisible quand le téléphone est en mode sombre. */
export const cadre = ({ bandeau, titre, apercu, corps, site, repondre }: Cadre) => {
  const maison = bandeau[0] === "m",
    sobre = maison || bandeau === "c-annulee" || bandeau === "c-retrait",
    img = (n: string, alt: string, fond = "#ffffff") =>
      `<tr><td bgcolor="${fond}" style="font-size:0;line-height:0;background-color:${fond};"><img src="${site}/mail/${n}.jpg" width="600" alt="${alt}" style="display:block;width:100%;height:auto;border:0;${LETTRES}font-size:26px;line-height:1.4;font-weight:700;color:${BLEU};text-align:center;"></td></tr>`,
    clair = "color:#ffffff;text-decoration:none;";
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><meta name="format-detection" content="telephone=no"><title>${titre}</title></head>
<body style="margin:0;padding:0;background-color:#dfe8f5;font-family:'Segoe UI',Arial,sans-serif;">
<div style="display:none;max-height:0;overflow:hidden;">${apercu}${"&#8199;&#847; ".repeat(40)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#dfe8f5"><tr><td align="center" style="padding:14px 8px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="width:100%;max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;">
${img(bandeau, BANDEAUX[bandeau])}
<tr><td style="padding:26px 18px 6px;"><h1 style="${LETTRES}margin:0 0 14px;font-size:26px;line-height:1.2;color:${BLEU};">${titre}</h1>${corps}</td></tr>
${img(sobre ? "m-pied" : "c-pied", sobre ? "" : "Bonne nuit.", BLEU)}
<tr><td align="center" bgcolor="${BLEU}" style="padding:${sobre ? 14 : 4}px 18px 26px;background-color:${BLEU};font-size:16px;line-height:1.6;color:#ffffff;">${
    maison
      ? "Cet e-mail vient de votre site." + (repondre ? "<br><b>Répondez ici pour écrire au client.</b>" : "")
      : `<a href="tel:${S.telephoneLien}" style="${LETTRES}font-size:28px;line-height:1.5;font-weight:700;color:${OR};text-decoration:none;">${S.telephone}</a><br>${S.horaires}<br><br><b>${NOM}</b><br>${S.adresse.rue}<br>${S.adresse.codePostal} ${S.adresse.ville}<br><a href="${site}" style="${clair}">${SITE.replace("https://", "")}</a>`
  }</td></tr>
</table></td></tr></table></body></html>`;
};

/** Le même e-mail en texte simple : les messageries le demandent, et sans lui on finit plus facilement dans les indésirables. */
const enTexte = (h: string) =>
  h
    .slice(h.indexOf("<body"))
    .replace(/<div style="display:none[\s\S]*?<\/div>/, "")
    .replace(/<a href="(https?:[^"]+)"[^>]*>([\s\S]*?)<\/a>/g, "$2 ($1)")
    .replace(/<br>|<\/(p|h1|h2|tr)>/g, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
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
