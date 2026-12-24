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

export default function Contact() {
  return (
    <div className="in contact">
      <FilAriane items={[{ nom: "Contact", url: "/contact" }]} />
      <h1>Nous contacter</h1>
      <div className="contact-in">
        <div>
          <p>Un conseil avant d'acheter, une question sur la livraison ? Le plus rapide, c'est d'appeler.</p>
          {SITE.telephone && (
            <a className="bouton bouton-or contact-tel" href={`tel:${SITE.telephoneLien}`}>
              <Phone size={22} aria-hidden /> {SITE.telephone}
            </a>
          )}
          <p>{SITE.horaires}</p>
          <address>
            {SITE.nom}
            <br />
            {SITE.adresse.rue}
            <br />
            {SITE.adresse.codePostal} {SITE.adresse.ville}
          </address>
          <p>
            <Link href="/zone-de-livraison">Voir où on livre</Link>
          </p>
        </div>
        <form method="post" action="/api/commande" className="formulaire">
          <h2>Laisser un message</h2>
          <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="cache" aria-hidden="true" />
          <input type="hidden" name="type" value="contact" />
          <label>
            Votre nom
            <input name="nom" autoComplete="name" required />
          </label>
          <label>
            Téléphone
            <input name="telephone" type="tel" autoComplete="tel" required />
          </label>
          <label>
            E-mail
            <input name="email" type="email" autoComplete="email" />
          </label>
          <label>
            Ville
            <input name="ville" autoComplete="address-level2" />
          </label>
          <label className="large">
            Votre message
            <textarea name="message" rows={5} />
          </label>
          <button type="submit" className="bouton">
            Envoyer
          </button>
        </form>
      </div>
    </div>
  );
}
