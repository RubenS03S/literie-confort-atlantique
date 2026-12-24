import Link from "next/link";
import Legal from "@/components/Legal";
import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Confidentialité | Literie Confort Atlantique",
  description: "Ce que Literie Confort Atlantique fait de vos données : commandes, livraison, durée de conservation, vos droits.",
  path: "/confidentialite",
});

const USAGES = [
  {
    quoi: "Votre commande et sa livraison",
    donnees: "Nom, téléphone, e-mail, adresse, étage, jours où vous êtes disponible, produits commandés.",
    pourquoi: "C'est nécessaire pour vous vendre et vous livrer (le contrat).",
    duree: "2 ans sur la page de suivi. Le bon de commande et la facture : 10 ans, la loi l'impose.",
  },
  {
    quoi: "Votre message ou votre demande de rappel",
    donnees: "Prénom, téléphone, et ce que vous écrivez.",
    pourquoi: "Pour vous répondre, à votre demande.",
    duree: "3 ans après notre dernier échange.",
  },
  {
    quoi: "Votre droit de renoncer à une commande",
    donnees: "Nom, e-mail, numéro de commande.",
    pourquoi: "La loi nous oblige à vous répondre et à garder la preuve.",
    duree: "5 ans.",
  },
  {
    quoi: "Les visites du site et nos annonces",
    donnees: "Pages vues, type d'appareil, annonce d'où vous venez.",
    pourquoi: "Seulement si vous acceptez.",
    duree: "13 mois au plus.",
  },
];

export default function Confidentialite() {
  return (
    <Legal titre="Confidentialité" lien="/confidentialite">
      <p className="chapo">On garde ce qu'il faut pour vous livrer et vous répondre. On ne vend rien à personne, et on ne vous démarche pas.</p>

      <h2>Qui s'en occupe</h2>
      <p>
        {SITE.raisonSociale}, {SITE.adresse.rue}, {SITE.adresse.codePostal} {SITE.adresse.ville}. Pour toute question sur vos données :{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>

      <h2>Ce qu'on garde, pourquoi, combien de temps</h2>
      <ul className="fiches">
        {USAGES.map((u) => (
          <li key={u.quoi}>
            <h3>{u.quoi}</h3>
            <dl>
              <dt>Données</dt>
              <dd>{u.donnees}</dd>
              <dt>Pourquoi</dt>
              <dd>{u.pourquoi}</dd>
              <dt>Durée</dt>
              <dd>{u.duree}</dd>
            </dl>
          </li>
        ))}
      </ul>
      <p>Pendant que vous commandez, ce que vous écrivez reste dans votre navigateur et s'efface quand vous fermez la page.</p>

      <h2>Qui d'autre les voit</h2>
      <p>Seulement les entreprises qui font marcher le site, et seulement pour ça :</p>
      <ul>
        <li>Cloudflare : héberge le site et garde les commandes.</li>
        <li>Resend : envoie les e-mails de confirmation.</li>
        <li>myPOS : encaisse les paiements par carte. Votre numéro de carte ne passe jamais par notre site.</li>
        <li>L'IGN, service public : propose les adresses pendant que vous écrivez la vôtre.</li>
        <li>Google : compte les visites et suit nos annonces, seulement avec votre accord.</li>
      </ul>
      <p>
        Cloudflare, Resend et Google sont des entreprises américaines : une partie des données peut être traitée aux États-Unis, dans le cadre prévu par l'Union
        européenne (accord sur la protection des données ou contrats types).
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez demander à voir vos données, les corriger, les faire effacer, en recevoir une copie, ou vous opposer à leur usage. Écrivez à{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, on vous répond sous un mois. Si la réponse ne vous convient pas, vous pouvez saisir la CNIL
        (cnil.fr).
      </p>
      <p>
        Pour les cookies, tout est sur <Link href="/cookies">la page Cookies</Link>.
      </p>
    </Legal>
  );
}
