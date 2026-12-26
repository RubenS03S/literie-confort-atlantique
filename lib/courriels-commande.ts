// Les e-mails d'une commande : à la maison et au client, avec le bon de commande en pièce jointe.
import { auPlusTard, bonPdf, dateJour, dateLongue, disponible, enCm, eur, nomFichier, souhaits, type Commande } from "./bon";
import { signer } from "./commandes";
import {
  article,
  beauTel,
  BLEU,
  bouton,
  cadre,
  encadre,
  envoyer,
  esc,
  etapes,
  inter,
  lien,
  lienTel,
  ligne,
  lignes,
  NOM,
  onAppelle,
  p,
  petit,
  quand,
  SITE,
  type Env,
} from "./courriel";
import { assembler64 } from "./pdf";
import { SITE as S } from "../data/site";

const prenom = (c: Commande) => esc(c.nom.trim().split(/\s+/)[0]);
/** Les articles, avec leur photo, puis le total. */
const articles = (c: Commande, site: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px;">${c.lignes
    .map((l) => article(site, l.slug, l.nom, esc(enCm(l.dim)) + (l.qte > 1 ? `<br>${l.qte}\u00a0×\u00a0${eur(l.prix)}` : ""), eur(l.prix * l.qte)))
    .join(
      "",
    )}<tr><td colspan="2" style="padding:12px 0;font-size:16px;color:#505d77;">Livraison, installation${c.reprise ? ", reprise de l'ancien lit" : ""}</td><td align="right" style="padding:12px 0;font-size:16px;font-weight:700;color:#14694a;">Offert</td></tr><tr><td colspan="2" style="padding:12px 0;font-size:18px;font-weight:700;color:${BLEU};border-top:2px solid ${BLEU};">Total TTC</td><td align="right" style="padding:12px 0;font-size:22px;font-weight:700;color:${BLEU};border-top:2px solid ${BLEU};white-space:nowrap;">${eur(c.total)}</td></tr></table>`;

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

/** À la maison : ce qu'il faut faire, puis tout ce qu'il faut pour appeler et livrer. */
export function aLaMaison(c: Commande, env: Env, pj: Pj, quoi: "attente" | "recue" | "payee", site = SITE) {
  const qui = prenom(c),
    [objet, titre, faire] = {
      attente: [
        "🕒 Paiement en cours",
        `${qui} est en train de payer`,
        "Attendez l'e-mail « Commande payée ». S'il n'arrive pas dans l'heure, appelez : la carte a peut-être été refusée.",
      ],
      recue: [
        "🛏️ Nouvelle commande",
        `${qui} vient de commander`,
        "Appelez pour confirmer la commande, prendre le paiement par carte et fixer la date ensemble.",
      ],
      payee: ["✅ Commande payée", `${qui} a payé sa commande`, "Il reste à appeler pour fixer la date de livraison ensemble."],
    }[quoi];
  return ok(
    envoyer(env, {
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: c.email || undefined,
      subject: `${objet} : ${c.ville}, ${eur(c.total)}`,
      attachments: pj,
      html: cadre({
        titre,
        apercu: `${esc(c.nom)}, ${esc(beauTel(c.telephone))}, ${esc(c.ville)}`,
        site,
        maison: true,
        repondre: !!c.email,
        corps:
          p(`<b>À faire :</b> ${faire}`) +
          bouton(lienTel(c.telephone), `Appeler ${qui} : ${esc(beauTel(c.telephone))}`) +
          inter("La commande") +
          articles(c, site) +
          inter("La livraison") +
          lignes(
            ligne("Client", esc(c.nom)),
            ligne("Adresse", `${esc(c.adresse)}<br>${esc(c.cp)} ${esc(c.ville)}`),
            ...souhaits(c, true)
              .filter(([a]) => a !== "Date")
              .map(([a, b]) => ligne(a === "Disponible" ? "Disponible en général" : a, esc(b[0].toUpperCase() + b.slice(1)))),
            ligne("À savoir", esc(c.detail || "")),
            ligne("À livrer au plus tard le", quoi === "attente" ? "" : dateLongue(auPlusTard(c))),
            ligne("E-mail", esc(c.email)),
            ligne("Commande", `${c.n}<br>${quand(c.le)}`),
          ) +
          bouton(
            `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`${c.adresse}, ${c.cp} ${c.ville}`)}`,
            "Voir l'adresse sur la carte",
            true,
          ) +
          (env.COMMANDES ? bouton(`${site}/gestion?n=${c.n}`, "Ouvrir la commande", true) : ""),
      }),
    }),
  );
}
/** Au client : c'est noté, voilà la suite, voilà le bon. */
export async function auClient(c: Commande, env: Env, pj: Pj, quoi: "recue" | "payee" | "jour" | "annulee", site = SITE) {
  if (!c.email) return false;
  const l = env.COMMANDES ? await lienSuivi(c, env, site) : "",
    q = c.livraison,
    suivre = l ? bouton(l, "Suivre ma commande") : "",
    chezVous: [string, string] = [
      "On livre et on installe",
      c.reprise ? "Dans la chambre. On repart avec l'ancien lit et les cartons." : "Dans la chambre. On repart avec les cartons.",
    ],
    date: [string, string] = ["On choisit la date ensemble", `C'est noté, vous êtes disponible ${disponible(c)}.`],
    bon = pj.length ? petit("Votre bon de commande est en pièce jointe. Gardez-le, il a votre numéro.") : "",
    droits = petit(
      `Vous avez 14 jours après la livraison pour changer d'avis, même si le matelas est déballé : ${lien(`${site}/retractation`, "renoncer à la commande")}.${pj.length ? " Le formulaire est aussi en page 2 du bon de commande." : ""}`,
    );
  const t: { objet: string; titre: string; apercu: string; corps: string } = {
    recue: {
      objet: "Votre commande est bien reçue",
      titre: `Merci ${prenom(c)}, c'est commandé !`,
      apercu: `On vous appelle depuis le ${S.telephone} pour confirmer.`,
      corps:
        p("Votre commande est bien arrivée. Rien n'est débité pour l'instant.") +
        onAppelle(c.telephone) +
        inter("Et maintenant ?") +
        etapes([["On vous appelle", "Pour confirmer la commande et le paiement par carte."], date, chezVous]) +
        suivre +
        inter("Votre commande") +
        articles(c, site) +
        bon +
        droits,
    },
    payee: {
      objet: "C'est payé, merci",
      titre: `Merci ${prenom(c)}, c'est payé !`,
      apercu: "Il reste à choisir la date de livraison ensemble.",
      corps:
        p(`On a bien reçu votre paiement de <b>${eur(c.total)}</b>.`) +
        onAppelle(c.telephone) +
        inter("Et maintenant ?") +
        etapes([date, chezVous]) +
        suivre +
        inter("Votre commande") +
        articles(c, site) +
        bon +
        droits,
    },
    jour: {
      objet: q ? `On vient ${dateJour(q.jour)}` : "",
      titre: "La date est fixée",
      apercu: q ? `${dateJour(q.jour)}, ${esc(q.creneau)}` : "",
      corps: q
        ? p(`Bonjour ${prenom(c)}, voilà ce qu'on a convenu ensemble.`) +
          encadre("On vient", dateJour(q.jour), `${esc(q.creneau).replace(/(\d) h/g, "$1\u00a0h")}<br>${esc(c.adresse)}, ${esc(c.cp)} ${esc(c.ville)}`) +
          inter("Avant qu'on arrive") +
          etapes([
            ["Soyez là, ou un proche", "Il faut quelqu'un pour nous ouvrir et nous montrer la chambre."],
            ["Dégagez le passage", "L'entrée, l'escalier et le tour du lit."],
            ...(c.reprise ? ([["Retirez les draps", "On s'occupe de l'ancien matelas et de l'ancien sommier."]] as [string, string][]) : []),
          ]) +
          p(`Un empêchement ? Appelez-nous au ${lien("tel:" + S.telephoneLien, S.telephone)}, on change la date.`) +
          suivre +
          inter("Ce qu'on vous apporte") +
          articles(c, site)
        : "",
    },
    annulee: {
      objet: "Votre commande est annulée",
      titre: "Votre commande est annulée",
      apercu: `Commande ${c.n}`,
      corps:
        p(
          `Bonjour ${prenom(c)}, la commande ${c.n} du ${dateLongue(c.le)} est annulée.${c.paye ? " Le remboursement se fait sur la carte qui a servi à payer." : ""}`,
        ) + p(`Ce n'est pas ce que vous vouliez ? Appelez-nous au ${lien("tel:" + S.telephoneLien, S.telephone)}.`),
    },
  }[quoi];
  return ok(
    envoyer(env, {
      from: env.CONTACT_FROM,
      to: [c.email],
      reply_to: env.CONTACT_TO,
      subject: `${t.objet} - ${NOM}`,
      attachments: quoi === "annulee" || quoi === "jour" ? [] : pj,
      html: cadre({ titre: t.titre, apercu: t.apercu, corps: t.corps, site }),
    }),
  );
}
