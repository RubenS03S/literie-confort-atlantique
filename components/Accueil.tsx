// L'accueil.
import Link from "next/link";
import { SITE } from "@/data/site";
import Chambre from "@/components/boutique/Chambre";
import Vitrine from "@/components/boutique/Vitrine";
import ComposeLit from "@/components/boutique/ComposeLit";
import UnePiece from "@/components/boutique/UnePiece";
import Services from "@/components/boutique/Services";
import Selection from "@/components/boutique/Selection";
import RayonsPhotos from "@/components/boutique/RayonsPhotos";
import QuelleCouette from "@/components/boutique/QuelleCouette";
import GuideMatelas from "@/components/boutique/GuideMatelas";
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
// La livraison en trois maquettes : ce que le client veut savoir avant d'acheter un matelas en ligne.
const JOUR = [
  { i: "camion", h: "/livraison-installation-gratuite", t: "On fixe le jour ensemble", d: "Vous choisissez sur le site ou au téléphone. On vous appelle pour le créneau qui vous arrange." },
  { i: "escalier", h: "/livraison-installation-gratuite", t: "On monte tout", d: "Le matelas et le sommier, même à l'étage. Vous n'avez rien à porter." },
  { i: "chambre", h: "/reprise-ancienne-literie", t: "On repart avec l'ancien", d: "Le lit est installé dans la chambre. Les emballages et l'ancienne literie partent avec nous." },
];
const Texte = () => (
  <section className="pl jour" id="livraison"><div className="in">
    <h2>Comment ça se passe ?</h2>
    <ol className="jour-l">{JOUR.map((x) => <li key={x.i}><Link href={x.h}><img src={`/guides/${x.i}.webp`} alt="" width={1300} height={1040} loading="lazy" /><strong>{x.t}</strong></Link><span>{x.d}</span></li>)}</ol>
    <div className="jour-t">
      <h2>Un magasin de literie à Nantes, sans le magasin</h2>
      <div>
        <p>Pas de vitrine, pas de frais de boutique : on vend la literie en direct et on vous la livre. Résultat, vous payez le juste prix, et vous n'avez ni à vous déplacer, ni à porter un matelas, ni à vous débarrasser de l'ancien.</p>
        <p>Vous hésitez entre mousse, mémoire de forme, ressorts ou latex ? Appelez-nous ou laissez votre numéro : on vous pose quelques questions simples sur votre sommeil et on vous conseille le bon modèle, sans pousser au plus cher.</p>
      </div>
    </div>
  </div></section>
);

export default function Accueil() {
  return <><Chambre /><Services /><ComposeLit /><Vitrine /><Selection /><UnePiece /><QuelleCouette /><FauteuilPositions /><GuideMatelas /><RayonsPhotos /><Garanties /><Avis /><Zone /><Texte /><Questions faq={FAQ} /><Rappel /></>;
}
