import Link from "next/link";
import PageService from "@/components/PageService";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Matelas français garantis 2 à 5 ans, satisfait ou remboursé | Literie Confort Atlantique",
  description:
    "Matelas fabriqués en France, garantis 2 à 5 ans avec certificat de garantie, essai gratuit satisfait ou remboursé. Livrés et installés gratuitement autour de Nantes.",
  path: "/garanties-satisfait-ou-rembourse",
});

const FAQ = [
  {
    q: "Puis-je essayer un matelas avant de le garder ?",
    a: "Oui, nos matelas premier prix s'essaient 15 jours chez vous. Si le confort ne vous convient pas, on vous rembourse. Les matelas concernés sont indiqués sur leur fiche.",
  },
  {
    q: "Que couvre la garantie ?",
    a: "Elle couvre les défauts de fabrication du matelas, comme un affaissement anormal ou une couture qui lâche, pendant 2 à 5 ans selon la gamme. Tout est écrit sur le certificat de garantie remis à la livraison.",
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
      titre="Matelas français, garantis 2 à 5 ans, satisfait ou remboursé"
      intro="Acheter un matelas sans magasin, c'est une question de confiance. Alors on s'engage par écrit."
      etapes={[
        {
          titre: "15 jours pour essayer",
          texte:
            "Nos matelas premier prix s'essaient 15 jours chez vous. Si le confort ne vous convient pas, on vous rembourse. C'est écrit sur la fiche des matelas concernés.",
        },
        {
          titre: "Garantis de 2 à 5 ans",
          texte:
            "La durée dépend de la gamme. Le jour de la livraison, on vous remet un certificat : la durée et ce qui est couvert y sont écrits noir sur blanc.",
        },
        { titre: "Fabriqués en France", texte: "Des matériaux contrôlés, une fabrication suivie, et un fabricant qui répond en cas de souci." },
      ]}
      faq={FAQ}
    >
      <p className="etapes-suite">
        Et dans tous les cas, 14 jours pour changer d'avis et 2 ans de garantie par la loi. <Link href="/garantie-legale">Voir la notice officielle</Link>.
      </p>
    </PageService>
  );
}
