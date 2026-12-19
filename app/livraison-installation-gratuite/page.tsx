import { meta } from "@/lib/seo";
import { FilAriane, Faq, Appel } from "@/components/ui";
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

export default function Livraison() {
  return (
    <>
      <FilAriane items={[{ nom: "Livraison et installation", url: "/livraison-installation-gratuite" }]} />
      <header className="entete-page">
        <h1>Livraison et installation de votre literie, gratuites</h1>
        <p className="intro">On ne vous laisse pas un carton sur le trottoir : on livre, on porte, on installe, et on repart avec l'ancienne literie.</p>
      </header>
      <section className="texte">
        <h2>Une livraison qui s'adapte à vous</h2>
        <p>Après votre commande, on vous appelle pour fixer le jour et le créneau qui vous arrangent. Le jour J, on vous prévient avant d'arriver.</p>
        <h2>On installe tout dans la chambre</h2>
        <p>On monte la literie à l'étage, on assemble le sommier, on pose le matelas et on emporte les emballages. Vous n'avez plus qu'à faire le lit.</p>
        <h2>Et l'ancienne literie ?</h2>
        <p>On la reprend gratuitement le jour même. <Link href="/reprise-ancienne-literie">Tout savoir sur la reprise</Link>.</p>
      </section>
      <Faq faq={FAQ} />
      <Appel />
    </>
  );
}
