import { meta } from "@/lib/seo";
import { FilAriane, Faq, Appel } from "@/components/ui";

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
      <FilAriane items={[{ nom: "Reprise de l'ancienne literie", url: "/reprise-ancienne-literie" }]} />
      <header className="entete-page">
        <h1>Reprise de votre ancien matelas et sommier, gratuite</h1>
        <p className="intro">Se débarrasser d'un vieux matelas, c'est souvent la vraie corvée. On s'en occupe le jour de la livraison.</p>
      </header>
      <section className="texte">
        <h2>Comment ça marche ?</h2>
        <p>Au moment de commander, dites-nous ce qu'il faut reprendre. Le jour de la livraison, on installe votre nouvelle literie et on repart avec l'ancienne. Pas de déchetterie, pas de voiture à charger.</p>
      </section>
      <Faq faq={FAQ} />
      <Appel />
    </>
  );
}
