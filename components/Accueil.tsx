// L'accueil.
import { SITE } from "@/data/site";
import Couverture from "@/components/noble/Couverture";
import Tarif from "@/components/noble/Tarif";
import LaMaison from "@/components/noble/LaMaison";
import Chambre from "@/components/boutique/Chambre";
import ComposeLit from "@/components/boutique/ComposeLit";
import FauteuilPositions from "@/components/boutique/FauteuilPositions";
import Garanties from "@/components/boutique/Garanties";
import Avis from "@/components/boutique/Avis";
import Zone from "@/components/boutique/Zone";
import Questions from "@/components/boutique/Questions";
import Rappel from "@/components/boutique/Rappel";

const FAQ = [
  { q: "Où livrez-vous ?", a: "Partout dans un rayon de 100 km autour de Nantes : la métropole, l'estuaire jusqu'à Saint-Nazaire, la côte, le vignoble, le Choletais, Angers et la Vendée jusqu'à La Roche-sur-Yon." },
  { q: "La livraison est-elle vraiment gratuite ?", a: "Oui. La livraison, l'installation dans la chambre et la reprise de votre ancienne literie sont gratuites." },
  { q: "Depuis quand vendez-vous de la literie ?", a: "Nos premiers matelas ont été vendus en 2001. Aujourd'hui on vend en direct, sans magasin, pour garder les prix bas." },
  { q: "Avez-vous un magasin ?", a: "Nous vendons en direct, sans magasin : c'est ce qui nous permet de garder des prix bas. On vous conseille au téléphone et on vous livre à domicile." },
  { q: "Puis-je essayer le matelas ?", a: "Oui, nos matelas premier prix s'essaient 15 jours chez vous : satisfait ou remboursé. Nos matelas sont fabriqués en France et garantis de 2 à 5 ans, avec un certificat de garantie remis à la livraison." },
  { q: "Comment commander ?", a: "Choisissez votre produit et votre taille sur le site, ou appelez-nous. On vous rappelle pour fixer le jour de livraison." },
  { q: "Comment payer ?", a: SITE.paiementEnLigne ? "Par carte bancaire en ligne, sur une page de paiement sécurisée." : "On vous rappelle pour confirmer votre commande et le paiement par carte, avant la livraison." },
];
export default function Accueil() {
  return <><Couverture /><Tarif /><Chambre titre="Tout pour votre chambre" /><LaMaison /><ComposeLit /><FauteuilPositions /><Garanties /><Avis /><Zone /><Questions faq={FAQ} /><Rappel /></>;
}
