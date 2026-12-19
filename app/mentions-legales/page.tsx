import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";
import { FilAriane } from "@/components/ui";

export const metadata = meta({ title: "Mentions légales | Literie Confort Atlantique", description: "Mentions légales du site Literie Confort Atlantique.", path: "/mentions-legales" });

export default function Mentions() {
  return (
    <>
      <FilAriane items={[{ nom: "Mentions légales", url: "/mentions-legales" }]} />
      <section className="texte">
        <h1>Mentions légales</h1>
        <h2>Éditeur du site</h2>
        <p>
          {SITE.nom} (nom commercial)<br />
          {SITE.raisonSociale}<br />
          SIRET : {SITE.siret} · SIREN : {SITE.siren}<br />
          {SITE.adresse.rue}, {SITE.adresse.codePostal} {SITE.adresse.ville}<br />
          E-mail : {SITE.email}
          {SITE.telephone && <><br />Téléphone : {SITE.telephone}</>}
          {SITE.tvaNonApplicable && <><br />TVA non applicable, article 293 B du Code général des impôts</>}
        </p>
        <p>Directeur de la publication : le représentant légal de l'entreprise.</p>
        <h2>Hébergement</h2>
        <p>Cloudflare, Inc. — 101 Townsend Street, San Francisco, CA 94107, États-Unis — cloudflare.com</p>
        <h2>Nom de domaine</h2>
        <p>OVH SAS — 2 rue Kellermann, 59100 Roubaix, France</p>
        <h2>Propriété intellectuelle</h2>
        <p>Les textes et éléments graphiques du site appartiennent à {SITE.nom} ou sont utilisés avec autorisation. Toute reproduction sans accord est interdite.</p>
      </section>
    </>
  );
}
