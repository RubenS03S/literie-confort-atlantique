// Les e-mails qui ne sont pas des commandes : un rappel, un message, une demande de prix, une rétractation.
// À chaque fois deux e-mails : un pour la boutique (quoi faire, et le bouton pour appeler), un pour le client s'il a laissé son adresse.
import { PRODUITS } from "../data/catalogue";
import { enCm } from "./bon";
import { article, beauTel, bouton, cadre, envoyer, esc, etapes, inter, lienTel, ligne, lignes, NOM, onAppelle, p, petit, quand, type Env } from "./courriel";

export type Message = {
  prix: boolean;
  nom: string;
  tel: string;
  mail: string;
  produit: string;
  taille: string;
  adresse: string;
  reprise: string;
  texte: string;
  /** la page du site d'où vient la demande */ page: string;
};
const ok = (x: Promise<Response>) => x.then((r) => r.ok).catch(() => false);
const premier = (n: string) => esc(n.trim().split(/\s+/)[0] || "");
/** « /literie-angers » devient « literie angers » : la boutique sait ce que le client regardait. */
export const pageDe = (referer: string | null) => {
  try {
    const c = decodeURIComponent(new URL(referer || "").pathname).replace(/\.html$/, "");
    const slug = c.split("/").pop() || "";
    return c === "/" ? "Accueil" : PRODUITS.find((x) => x.slug === slug)?.nom || (slug[0].toUpperCase() + slug.slice(1)).replace(/-/g, " ");
  } catch {
    return "";
  }
};
const lui = (m: Message) => (premier(m.nom) ? premier(m.nom) : "Un client");
/** Ce que le client veut, sans la phrase toute faite que le site ajoute. */
const sujet = (t: string) =>
  t.replace(/^Demande de rappel depuis le site( : )?/, "").replace(/^Demande de prix depuis « Composez votre lit » : /, "Son lit : ");
const vignette = (m: Message, site: string) => {
  const x = PRODUITS.find((y) => y.slug === m.produit);
  return x
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px;">${article(site, x.slug, x.nom, m.taille ? esc(enCm(m.taille)) : "")}</table>`
    : "";
};

export function messageMaison(m: Message, env: Env, site: string) {
  const veut = sujet(m.texte),
    rappel = !m.prix && veut !== m.texte,
    lit = veut.startsWith("Son lit"),
    titre = m.prix || lit ? `${lui(m)} attend votre prix` : rappel || !veut ? `${lui(m)} veut être rappelé` : `${lui(m)} vous a écrit`;
  return ok(
    envoyer(env, {
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: m.mail || undefined,
      // le numéro est dans l'objet : on peut rappeler depuis la notification, sans ouvrir l'e-mail
      subject: `${m.prix || lit ? "🏷️ Prix à donner" : rappel || !veut ? "📞 À rappeler" : "✉️ Message"} : ${m.nom.trim() || "client"}, ${beauTel(m.tel).replace(/\u00a0/g, " ")}`,
      html: cadre({
        titre,
        apercu: esc((veut || m.page || "Demande depuis le site").slice(0, 120)),
        site,
        maison: true,
        repondre: !!m.mail,
        corps:
          bouton(lienTel(m.tel), `Appeler ${premier(m.nom) || "ce numéro"} : ${esc(beauTel(m.tel))}`) +
          vignette(m, site) +
          lignes(
            ligne(rappel ? "Au sujet de" : m.prix ? "Ses précisions" : "Son message", esc(veut)),
            ligne("Produit", m.prix && !m.produit ? "Pas encore choisi, il veut un conseil" : ""),
            ligne("Livraison", esc(m.adresse)),
            ligne("Ancien lit", m.reprise ? (m.reprise === "non" ? "Le client le garde" : "À reprendre") : ""),
            ligne("E-mail", esc(m.mail)),
            ligne("Page du site", m.prix ? "" : esc(m.page)),
            ligne("Reçu le", quand()),
          ) +
          (m.mail ? petit("Le client a reçu un e-mail : il sait que vous l'appelez, et depuis quel numéro.") : ""),
      }),
    }),
  );
}

export function messageClient(m: Message, env: Env, site: string) {
  const veut = sujet(m.texte),
    b = premier(m.nom) ? `Bonjour ${premier(m.nom)}, ` : "Bonjour, ";
  return ok(
    envoyer(env, {
      from: env.CONTACT_FROM,
      to: [m.mail],
      reply_to: env.CONTACT_TO,
      subject: `${m.prix ? "On prépare votre prix" : "Votre message est bien arrivé"} - ${NOM}`,
      html: cadre({
        titre: m.prix ? "On prépare votre prix" : "Votre message est bien arrivé",
        apercu: "On vous rappelle rapidement. Voilà depuis quel numéro.",
        site,
        corps:
          p(b + (m.prix ? "votre demande est bien arrivée. Elle ne vous engage à rien." : "merci pour votre message. On vous rappelle rapidement.")) +
          onAppelle(m.tel) +
          (m.prix ? inter("Votre demande") + vignette(m, site) : "") +
          lignes(ligne(m.prix ? "Vos précisions" : "Vous nous avez écrit", esc(veut)), ligne("Livraison", esc(m.adresse))) +
          (m.prix
            ? inter("Et maintenant ?") +
              etapes([
                ["On vous donne le prix", "Au téléphone, livraison et installation comprises."],
                ["Ça vous va ?", "On note la commande et on choisit la date ensemble."],
                [
                  "On livre et on installe",
                  m.reprise === "non" ? "Dans la chambre. On repart avec les cartons." : "Dans la chambre. On repart avec l'ancien lit et les cartons.",
                ],
              ])
            : "") +
          petit("Le numéro n'est pas le bon ? Répondez simplement à cet e-mail."),
      }),
    }),
  );
}

/** Rétractation : l'accusé de réception du client est obligatoire, avec la date, l'heure et ce qu'il a déclaré. */
export async function retractation(d: { nom: string; commande: string; produits: string; mail: string; le: string }, env: Env, site: string) {
  const detail = lignes(
    ligne("Client", esc(d.nom)),
    ligne("Commande", esc(d.commande)),
    ligne("À rendre", esc(d.produits || "Toute la commande")),
    ligne("Demande reçue le", d.le),
    ligne("E-mail", esc(d.mail)),
  );
  const client = await ok(
    envoyer(env, {
      from: env.CONTACT_FROM,
      to: [d.mail],
      reply_to: env.CONTACT_TO,
      subject: `Accusé de réception de votre rétractation - ${NOM}`,
      html: cadre({
        titre: "Votre demande est enregistrée",
        apercu: `Reçue le ${d.le}. Gardez cet e-mail.`,
        site,
        corps:
          p(`Bonjour ${premier(d.nom)}, on a bien reçu votre rétractation. <b>Gardez cet e-mail : il prouve la date de votre demande.</b>`) +
          detail +
          p("On vous appelle pour organiser le retour."),
      }),
    }),
  );
  const maison = await ok(
    envoyer(env, {
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: d.mail,
      subject: `↩️ Rétractation : ${d.nom}, ${d.commande}`,
      html: cadre({
        titre: `${premier(d.nom)} renonce à sa commande`,
        apercu: esc(`${d.commande}, ${d.produits || "toute la commande"}`),
        site,
        maison: true,
        repondre: true,
        corps:
          p(
            "<b>À faire :</b> appelez le client pour organiser le retour. Vous avez 14 jours pour rembourser, à compter de cette demande. Vous pouvez attendre d'avoir récupéré la literie.",
          ) +
          detail +
          petit(
            client
              ? "Le client a déjà reçu son accusé de réception."
              : "Attention : l'accusé de réception du client n'est pas parti. Envoyez-lui un e-mail pour confirmer la date.",
          ),
      }),
    }),
  );
  return client && maison;
}
