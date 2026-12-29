import { Heures } from "@/components/Direct";
import Link from "next/link";
import { Phone } from "@phosphor-icons/react/dist/ssr";
import FormulaireContact from "@/components/FormulaireContact";
import { FilAriane } from "@/components/ui";
import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Contact | Literie Confort Atlantique",
  description: "Une question sur un matelas, un sommier ou la livraison ? Contactez Literie Confort Atlantique à Nantes.",
  path: "/contact",
});

// Le numéro, puis le formulaire tout de suite : au téléphone, les deux tiennent sur le premier écran.
export default function Contact() {
  return (
    <div className="in contact">
      <FilAriane items={[{ nom: "Contact", url: "/contact" }]} />
      <h1>Nous contacter</h1>
      <div className="contact-in">
        <div className="contact-appeler">
          {SITE.telephone && (
            <a className="bouton bouton-or" href={`tel:${SITE.telephoneLien}`}>
              <Phone size={24} weight="fill" aria-hidden /> {SITE.telephone}
            </a>
          )}
          <p>
            <Heures />
          </p>
        </div>
        <FormulaireContact />
        <address>
          {SITE.nom}
          <br />
          {SITE.adresse.rue}
          <br />
          {SITE.adresse.codePostal} {SITE.adresse.ville}
          <br />
          <Link href="/zone-de-livraison">Voir où on livre</Link>
        </address>
      </div>
    </div>
  );
}
