// L'accueil, dans l'ordre : la vitrine (tout ce qui se vend, un article à la fois), les quatre promesses, le catalogue du lit
// et de quoi nous joindre, « Composez votre lit », les deux fauteuils en grand, la livraison, qui sommes-nous, les questions.
import { SITE } from "@/data/site";
import { CARTE_VILLES } from "@/lib/carte";
import CommentCaSePasse from "./CommentCaSePasse";
import Fauteuils from "./Fauteuils";
import Grille from "./Grille";
import QuiSommesNous from "./QuiSommesNous";
import OffreEnsemble from "./OffreEnsemble";
import Promesses from "./Promesses";
import Questions from "./Questions";
import Vitrine from "./Vitrine";
import Zone from "./Zone";
import ComposeLit from "./boutique/ComposeLit";

const POUR_LE_LIT = [
  "matelas-mousse-21-cm",
  "matelas-confort-25-cm",
  "matelas-premium-special-dos",
  "matelas-latex",
  "matelas-grand-luxe-30-cm",
  "matelas-terre-d-origine",
  "sommier-cadre-a-lattes",
  "sommier",
  "sommier-luxe",
  "surmatelas-royal-palace",
  "oreiller-confort",
];

const FAQ = [
  {
    q: "Où livrez-vous ?",
    a: "Partout dans un rayon de 100 km autour de Nantes : la métropole, l'estuaire jusqu'à Saint-Nazaire, la côte, le vignoble, le Choletais, Angers et la Vendée jusqu'à La Roche-sur-Yon.",
  },
  {
    q: "La livraison est-elle vraiment gratuite ?",
    a: "Oui. La livraison, l'installation dans la chambre et la reprise de votre ancienne literie sont gratuites.",
  },
  {
    q: "Quand est-ce que je suis livré ?",
    a: "À la commande, vous nous dites les jours où vous êtes chez vous en général. On vous appelle ensuite pour fixer la date ensemble.",
  },
  {
    q: "Puis-je essayer le matelas ?",
    a: "Oui, nos matelas premier prix s'essaient 15 jours chez vous : satisfait ou remboursé, seul le retour est à vos frais. Nos matelas sont fabriqués en France et garantis de 2 à 5 ans, les sommiers jusqu'à 10 ans, avec un certificat de garantie remis à la livraison.",
  },
  {
    q: "Comment payer ?",
    a: SITE.paiementEnLigne
      ? "Par carte bancaire en ligne, sur une page de paiement sécurisée."
      : "On vous rappelle pour confirmer votre commande et le paiement par carte, avant la livraison.",
  },
  {
    q: "Avez-vous un magasin ?",
    a: "Nous vendons en direct, sans magasin : c'est ce qui nous permet de garder des prix bas. On vous conseille au téléphone et on vous livre à domicile. Nos premiers matelas ont été vendus en 2001.",
  },
];

export default function Accueil() {
  return (
    <>
      <Vitrine />
      <Promesses />
      <OffreEnsemble />
      <Grille titre="Tout pour votre lit" produits={POUR_LE_LIT} litComplet vague />
      <ComposeLit />
      <Fauteuils />
      <Zone villes={CARTE_VILLES} />
      <CommentCaSePasse />
      <QuiSommesNous />
      <Questions faq={FAQ} fin />
    </>
  );
}
