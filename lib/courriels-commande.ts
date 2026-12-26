// Les e-mails d'une commande : à la maison et au client, avec le bon de commande en pièce jointe.
import { auPlusTard, bonPdf, dateJour, dateLongue, disponible, enCm, eur, nomFichier, souhaits, type Commande } from "./bon";
import { signer } from "./commandes";
import {
  agenda,
  article,
  aujourdhui,
  beauTel,
  BLEU,
  boite,
  bouton,
  cadre,
  carte,
  conseil,
  deuxBoutons,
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
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${c.lignes
    .map((l) => article(site, l.slug, l.nom, esc(enCm(l.dim)) + (l.qte > 1 ? `<br>${l.qte}\u00a0×\u00a0${eur(l.prix)}` : ""), eur(l.prix * l.qte)))
    .join(
      "",
    )}<tr><td colspan="2" style="padding:12px 0;border-top:1px solid #d8e1ee;font-size:16px;line-height:1.4;color:#505d77;">Livraison, installation${c.reprise ? ", reprise de l'ancien lit" : ""}</td><td align="right" style="padding:12px 0;border-top:1px solid #d8e1ee;font-size:17px;font-weight:700;color:#14694a;">Offert</td></tr><tr><td colspan="2" style="padding:12px 0;font-size:18px;font-weight:700;color:${BLEU};border-top:2px solid ${BLEU};">Total TTC</td><td align="right" style="padding:12px 0;font-size:26px;font-weight:700;color:${BLEU};border-top:2px solid ${BLEU};white-space:nowrap;">${eur(c.total)}</td></tr></table>`;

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
type Pas = Parameters<typeof etapes>[1][number];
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
        bandeau: `m-${quoi === "recue" ? "commande" : quoi}`,
        repondre: !!c.email,
        corps:
          conseil("À faire", faire) +
          bouton(lienTel(c.telephone), `Appeler ${qui} : ${esc(beauTel(c.telephone))}`) +
          deuxBoutons(
            ...([
              ...(quoi === "attente"
                ? []
                : [[agenda(`Appeler ${c.nom}`, `${beauTel(c.telephone)}\nCommande ${c.n}, ${eur(c.total)}`, aujourdhui()), "Noter l'appel"]]),
              [carte(`${c.adresse}, ${c.cp} ${c.ville}`), "Voir la carte"],
            ] as [string, string][]),
          ) +
          boite("La commande", articles(c, site)) +
          boite(
            "La livraison",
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
            ),
          ) +
          (env.COMMANDES ? bouton(`${site}/gestion?n=${c.n}`, "Ouvrir la commande") : ""),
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
    chezVous: Pas = [
      "camion",
      "On livre et on installe",
      c.reprise ? "Dans la chambre. On repart avec l'ancien lit et les cartons." : "Dans la chambre. On repart avec les cartons.",
    ],
    date: Pas = ["date", "On choisit la date ensemble", `C'est noté, vous êtes disponible ${disponible(c)}.`],
    bon = pj.length ? petit("Votre bon de commande est en pièce jointe. Gardez-le, il a votre numéro.") : "",
    droits = petit(
      `Vous avez 14 jours après la livraison pour changer d'avis, même si le matelas est déballé. Le retour est à vos frais : ${lien(`${site}/retractation`, "renoncer à la commande")}.${pj.length ? " Le formulaire est aussi en page 2 du bon de commande." : ""}`,
    );
  const t: { bandeau: Parameters<typeof cadre>[0]["bandeau"]; objet: string; titre: string; apercu: string; corps: string } = {
    recue: {
      bandeau: "c-commande" as const,
      objet: "Votre commande est bien reçue",
      titre: `Merci ${prenom(c)} !`,
      apercu: `On vous appelle depuis le ${S.telephone} pour confirmer.`,
      corps:
        p("Votre commande est bien arrivée. Rien n'est débité pour l'instant.") +
        onAppelle(site, c.telephone) +
        inter("Et maintenant ?") +
        etapes(site, [["tel", "On vous appelle", "Pour confirmer la commande et le paiement par carte."], date, chezVous]) +
        suivre +
        boite("Votre commande", articles(c, site)) +
        bon +
        droits,
    },
    payee: {
      bandeau: "c-payee" as const,
      objet: "C'est payé, merci",
      titre: `Merci ${prenom(c)} !`,
      apercu: "Il reste à choisir la date de livraison ensemble.",
      corps:
        p(`On a bien reçu votre paiement de <b>${eur(c.total)}</b>.`) +
        onAppelle(site, c.telephone) +
        inter("Et maintenant ?") +
        etapes(site, [date, chezVous]) +
        suivre +
        boite("Votre commande", articles(c, site)) +
        bon +
        droits,
    },
    jour: {
      bandeau: "c-date" as const,
      objet: q ? `On vient ${dateJour(q.jour)}` : "",
      titre: `Bonjour ${prenom(c)},`,
      apercu: q ? `${dateJour(q.jour)}, ${esc(q.creneau)}` : "",
      corps: q
        ? p(`Voilà ce qu'on a convenu ensemble.`) +
          encadre(
            site,
            "camion",
            "On vient",
            dateJour(q.jour),
            `${esc(q.creneau).replace(/(\d) h/g, "$1\u00a0h")}<br>${esc(c.adresse)}, ${esc(c.cp)} ${esc(c.ville)}`,
          ) +
          bouton(
            agenda("Livraison de ma literie", `${q.creneau}\n${NOM}, ${S.telephone}`, q.jour, `${c.adresse}, ${c.cp} ${c.ville}`),
            "Mettre dans mon agenda",
            true,
          ) +
          inter("Avant qu'on arrive") +
          etapes(site, [
            ["porte", "Soyez là, ou un proche", "Il faut quelqu'un pour nous ouvrir et nous montrer la chambre."],
            ["ok", "Dégagez le passage", "L'entrée, l'escalier et le tour du lit."],
            ...(c.reprise ? ([["lit", "Retirez les draps", "On s'occupe de l'ancien matelas et de l'ancien sommier."]] as Pas[]) : []),
          ]) +
          conseil("Un empêchement ?", `Appelez-nous au ${lien("tel:" + S.telephoneLien, S.telephone)}, on change la date.`) +
          suivre +
          boite("Ce qu'on vous apporte", articles(c, site))
        : "",
    },
    annulee: {
      bandeau: "c-annulee" as const,
      objet: "Votre commande est annulée",
      titre: `Bonjour ${prenom(c)},`,
      apercu: `Commande ${c.n}`,
      corps:
        p(`La commande ${c.n} du ${dateLongue(c.le)} est annulée.${c.paye ? " Le remboursement se fait sur la carte qui a servi à payer." : ""}`) +
        p(`Ce n'est pas ce que vous vouliez ? Appelez-nous au ${lien("tel:" + S.telephoneLien, S.telephone)}.`),
    },
  }[quoi];
  return ok(
    envoyer(env, {
      from: env.CONTACT_FROM,
      to: [c.email],
      reply_to: env.CONTACT_TO,
      subject: `${t.objet} - ${NOM}`,
      attachments: quoi === "annulee" || quoi === "jour" ? [] : pj,
      html: cadre({ bandeau: t.bandeau, titre: t.titre, apercu: t.apercu, corps: t.corps, site }),
    }),
  );
}
