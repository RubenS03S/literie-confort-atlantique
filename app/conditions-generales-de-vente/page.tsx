import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";
import { FilAriane } from "@/components/ui";

export const metadata = meta({ title: "Conditions générales de vente | Literie Confort Atlantique", description: "Conditions générales de vente de Literie Confort Atlantique : commande, paiement, livraison, rétractation, garanties.", path: "/conditions-generales-de-vente" });

// ⚠️ À FAIRE VALIDER : texte de base pour la vente à distance aux particuliers.
// Points à confirmer avec William : délais de livraison, médiateur, exception hygiène (produits descellés).
export default function Cgv() {
  return (
    <>
      <FilAriane items={[{ nom: "Conditions générales de vente", url: "/conditions-generales-de-vente" }]} />
      <section className="texte">
        <h1>Conditions générales de vente</h1>
        <h2>1. Vendeur</h2>
        <p>{SITE.nom}, {SITE.raisonSociale}, SIRET {SITE.siret}, {SITE.adresse.rue}, {SITE.adresse.codePostal} {SITE.adresse.ville}, {SITE.email}.</p>
        <h2>2. Commande</h2>
        <p>La commande se fait sur le site ou par téléphone. Elle est définitive après confirmation par le vendeur et paiement. Les prix sont indiqués en euros, toutes taxes comprises{SITE.tvaNonApplicable ? " (TVA non applicable, article 293 B du CGI)" : ""}.</p>
        <h2>3. Paiement</h2>
        <p>Le paiement se fait par carte bancaire, sur une page de paiement sécurisée ou selon les modalités convenues lors de la confirmation de commande.</p>
        <h2>4. Livraison et installation</h2>
        <p>La livraison, l'installation et la reprise de l'ancienne literie sont gratuites dans un rayon de {SITE.rayonKm} km autour de Nantes. La date est fixée d'un commun accord avec le client. Le client vérifie l'état des produits à la livraison et signale toute anomalie au livreur.</p>
        <h2>5. Droit de rétractation</h2>
        <p>Le client particulier dispose de 14 jours à compter de la livraison pour se rétracter, sans avoir à se justifier, en informant le vendeur par écrit. Les produits sont alors repris dans leur état d'origine et le remboursement intervient dans les 14 jours. Ce droit ne s'applique pas aux biens descellés par le client après la livraison et qui ne peuvent être renvoyés pour des raisons d'hygiène (article L221-28 du Code de la consommation).</p>
        <h2>6. Garanties</h2>
        <p>Les produits bénéficient de la garantie légale de conformité (articles L217-3 et suivants du Code de la consommation) et de la garantie des vices cachés (articles 1641 et suivants du Code civil).</p>
        <p>En plus de ces garanties légales, les matelas bénéficient d'une garantie commerciale de 2 à 5 ans selon la gamme, indiquée sur la fiche du produit. Un certificat de garantie est remis au client à la livraison ; il précise la durée et l'étendue de la garantie.</p>
        <h2>6 bis. Essai « satisfait ou remboursé »</h2>
        <p>Les matelas premier prix indiqués comme tels sur le site peuvent être essayés pendant 15 jours à compter de la livraison. Si le client n'est pas satisfait du confort, il peut en demander le remboursement dans ce délai ; le matelas est alors repris par le vendeur. Cet engagement commercial s'ajoute au droit de rétractation et ne le remplace pas.</p>
        <h2>7. Médiation</h2>
        <p>En cas de litige, le client peut recourir gratuitement au médiateur de la consommation{SITE.mediateur ? ` : ${SITE.mediateur}` : " (coordonnées communiquées sur demande)"}.</p>
      </section>
    </>
  );
}
