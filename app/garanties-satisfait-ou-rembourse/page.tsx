import Link from "next/link";
import PageService from "@/components/PageService";
import TexteSav from "@/components/TexteSav";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Matelas garantis 2 à 5 ans, sommiers jusqu'à 10 ans, satisfait ou remboursé | Literie Confort Atlantique",
  description:
    "Matelas fabriqués en France, garantis 2 à 5 ans, sommiers jusqu'à 10 ans, essai gratuit satisfait ou remboursé. Livrés et installés gratuitement autour de Nantes.",
  path: "/garanties-satisfait-ou-rembourse",
});

const FAQ = [
  {
    q: "Puis-je essayer un matelas avant de le garder ?",
    a: "Oui, nos matelas premier prix s'essaient 15 jours chez vous. Si le confort ne vous convient pas, on vous rembourse, le retour est à vos frais. Les matelas concernés sont indiqués sur leur fiche.",
  },
  {
    q: "Que couvre la garantie ?",
    a: "Elle couvre les défauts de fabrication du matelas, comme un affaissement anormal ou une couture qui lâche, pendant 2 à 5 ans selon la gamme. Tout est écrit sur le certificat de garantie remis à la livraison.",
  },
  {
    q: "C'est quoi, un sommier adapté ?",
    a: "Un sommier à la taille du matelas, en bon état, qui le porte sur toute sa surface. Le plus simple est de prendre les deux ensemble. Si vous gardez le vôtre, décrivez-le-nous au téléphone et on vous dit s'il convient. La garantie de 5 ans en dépend, pas les 2 ans de la loi.",
  },
  { q: "Où sont fabriqués vos matelas ?", a: "En France." },
  {
    q: "Que faire si j'ai un problème avec mon matelas ?",
    a: "Appelez-nous ou écrivez-nous avec votre certificat de garantie : on vient voir le matelas et on trouve une solution.",
  },
];

export default function Garanties() {
  return (
    <PageService
      nom="Essai et garanties"
      lien="/garanties-satisfait-ou-rembourse"
      titre="Matelas garantis 2 à 5 ans, sommiers jusqu'à 10 ans"
      intro="Acheter un matelas sans magasin, c'est une question de confiance. Alors on s'engage par écrit."
      etapes={[
        {
          titre: "15 jours pour essayer",
          texte:
            "Nos matelas premier prix s'essaient 15 jours chez vous. Si le confort ne vous convient pas, on vous rembourse, le retour est à vos frais. C'est écrit sur la fiche des matelas concernés.",
        },
        {
          titre: "Matelas 2 à 5 ans, sommiers jusqu'à 10 ans",
          texte:
            "Les sommiers Confort et Luxe sont garantis 10 ans, le premier prix 2 ans. Les matelas haut de gamme 5 ans, sur un sommier adapté, et les autres 2 ans. Le certificat remis à la livraison dit ce qui est couvert.",
        },
        { titre: "Fabriqués en France", texte: "Des matériaux contrôlés, une fabrication suivie, et un fabricant qui répond en cas de souci." },
      ]}
      faq={FAQ}
    >
      <p className="etapes-suite">
        Et dans tous les cas, 14 jours pour changer d'avis (retour à vos frais) et 2 ans de garantie par la loi.{" "}
        <Link href="/garantie-legale">Voir la notice officielle</Link>.
      </p>
      <div className="sav">
        <h2>Garanties et service après-vente</h2>
        <TexteSav />
      </div>
    </PageService>
  );
}
