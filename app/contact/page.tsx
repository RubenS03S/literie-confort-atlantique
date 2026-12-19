import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";
import { FilAriane } from "@/components/ui";

export const metadata = meta({
  title: "Contact | Literie Confort Atlantique",
  description: "Une question sur un matelas, un sommier ou la livraison ? Contactez Literie Confort Atlantique à Nantes.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <FilAriane items={[{ nom: "Contact", url: "/contact" }]} />
      <header className="entete-page">
        <h1>Nous contacter</h1>
        <p className="intro">Un conseil avant d'acheter, une question sur la livraison ? Laissez-nous un message, on vous rappelle.</p>
      </header>
      <form method="post" action="/api/commande" className="formulaire">
        <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="cache" aria-hidden="true" />
        <input type="hidden" name="type" value="contact" />
        <label>Nom<input name="nom" autoComplete="name" required /></label>
        <label>Téléphone<input name="telephone" type="tel" autoComplete="tel" required /></label>
        <label>E-mail<input name="email" type="email" autoComplete="email" /></label>
        <label>Ville<input name="ville" autoComplete="address-level2" /></label>
        <label>Votre message<textarea name="message" rows={5} /></label>
        <button type="submit" className="bouton">Envoyer</button>
      </form>
      <section className="texte">
        <h2>Nos coordonnées</h2>
        <address>
          {SITE.nom}<br />{SITE.adresse.rue}<br />{SITE.adresse.codePostal} {SITE.adresse.ville}
          {SITE.telephone && <><br /><a href={`tel:${SITE.telephoneLien}`}>{SITE.telephone}</a></>}
        </address>
        <p>{SITE.horaires}</p>
      </section>
    </>
  );
}
