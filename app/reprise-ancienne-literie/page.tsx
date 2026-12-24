import { meta } from "@/lib/seo";
import { FilAriane, Appel } from "@/components/ui";
import Affiche from "@/components/boutique/Affiche";
import AvantApres from "@/components/boutique/AvantApres";
import Services from "@/components/boutique/Services";
import Questions from "@/components/boutique/Questions";
import Rappel from "@/components/boutique/Rappel";

export const metadata = meta({
  title: "Reprise de votre ancien matelas à Nantes | Literie Confort Atlantique",
  description: "Votre ancien matelas et votre ancien sommier repris gratuitement le jour de la livraison de votre nouvelle literie, à 100 km autour de Nantes.",
  path: "/reprise-ancienne-literie",
});

const FAQ = [
  { q: "La reprise est-elle payante ?", a: "Non, elle est gratuite pour toute literie livrée par nos soins." },
  { q: "Que devient mon ancien matelas ?", a: "Il part dans la filière de collecte des meubles usagés, pour être recyclé ou valorisé." },
  { q: "Reprenez-vous aussi le sommier ?", a: "Oui, le matelas et le sommier usagés." },
];

export default function Reprise() {
  return (
    <>
      <Affiche fil={<FilAriane items={[{ nom: "Reprise de l'ancienne literie", url: "/reprise-ancienne-literie" }]} />} titre="Reprise de votre ancien matelas et sommier, gratuite" photo={<AvantApres />} className="af-aa">
        <p>Se débarrasser d'un vieux matelas, c'est souvent la vraie corvée. On s'en occupe le jour de la livraison.</p>
        <Appel />
      </Affiche>
      <Services />
      <section className="pl gd-s"><div className="in">
        <div><h2>Comment ça marche{"\u00a0"}?</h2><div><p>Au moment de commander, dites-nous ce qu'il faut reprendre. Le jour de la livraison, on installe votre nouvelle literie et on repart avec l'ancienne. Pas de déchetterie, pas de voiture à charger.</p></div></div>
      </div></section>
      <Questions faq={FAQ} titre="Questions fréquentes" />
      <Rappel />
    </>
  );
}
