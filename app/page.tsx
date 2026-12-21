import Link from "next/link";
import { SITE } from "@/data/site";
import { RAYONS, PRODUITS } from "@/data/catalogue";
import { VILLES } from "@/data/villes";
import { meta } from "@/lib/seo";
import { Engagements, Faq, Appel } from "@/components/ui";
import CarteProduit from "@/components/CarteProduit";

export const metadata = meta({
  title: "Literie à Nantes : matelas et sommiers livrés et installés | Literie Confort Atlantique",
  description:
    "Literie Confort Atlantique : matelas, sommiers, oreillers et couettes à Nantes. Matelas fabriqués en France, garantis 2 à 5 ans, satisfait ou remboursé. Livraison et installation gratuites à 100 km.",
  path: "/",
});

const FAQ = [
  { q: "Où livrez-vous ?", a: "Partout dans un rayon de 100 km autour de Nantes : la métropole, l'estuaire jusqu'à Saint-Nazaire, la côte, le vignoble, le Choletais, Angers et la Vendée jusqu'à La Roche-sur-Yon." },
  { q: "La livraison est-elle vraiment gratuite ?", a: "Oui. La livraison, l'installation dans la chambre et la reprise de votre ancienne literie sont gratuites." },
  { q: "Depuis quand vendez-vous de la literie ?", a: "On a commencé à vendre de la literie en 2001. Aujourd'hui, on revient avec Literie Confort Atlantique : la même exigence sur la qualité, avec la vente en direct pour garder les prix bas." },
  { q: "Avez-vous un magasin ?", a: "Nous vendons en direct, sans magasin : c'est ce qui nous permet de garder des prix bas. On vous conseille au téléphone et on vous livre à domicile." },
  { q: "Puis-je essayer le matelas ?", a: "Oui, plusieurs gammes de matelas s'essaient gratuitement chez vous : satisfait ou remboursé. Nos matelas sont fabriqués en France et garantis de 2 à 5 ans, avec un certificat de garantie remis à la livraison." },
  { q: "Comment commander ?", a: "Choisissez votre produit et votre taille sur le site, ou appelez-nous. On vous rappelle pour fixer le jour de livraison." },
  { q: "Comment payer ?", a: SITE.paiementEnLigne ? "Par carte bancaire en ligne, sur une page de paiement sécurisée." : "On vous rappelle pour confirmer votre commande et le paiement par carte, avant la livraison." },
];

export default function Accueil() {
  return (
    <>
      <header className="hero">
        <p className="sur-titre">{SITE.slogan} · La literie, on la connaît depuis 2001</p>
        <h1>Literie à Nantes : matelas et sommiers livrés et installés chez vous</h1>
        <p className="intro">
          Matelas, sommiers, oreillers, couettes : choisissez votre literie, on vous la livre et on l'installe gratuitement à 100 km autour de Nantes. Et on repart avec l'ancienne. Matelas fabriqués en France, garantis 2 à 5 ans, satisfait ou remboursé.
        </p>
        <Appel texte="Choisir ma literie" />
      </header>

      <Engagements />

      <section className="rayons" aria-label="Nos rayons">
        <h2>Nos rayons</h2>
        <ul className="grille-rayons">
          {RAYONS.map((r) => (
            <li key={r.slug}>
              <Link href={`/${r.slug}`}>
                <strong>{r.nom}</strong>
                <span>{r.intro.split(". ")[0]}.</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grille-produits" aria-label="Sélection">
        <h2>Notre sélection</h2>
        {PRODUITS.slice(0, 4).map((p) => <CarteProduit key={p.slug} p={p} />)}
      </section>

      <section className="texte">
        <h2>Un magasin de literie à Nantes, sans le magasin</h2>
        <p>
          Pas de vitrine, pas de frais de boutique : on vend la literie en direct et on vous la livre. Résultat, vous payez le juste prix, et vous n'avez ni à vous déplacer, ni à porter un matelas, ni à vous débarrasser de l'ancien.
        </p>
        <p>
          Vous hésitez entre mousse, mémoire de forme, ressorts ou latex ? Appelez-nous ou laissez votre numéro : on vous pose quelques questions simples sur votre sommeil et on vous conseille le bon modèle, sans pousser au plus cher.
        </p>
      </section>

      <section className="texte">
        <h2>Comment ça se passe ?</h2>
        <ol className="etapes">
          <li><strong>Vous choisissez</strong> votre literie sur le site ou au téléphone.</li>
          <li><strong>On fixe ensemble</strong> le jour et le créneau de livraison.</li>
          <li><strong>On livre et on installe</strong> votre literie dans la chambre.</li>
          <li><strong>On repart</strong> avec les emballages et votre ancienne literie.</li>
        </ol>
      </section>

      <section className="zone" aria-label="Zone de livraison">
        <h2>On livre à 100 km autour de Nantes</h2>
        <ul className="liste-villes">
          {VILLES.map((v) => <li key={v.slug}><Link href={`/literie-${v.slug}`}>{v.nom}</Link></li>)}
        </ul>
        <p><Link href="/zone-de-livraison">Voir toute la zone de livraison</Link></p>
      </section>

      <Faq faq={FAQ} />
      <Appel />
    </>
  );
}
