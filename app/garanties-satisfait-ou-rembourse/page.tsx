import { meta } from "@/lib/seo";
import { SITE } from "@/data/site";
import { fr } from "@/lib/typo";
import { FilAriane, Appel } from "@/components/ui";
import Affiche, { Photo } from "@/components/boutique/Affiche";
import Frise from "@/components/boutique/Frise";
import Questions from "@/components/boutique/Questions";
import Rappel from "@/components/boutique/Rappel";

export const metadata = meta({
  title: "Matelas français garantis 2 à 5 ans, satisfait ou remboursé | Literie Confort Atlantique",
  description:
    "Matelas fabriqués en France, garantis 2 à 5 ans avec certificat de garantie, essai gratuit satisfait ou remboursé. Livrés et installés gratuitement autour de Nantes.",
  path: "/garanties-satisfait-ou-rembourse",
});

const FAQ = [
  { q: "Puis-je essayer un matelas avant de le garder ?", a: "Oui, nos matelas premier prix s'essaient 15 jours chez vous. Si le confort ne vous convient pas, on vous rembourse. Les matelas concernés sont indiqués sur leur fiche." },
  { q: "Que couvre la garantie ?", a: "Elle couvre les défauts de fabrication du matelas, comme un affaissement anormal ou une couture qui lâche, pendant 2 à 5 ans selon la gamme. Tout est écrit sur le certificat de garantie remis à la livraison." },
  { q: "Où sont fabriqués vos matelas ?", a: "En France." },
  { q: "Que faire si j'ai un problème avec mon matelas ?", a: "Appelez-nous ou écrivez-nous avec votre certificat de garantie : on vient voir le matelas et on trouve une solution." },
];

const TEXTES = [
  ["Fabriqués en France", "Nos matelas sont fabriqués en France. Des matériaux contrôlés, une fabrication suivie, et un fabricant qui répond en cas de souci."],
  ["Une garantie de 2 à 5 ans, avec un vrai certificat", "Chaque matelas est garanti de 2 à 5 ans selon la gamme. Le jour de la livraison, on vous remet un certificat de garantie : la durée et ce qui est couvert y sont écrits noir sur blanc. Gardez-le précieusement avec votre facture."],
  ["15 jours pour essayer, sinon on vous rembourse", "Nos matelas premier prix s'essaient 15 jours chez vous. Si le confort ne vous convient pas, on vous rembourse. Les matelas concernés sont indiqués sur leur fiche."],
];

export default function Garanties() {
  return (
    <>
      <Affiche className="af-cert" fil={<FilAriane items={[{ nom: "Garanties", url: "/garanties-satisfait-ou-rembourse" }]} />} titre={<>Matelas français, garantis 2 à 5{"\u00a0"}ans, satisfait ou remboursé</>}
        photo={<><Photo img="studio" /><div className="cert cert-g">
          <img src="/logo-320.webp" srcSet="/logo-320.webp 320w, /logo-640.webp 640w" sizes="190px" alt="" width={220} height={107} />
          <p className="cert-t">Certificat de garantie</p>
          <dl><div><dt>Matelas</dt><dd>écrit à la livraison</dd></div><div><dt>Livré le</dt><dd>écrit à la livraison</dd></div><div><dt>Garanti pendant</dt><dd>2 à 5 ans selon la gamme</dd></div></dl>
          <p>Il couvre les défauts de fabrication, comme un affaissement anormal ou une couture qui lâche.</p>
          <p className="petit">{SITE.nom}, {SITE.adresse.ville}</p>
        </div></>}>
        <p>Acheter un matelas sans magasin, c'est une question de confiance. Alors on s'engage par écrit.</p>
        <Appel />
      </Affiche>
      <Frise />
      <section className="pl gd-s"><div className="in">{TEXTES.map(([t, d]) => <div key={t}><h2>{fr(t)}</h2><div><p>{fr(d)}</p></div></div>)}</div></section>
      <Questions faq={FAQ} titre="Questions fréquentes" />
      <Rappel />
    </>
  );
}
