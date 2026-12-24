import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";
import { FilAriane } from "@/components/ui";
import GererCookies from "@/components/GererCookies";

export const metadata = meta({ title: "Confidentialité et cookies | Literie Confort Atlantique", description: "Comment Literie Confort Atlantique utilise vos données et les cookies.", path: "/confidentialite" });

export default function Confidentialite() {
  return (
    <>
      <FilAriane items={[{ nom: "Confidentialité et cookies", url: "/confidentialite" }]} />
      <section className="texte">
        <h1>Confidentialité et cookies</h1>
        <h2>Vos données</h2>
        <p>Les informations envoyées par les formulaires (nom, téléphone, e-mail, adresse) servent uniquement à traiter votre commande ou votre demande, à vous livrer et à vous recontacter. Elles sont conservées 3 ans après le dernier contact, puis supprimées. Elles ne sont jamais vendues.</p>
        <p>Votre commande reste consultable pendant 2 ans sur la page de suivi. Pendant que vous commandez, ce que vous écrivez est gardé seulement dans votre navigateur, et s'efface quand vous fermez l'onglet.</p>
        <p>Prestataires : Cloudflare (hébergement), Resend (envoi des e-mails), myPOS (paiement par carte), Google (mesure d'audience, avec votre accord).</p>
        <h2>Vos droits</h2>
        <p>Vous pouvez accéder à vos données, les corriger ou les faire supprimer en écrivant à {SITE.email}. Vous pouvez aussi saisir la CNIL (cnil.fr).</p>
        <h2>Cookies</h2>
        <p>La mesure d'audience (Google Analytics) ne se charge qu'après votre accord. Vous pouvez changer d'avis à tout moment : <GererCookies />.</p>
      </section>
    </>
  );
}
