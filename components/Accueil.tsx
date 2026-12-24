// L'accueil, dans l'ordre : la chambre et les catégories, les deux matelas, ce qui est compris, le reste du lit,
// « Composez votre lit », les fauteuils, la livraison, les questions. Chaque produit n'apparaît qu'une fois.
import Link from "next/link";
import { SITE } from "@/data/site";
import { CARTE_VILLES } from "@/lib/carte";
import { fr } from "@/lib/typo";
import LesMatelas from "./Affiche";
import Avantages from "./Avantages";
import CommentCaSePasse from "./CommentCaSePasse";
import Grille from "./Grille";
import Questions from "./Questions";
import Rappel from "./Rappel";
import Rayons from "./Rayons";
import Zone from "./Zone";
import ComposeLit from "./boutique/ComposeLit";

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
    a: "Oui, nos matelas premier prix s'essaient 15 jours chez vous : satisfait ou remboursé. Nos matelas sont fabriqués en France et garantis de 2 à 5 ans, avec un certificat de garantie remis à la livraison.",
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
      <section className="haut">
        <picture>
          <source
            media="(min-width: 620px)"
            srcSet="/accueil/ordinateur-m.webp 1500w, /accueil/ordinateur.webp 2600w"
            sizes="100vw"
            width={2600}
            height={1252}
          />
          <img
            src="/accueil/telephone.webp"
            srcSet="/accueil/telephone-m.webp 800w, /accueil/telephone.webp 1290w"
            sizes="100vw"
            alt="Une chambre bleue au soleil, un lit fait avec des oreillers et un fauteuil releveur"
            width={1290}
            height={1592}
            fetchPriority="high"
          />
        </picture>
        <div className="in haut-texte">
          <h1>{fr("Literie à Nantes : matelas et sommiers livrés et installés chez vous")}</h1>
          <Link href="/matelas" className="bouton bouton-or">
            Voir les matelas
          </Link>
        </div>
      </section>
      <Rayons accueil />

      <section className="nos-matelas" aria-labelledby="nos-matelas">
        <h2 id="nos-matelas" className="in">
          Nos matelas
        </h2>
        <LesMatelas />
      </section>
      <Avantages codePostal={false} />

      <Grille titre="Sommier, surmatelas, oreiller" produits={["sommier", "surmatelas-royal-palace", "oreiller-confort"]} grand="sommier" sansTailles />
      <ComposeLit />
      <Grille titre="Nos fauteuils releveurs" produits={["fauteuil-relax-paris", "fauteuil-relax-bordeaux"]} sansTailles />

      <Zone villes={CARTE_VILLES} />
      <CommentCaSePasse />
      <Questions faq={FAQ} />

      <section className="bloc sans-magasin" aria-labelledby="sans-magasin">
        <div className="in">
          <h2 id="sans-magasin">Un magasin de literie à Nantes, sans le magasin</h2>
          <div className="deux-colonnes">
            <p>
              {fr("Pas de vitrine, pas de frais de boutique :")} on vend la literie en direct et on vous la livre. Vous payez le juste prix, et vous n'avez ni à
              vous déplacer, ni à porter un matelas, ni à vous débarrasser de l'ancien.
            </p>
            <p>
              {fr("Vous hésitez entre mousse, mémoire de forme, ressorts ou latex ?")} On vous pose quelques questions simples sur votre sommeil et on vous
              conseille le bon modèle, sans pousser au plus cher.
            </p>
          </div>
        </div>
      </section>

      <Rappel />
    </>
  );
}
