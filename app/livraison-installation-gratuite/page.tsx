import { meta } from "@/lib/seo";
import { FilAriane, Appel } from "@/components/ui";
import { ImageGuide } from "@/components/boutique/VisuelGuide";
import Zone from "@/components/boutique/Zone";
import Questions from "@/components/boutique/Questions";
import Rappel from "@/components/boutique/Rappel";
import Link from "next/link";

export const metadata = meta({
  title: "Livraison et installation de literie gratuites à Nantes | Literie Confort Atlantique",
  description: "Livraison de matelas et sommiers gratuite à 100 km autour de Nantes, installation dans la chambre et reprise de l'ancienne literie offertes.",
  path: "/livraison-installation-gratuite",
});

const FAQ = [
  { q: "Jusqu'où livrez-vous gratuitement ?", a: "Dans un rayon de 100 km autour de Nantes : Loire-Atlantique, Choletais, Angers et Vendée jusqu'à La Roche-sur-Yon." },
  { q: "Montez-vous le matelas à l'étage ?", a: "Oui, on porte la literie jusqu'à la chambre, même sans ascenseur. Prévenez-nous si l'escalier est étroit." },
  { q: "Combien de temps dure l'installation ?", a: "En général moins d'une demi-heure pour un matelas et un sommier." },
];

const ETAPES = [
  { i: "camion", alt: "Le camion Literie Confort Atlantique, portes ouvertes, avec des matelas dedans", t: "Une livraison qui s'adapte à vous", d: <>Après votre commande, on vous appelle pour fixer le jour et le créneau qui vous arrangent. Le jour J, on vous prévient avant d'arriver.</> },
  { i: "escalier", alt: "Un matelas monté dans un escalier", t: "On installe tout dans la chambre", d: <>On monte la literie à l'étage, on assemble le sommier, on pose le matelas et on emporte les emballages. Vous n'avez plus qu'à faire le lit.</> },
  { i: "chambre", alt: "Une chambre avec le lit neuf, prêt à dormir", t: "Et l'ancienne literie ?", d: <>On la reprend gratuitement le jour même. <Link href="/reprise-ancienne-literie">Tout savoir sur la reprise</Link>.</> },
];

export default function Livraison() {
  return (
    <>
      <section className="pl gd lv"><div className="in">
        <FilAriane items={[{ nom: "Livraison et installation", url: "/livraison-installation-gratuite" }]} />
        <h1>Livraison et installation de votre literie, gratuites</h1>
        <p className="chapo">On ne vous laisse pas un carton sur le trottoir{"\u00a0"}: on livre, on porte, on installe, et on repart avec l'ancienne literie.</p>
        <ol className="lv-p">{ETAPES.map((e) => <li key={e.i}><ImageGuide n={e.i} alt={e.alt} tot /><h2>{e.t}</h2><p>{e.d}</p></li>)}</ol>
        <Appel />
      </div></section>
      <Zone />
      <Questions faq={FAQ} titre="Questions fréquentes" />
      <Rappel />
    </>
  );
}
