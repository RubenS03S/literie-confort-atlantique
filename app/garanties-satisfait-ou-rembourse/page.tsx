import { meta } from "@/lib/seo";
import { FilAriane, Faq, Appel, Engagements } from "@/components/ui";

export const metadata = meta({
  title: "Matelas français garantis 2 à 5 ans, satisfait ou remboursé | Literie Confort Atlantique",
  description:
    "Matelas fabriqués en France, garantis 2 à 5 ans avec certificat de garantie, essai gratuit satisfait ou remboursé. Livrés et installés gratuitement autour de Nantes.",
  path: "/garanties-satisfait-ou-rembourse",
});

const FAQ = [
  { q: "Puis-je essayer un matelas avant de le garder ?", a: "Oui, plusieurs gammes de matelas peuvent être essayées gratuitement chez vous. Si le confort ne vous convient pas, on vous rembourse. Les gammes concernées sont indiquées sur chaque fiche produit." },
  { q: "Que couvre la garantie ?", a: "Elle couvre les défauts de fabrication du matelas, comme un affaissement anormal ou une couture qui lâche, pendant 2 à 5 ans selon la gamme. Tout est écrit sur le certificat de garantie remis à la livraison." },
  { q: "Où sont fabriqués vos matelas ?", a: "En France." },
  { q: "Que faire si j'ai un problème avec mon matelas ?", a: "Appelez-nous ou écrivez-nous avec votre certificat de garantie : on vient voir le matelas et on trouve une solution." },
];

export default function Garanties() {
  return (
    <>
      <FilAriane items={[{ nom: "Garanties", url: "/garanties-satisfait-ou-rembourse" }]} />
      <header className="entete-page">
        <h1>Matelas français, garantis 2 à 5 ans, satisfait ou remboursé</h1>
        <p className="intro">Acheter un matelas sans magasin, c'est une question de confiance. Alors on s'engage par écrit.</p>
        <Appel />
      </header>
      <section className="texte">
        <h2>Fabriqués en France</h2>
        <p>Nos matelas sont fabriqués en France. Des matériaux contrôlés, une fabrication suivie, et un fabricant qui répond en cas de souci.</p>
        <h2>Une garantie de 2 à 5 ans, avec un vrai certificat</h2>
        <p>Chaque matelas est garanti de 2 à 5 ans selon la gamme. Le jour de la livraison, on vous remet un certificat de garantie : la durée et ce qui est couvert y sont écrits noir sur blanc. Gardez-le précieusement avec votre facture.</p>
        <h2>Essayez, et si ça ne vous va pas, on vous rembourse</h2>
        <p>Pour plusieurs gammes, vous pouvez essayer le matelas chez vous gratuitement. Si le confort ne vous convient pas, on vous rembourse. Les gammes concernées et la durée de l'essai sont indiquées sur chaque fiche produit et confirmées à la commande.</p>
      </section>
      <Engagements />
      <Faq faq={FAQ} />
    </>
  );
}
