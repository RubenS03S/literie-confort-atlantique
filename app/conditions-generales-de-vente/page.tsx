import Link from "next/link";
import EncadreGaranties from "@/components/EncadreGaranties";
import Legal from "@/components/Legal";
import TexteSav from "@/components/TexteSav";
import { ACompleter } from "@/components/ui";
import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Conditions générales de vente | Literie Confort Atlantique",
  description: "Conditions générales de vente de Literie Confort Atlantique : commande, prix, paiement, livraison, rétractation, garanties, médiation.",
  path: "/conditions-generales-de-vente",
});

// Texte de base pour la vente à distance à des particuliers, à faire relire avant l'ouverture.
// Les informations qui manquent se remplissent dans data/site.ts (mediateur, retours, repMeubles).
export default function Cgv() {
  return (
    <Legal titre="Conditions générales de vente" lien="/conditions-generales-de-vente">
      <p>
        Elles s'appliquent à toutes les ventes faites sur ce site ou par téléphone à un particulier. Vous les acceptez en cochant la case avant de commander, et
        vous les recevez avec votre confirmation.
      </p>

      <h2>1. Le vendeur</h2>
      <p>
        {SITE.raisonSociale}, nom commercial {SITE.nom}, SIRET {SITE.siret}, {SITE.adresse.rue}, {SITE.adresse.codePostal} {SITE.adresse.ville}. Téléphone :{" "}
        {SITE.telephone}. E-mail : {SITE.email}.
      </p>

      <h2>2. Les produits</h2>
      <p>
        Chaque produit est décrit sur sa fiche : matière, tailles, couleurs, garantie. Les photos le montrent aussi fidèlement que possible, mais la couleur
        peut un peu changer d'un écran à l'autre. Si un produit commandé n'est plus disponible, on vous prévient et on vous rembourse sous 14 jours, sauf si
        vous préférez attendre ou choisir un autre produit.
      </p>

      <h2>3. Les prix</h2>
      <p>
        Les prix sont en euros, toutes taxes comprises{SITE.tvaNonApplicable ? " (TVA non applicable, article 293 B du Code général des impôts)" : ""}. Ils
        comprennent la livraison, l'installation et la reprise de l'ancienne literie dans la zone livrée. L'éco-participation est comprise et indiquée à côté du
        prix quand elle s'applique. Le prix à payer est celui affiché au moment de votre commande.
      </p>
      <p>Identifiant unique « éléments d'ameublement » : {SITE.repMeubles || <ACompleter>numéro donné par l'éco-organisme ou le fournisseur</ACompleter>}</p>

      <h2>4. La commande</h2>
      <p>
        Vous mettez vos produits dans le panier, vous vérifiez la commande et vous pouvez la corriger, vous donnez votre adresse, puis vous confirmez avec le
        bouton qui rappelle que la commande vous oblige à payer. Vous recevez tout de suite un e-mail avec votre bon de commande et ces conditions : gardez-le.
      </p>
      <p>
        La vente est conclue quand vous recevez cette confirmation. Le contrat est en français. On garde les commandes de 120 € et plus pendant 10 ans, et on
        vous en donne une copie si vous la demandez.
      </p>

      <h2>5. Le paiement</h2>
      <p>
        {SITE.paiementEnLigne
          ? "Vous payez par carte bancaire, sur la page sécurisée de myPOS. Votre carte est débitée au moment de la commande. Le site ne voit jamais votre numéro de carte."
          : "On vous appelle pour confirmer la commande, puis vous réglez par carte bancaire."}
      </p>

      <h2>6. La livraison et l'installation</h2>
      <p>
        On livre à {SITE.rayonKm} km autour de Nantes. La livraison, l'installation dans la pièce de votre choix et la reprise de l'ancienne literie sont
        gratuites.
      </p>
      <p>
        Les jours que vous indiquez à la commande disent quand vous êtes chez vous en général : ce n'est pas encore un rendez-vous. On vous appelle pour fixer
        la date ensemble. Sans autre accord entre nous, on vous livre au plus tard 30 jours après votre commande. Si ce délai n'est pas tenu, vous pouvez nous
        demander de livrer dans un délai supplémentaire raisonnable, puis annuler la commande si ce n'est toujours pas fait. On vous rembourse alors tout, sous
        14 jours.
      </p>
      <p>
        Le jour de la livraison, regardez vos produits avec nous et dites-nous tout de suite ce qui ne va pas. Même si vous ne remarquez rien ce jour-là, vous
        gardez toutes vos garanties.
      </p>

      <h2>7. Changer d'avis : 14 jours</h2>
      <p>
        Vous avez 14 jours après la livraison pour renoncer à votre achat, sans donner de raison. Le plus simple :{" "}
        <Link href="/retractation">renoncer à une commande ici</Link>. Vous recevez aussitôt un accusé de réception par e-mail. Vous pouvez aussi nous écrire
        par e-mail ou par courrier, avec le formulaire en bas de cette page ou avec vos mots.
      </p>
      <p>
        Vous pouvez déballer et essayer le matelas : retirer son film de protection ne vous fait pas perdre ce droit. Prenez-en soin : si le produit revient
        abîmé par autre chose qu'un essai normal, on peut réduire le remboursement.
      </p>
      <p>
        On convient avec vous du retour, au plus tard 14 jours après votre décision. {SITE.retours || <ACompleter>qui paie le retour, et combien</ACompleter>}
      </p>
      <p>
        On vous rembourse tout ce que vous avez payé, dans les 14 jours après votre décision, avec le même moyen de paiement. On peut attendre d'avoir récupéré
        le produit pour le faire.
      </p>

      <h2>8. L'essai de 15 jours</h2>
      <p>
        Les matelas marqués « 15 jours pour l'essayer » peuvent être essayés 15 jours chez vous après la livraison. S'il ne vous convient pas, vous nous le
        rendez, à vos frais, et on vous rembourse. Cet engagement s'ajoute au droit de changer d'avis, il ne le remplace pas.
      </p>

      <h2>9. Garanties et service après-vente</h2>
      <p>
        Le vendeur répond des défauts de conformité et des vices cachés, à l'adresse et au téléphone indiqués en haut de cette page.{" "}
        <Link href="/garantie-legale">Voir la notice officielle</Link>.
      </p>
      <EncadreGaranties />
      <p>
        En plus, sans supplément : nos sommiers sont garantis de 2 à 10 ans, et nos matelas de 2 à 5 ans, selon la gamme. La durée est sur la fiche de chaque
        produit. La garantie de 5 ans vaut pour un matelas posé sur un sommier adapté, à sa taille et en bon état. Sa durée, ce qu'elle couvre et la façon de
        s'en servir sont écrits sur le certificat remis à la livraison. Elle s'ajoute aux garanties de la loi, qui s'appliquent dans tous les cas.
      </p>
      <TexteSav />

      <h2>10. Vos données</h2>
      <p>
        On s'en sert pour votre commande, votre livraison et vos demandes. Le détail est sur la page <Link href="/confidentialite">Confidentialité</Link>.
      </p>

      <h2>11. En cas de désaccord</h2>
      <p>
        Appelez-nous ou écrivez-nous d'abord, on cherche une solution avec vous. Si on n'en trouve pas, vous pouvez saisir gratuitement le médiateur de la
        consommation, dans l'année qui suit votre réclamation écrite : {SITE.mediateur || <ACompleter>nom, adresse et site du médiateur</ACompleter>}.
      </p>
      <p>Ces conditions suivent la loi française. Vous pouvez aussi aller devant le tribunal, celui de votre domicile ou celui du lieu de livraison.</p>

      <h2>Formulaire de rétractation</h2>
      <p>À recopier et à nous envoyer, seulement si vous voulez renoncer à votre achat.</p>
      <div className="encadre">
        <p>
          À l'attention de {SITE.nom}, {SITE.adresse.rue}, {SITE.adresse.codePostal} {SITE.adresse.ville}, {SITE.email} :
        </p>
        <p>Je vous notifie par la présente ma rétractation du contrat portant sur la vente du bien ci-dessous :</p>
        <p>Commandé le / reçu le :</p>
        <p>Nom du consommateur :</p>
        <p>Adresse du consommateur :</p>
        <p>Signature du consommateur (uniquement en cas de notification du présent formulaire sur papier) :</p>
        <p>Date :</p>
      </div>
    </Legal>
  );
}
