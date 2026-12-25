import Link from "next/link";
import CodePostal from "@/components/CodePostal";
import PageService from "@/components/PageService";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Livraison et installation de literie gratuites à Nantes | Literie Confort Atlantique",
  description: "Livraison de matelas et sommiers gratuite à 100 km autour de Nantes, installation dans la chambre et reprise de l'ancienne literie offertes.",
  path: "/livraison-installation-gratuite",
});

const FAQ = [
  {
    q: "Jusqu'où livrez-vous gratuitement ?",
    a: "Dans un rayon de 100 km autour de Nantes : Loire-Atlantique, Choletais, Angers et Vendée jusqu'à La Roche-sur-Yon.",
  },
  {
    q: "Est-ce que je choisis ma date sur le site ?",
    a: "Non, on la fixe ensemble au téléphone. Sur le site, vous dites seulement vos jours en général, par exemple le mardi ou le samedi. Sauf accord entre nous, on vous livre au plus tard 30 jours après la commande.",
  },
  { q: "Montez-vous le matelas à l'étage ?", a: "Oui, on porte la literie jusqu'à la chambre, même sans ascenseur. Prévenez-nous si l'escalier est étroit." },
  { q: "Combien de temps dure l'installation ?", a: "En général moins d'une demi-heure pour un matelas et un sommier." },
];

export default function Livraison() {
  return (
    <PageService
      nom="Livraison et installation"
      lien="/livraison-installation-gratuite"
      titre="Livraison et installation de votre literie, gratuites"
      intro="On ne vous laisse pas un carton sur le trottoir : on livre, on porte, on installe, et on repart avec l'ancienne literie."
      etapes={[
        {
          img: "vieux-lit",
          alt: "Une chambre avec un vieux lit au matelas creusé",
          titre: "On fixe la date ensemble",
          texte:
            "À la commande, vous dites les jours où vous êtes chez vous en général. On vous appelle pour choisir la date avec vous. Le jour J, on vous prévient avant d'arriver.",
        },
        {
          img: "lit-neuf",
          alt: "Le nouveau matelas sur son sommier, dans la même chambre",
          titre: "On installe tout dans la chambre",
          texte: "On monte la literie à l'étage, on assemble le sommier, on pose le matelas et on emporte les emballages.",
        },
        {
          img: "vieux-matelas",
          alt: "Le vieux matelas, sanglé debout sur un diable",
          titre: "On repart avec l'ancienne",
          texte: (
            <>
              On la reprend gratuitement le jour même. <Link href="/reprise-ancienne-literie">Tout savoir sur la reprise</Link>.
            </>
          ),
        },
      ]}
      faq={FAQ}
    >
      <CodePostal grand />
    </PageService>
  );
}
