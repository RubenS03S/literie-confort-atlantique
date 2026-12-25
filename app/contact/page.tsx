import Link from "next/link";
import { Phone } from "@phosphor-icons/react/dist/ssr";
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
          <p>{SITE.horaires}</p>
        </div>
        <form method="post" action="/api/commande" className="formulaire">
          <h2>Ou laissez un message</h2>
          <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="cache" aria-hidden="true" />
          <input type="hidden" name="type" value="contact" />
          <label>
            Votre prénom
            <input name="nom" autoComplete="given-name" required />
          </label>
          <label>
            Votre téléphone
            <input name="telephone" type="tel" inputMode="tel" autoComplete="tel" required />
          </label>
          <label className="large">
            Votre message
            <textarea name="message" rows={4} />
          </label>
          <button type="submit" className="bouton">
            Envoyer
          </button>
        </form>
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
