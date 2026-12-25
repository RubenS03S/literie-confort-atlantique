import PageService from "@/components/PageService";
import { meta } from "@/lib/seo";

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
    <PageService
      nom="Reprise de l'ancienne literie"
      lien="/reprise-ancienne-literie"
      titre="Reprise de votre ancien matelas et sommier, gratuite"
      intro="Se débarrasser d'un vieux matelas, c'est souvent la vraie corvée. On s'en occupe le jour de la livraison."
      etapes={[
        { img: "vieux-lit", alt: "Une chambre avec un vieux lit au matelas creusé", titre: "Vous nous le dites en commandant", texte: "Une case à toucher pendant la commande : « Vous l'emportez »." },
        { img: "lit-neuf", alt: "Le nouveau matelas sur son sommier, dans la même chambre", titre: "On installe la nouvelle", texte: "On monte votre literie neuve dans la chambre, à la place de l'ancienne." },
        {
          img: "vieux-matelas",
          alt: "Le vieux matelas, sanglé debout sur un diable",
          titre: "On repart avec l'ancienne",
          texte: "Pas de déchetterie, pas de voiture à charger. Elle part dans la filière de collecte des meubles usagés.",
        },
      ]}
      faq={FAQ}
    />
  );
}
