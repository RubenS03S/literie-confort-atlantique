import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";
import Link from "next/link";
import { FilAriane } from "@/components/ui";
import Ouvert from "@/components/boutique/Ouvert";
import ChiffresMatelas from "@/components/boutique/ChiffresMatelas";

export const metadata = meta({
  title: "Contact | Literie Confort Atlantique",
  description: "Une question sur un matelas, un sommier ou la livraison ? Contactez Literie Confort Atlantique à Nantes.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
    <section className="pl ct-h"><img className="zn-s" src="/villes/sol.webp" alt="" width={2400} height={1040} /><div className="in">
      <FilAriane items={[{ nom: "Contact", url: "/contact" }]} />
      <h1>Nous contacter</h1>
      <p className="chapo">Un conseil avant d'acheter, une question sur la livraison{"\u00a0"}? Appelez, ou laissez-nous un message et on vous rappelle.</p>
      {SITE.telephone && <a className="ct-n" href={`tel:${SITE.telephoneLien}`} aria-label={`Appeler le ${SITE.telephone}`}><ChiffresMatelas texte={SITE.telephone} rond /></a>}
      <Ouvert />
    </div></section>
    <section className="pl ct"><div className="in">
      <div className="ct-g">
        <div>
          <h2>Laisser un message</h2>
          <form method="post" action="/api/commande" className="formulaire">
            <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="cache" aria-hidden="true" />
            <input type="hidden" name="type" value="contact" />
            <label>Nom<input name="nom" autoComplete="name" required /></label>
            <label>Téléphone<input name="telephone" type="tel" autoComplete="tel" required /></label>
            <label>E-mail<input name="email" type="email" autoComplete="email" /></label>
            <label>Ville<input name="ville" autoComplete="address-level2" /></label>
            <label className="ct-m">Votre message<textarea name="message" rows={5} /></label>
            <button type="submit" className="bouton">Envoyer</button>
          </form>
        </div>
        <aside className="ct-a" aria-labelledby="ct-t">
          <h2 id="ct-t">Nos coordonnées</h2>
          {SITE.telephone && <a className="ct-tel" href={`tel:${SITE.telephoneLien}`}>{SITE.telephone}</a>}
          <address>{SITE.nom}<br />{SITE.adresse.rue}<br />{SITE.adresse.codePostal} {SITE.adresse.ville}</address>
          <Link href="/zone-de-livraison" className="ct-z"><img src="/villes/zone-100-km-nantes.webp" alt="" width={360} height={276} loading="lazy" /><span>Voir où on livre</span></Link>
        </aside>
      </div>
    </div></section>
    </>
  );
}
