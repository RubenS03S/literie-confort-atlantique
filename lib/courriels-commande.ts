// Les e-mails d'une commande : à la maison et au client, avec le bon de commande en pièce jointe.
import { bonPdf, dateJour, dateLongue, disponible, enCm, eur, nomFichier, souhaits, type Commande } from "./bon";
import { signer } from "./commandes";
import { BLEU, bouton, cadre, envoyer, esc, ligne, NOM, SITE, type Env } from "./courriel";
import { assembler64 } from "./pdf";
import { SITE as S } from "../data/site";

const p = (t: string) => `<p style="font-size:16px;line-height:1.65;margin:0 0 14px;">${t}</p>`,
  prenom = (c: Commande) => esc(c.nom.trim().split(/\s+/)[0]);
/** Les articles, comme sur le bon. */
const articles = (
  c: Commande,
) => `<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${BLEU};border-collapse:collapse;margin:4px 0 18px;">
${c.lignes.map((l) => `<tr><td style="padding:10px 12px;border-bottom:1px solid #d6dde9;"><b>${esc(l.nom)}</b><br><span style="color:#536079;">${esc(enCm(l.dim))}${l.qte > 1 ? `, ${l.qte} × ${eur(l.prix)}` : ""}</span></td><td align="right" style="padding:10px 12px;border-bottom:1px solid #d6dde9;white-space:nowrap;"><b>${eur(l.prix * l.qte)}</b></td></tr>`).join("")}
<tr><td style="padding:10px 12px;background:#f3f5f9;">Livraison, installation${c.reprise ? ", reprise de l'ancienne literie" : ""}</td><td align="right" style="padding:10px 12px;background:#f3f5f9;"><b>Offert</b></td></tr>
<tr><td style="padding:12px;font-weight:700;">Total TTC</td><td align="right" style="padding:12px;font-size:22px;font-weight:800;color:${BLEU};white-space:nowrap;">${eur(c.total)}</td></tr></table>`;

/** Le PDF, déjà en base 64. Sans le fichier de départ (panne), l'e-mail part quand même, sans pièce jointe. */
export async function piece(c: Commande, env: Env, url: string) {
  try {
    const r = await (env.ASSETS ? env.ASSETS.fetch(new URL("/bon/bon.txt", url).toString()) : fetch(new URL("/bon/bon.txt", url).toString()));
    if (!r.ok) return [];
    return [{ filename: nomFichier(c), content: assembler64((await r.text()).trim(), bonPdf(c)) }];
  } catch {
    return [];
  }
}
export const lienSuivi = async (c: Commande, env: Env, site = SITE) => `${site}/suivi?n=${c.n}&c=${await signer(env.RESEND_API_KEY, c.n)}`;
const ok = (x: Promise<Response>) => x.then((r) => r.ok).catch(() => false);
type Pj = { filename: string; content: string }[];

/** À la maison : tout ce qu'il faut pour appeler et livrer. */
export function aLaMaison(c: Commande, env: Env, pj: Pj, quoi: "attente" | "recue" | "payee", site = SITE) {
  const t = {
      attente: ["🕒 Paiement en cours", "Commande en cours de paiement"],
      recue: ["🛏️ Nouvelle commande", "Nouvelle commande"],
      payee: ["✅ Commande payée", "Commande payée"],
    }[quoi],
    tel = c.telephone.replace(/[^\d+]/g, "");
  return ok(
    envoyer(env, {
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: c.email || undefined,
      subject: `${t[0]} : ${c.ville}, ${eur(c.total)}`,
      attachments: pj,
      html: cadre(
        t[1],
        (quoi === "attente"
          ? p("Le client est sur la page de paiement. Vous recevez « Commande payée » dès que c'est fait. Rien dans l'heure ? Appelez-le.")
          : quoi === "payee"
            ? p(`Le paiement est passé. Il reste à appeler le client pour fixer la date. Il est disponible <b>${disponible(c)}</b>.`)
            : p(`Le client attend votre appel pour confirmer la commande, le paiement et la date. Il est disponible <b>${disponible(c)}</b>.`)) +
          `<p style="text-align:center;margin:0 0 20px;">${bouton("tel:" + esc(tel), "Appeler " + prenom(c))}</p>` +
          articles(c) +
          `<table width="100%" cellpadding="0" cellspacing="0">${ligne("Numéro", c.n, true)}${ligne("Client", `${esc(c.nom)}<br><a href="tel:${esc(tel)}" style="color:${BLEU};">${esc(c.telephone)}</a>${c.email ? "<br>" + esc(c.email) : ""}`)}${ligne("Adresse", `${esc(c.adresse)}<br>${esc(c.cp)} ${esc(c.ville)}<br><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.adresse}, ${c.cp} ${c.ville}`)}" style="color:${BLEU};">Voir sur la carte</a>`)}${souhaits(
            c,
            true,
          )
            .map(([a, b]) => ligne(a, esc(b)))
            .join("")}${ligne("À savoir", esc(c.detail || ""))}</table>` +
          (env.COMMANDES ? `<p style="text-align:center;margin:22px 0 0;">${bouton(`${site}/gestion?n=${c.n}`, "Ouvrir la commande", true)}</p>` : ""),
      ),
    }),
  );
}
/** Au client : c'est noté, voilà la suite, voilà le bon. */
export async function auClient(c: Commande, env: Env, pj: Pj, quoi: "recue" | "payee" | "jour" | "annulee", site = SITE) {
  if (!c.email) return false;
  const l = env.COMMANDES ? await lienSuivi(c, env, site) : "",
    q = c.livraison;
  const t = {
    recue: [
      "Votre commande est bien reçue",
      p(
        `Merci ! On vous appelle rapidement pour confirmer la commande, le paiement, et fixer la date de livraison avec vous. C'est noté : vous êtes disponible ${disponible(c)}.`,
      ),
    ],
    payee: [
      "C'est payé, merci",
      p(`On a bien reçu votre paiement. On vous appelle pour fixer la date de livraison avec vous. C'est noté : vous êtes disponible ${disponible(c)}.`),
    ],
    jour: [
      q ? `On vient ${dateJour(q.jour)}` : "",
      q
        ? p(
            `Votre literie arrive <b>${dateJour(q.jour)}, ${esc(q.creneau).replace(/(\d) h/g, "$1\u00a0h")}</b>, au ${esc(c.adresse)}, ${esc(c.cp)} ${esc(c.ville)}.`,
          ) + p(`On monte tout dans la chambre${c.reprise ? " et on repart avec l'ancienne literie" : ""}. Un empêchement ? Appelez-nous au ${S.telephone}.`)
        : "",
    ],
    annulee: [
      "Votre commande est annulée",
      p(`La commande ${c.n} du ${dateLongue(c.le)} est annulée.${c.paye ? " Le remboursement se fait sur la carte qui a servi à payer." : ""}`),
    ],
  }[quoi];
  const droits =
    quoi === "recue" || quoi === "payee"
      ? p(
          `Vous avez 14 jours après la livraison pour changer d'avis, même si le matelas est déballé : <a href="${site}/retractation" style="color:${BLEU};">renoncer à la commande</a>. Le formulaire est aussi en page 2 du bon de commande.`,
        )
      : "";
  return ok(
    envoyer(env, {
      from: env.CONTACT_FROM,
      to: [c.email],
      reply_to: env.CONTACT_TO,
      subject: `${t[0]} - ${c.n}`,
      attachments: quoi === "annulee" ? [] : pj,
      html: cadre(
        t[0],
        p(`Bonjour ${prenom(c)},`) +
          t[1] +
          (quoi === "annulee" ? "" : articles(c)) +
          (l && quoi !== "annulee" ? `<p style="text-align:center;margin:0 0 20px;">${bouton(l, "Suivre ma commande")}</p>` : "") +
          (pj.length && quoi !== "annulee" ? p("Votre bon de commande est en pièce jointe. Gardez-le, il a votre numéro.") : "") +
          droits +
          p(`À bientôt,<br><b>${NOM}</b><br>${S.telephone}`),
      ),
    }),
  );
}
