import Legal from "@/components/Legal";
import { ACompleter } from "@/components/ui";
import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Mentions légales | Literie Confort Atlantique",
  description: "Mentions légales du site Literie Confort Atlantique : éditeur, contact, hébergeur, propriété des textes et des photos.",
  path: "/mentions-legales",
});

export default function MentionsLegales() {
  return (
    <Legal titre="Mentions légales" lien="/mentions-legales">
      <h2>Qui édite ce site</h2>
      <p>
        {SITE.raisonSociale}
        <br />
        Nom commercial : {SITE.nom}
        <br />
        {SITE.adresse.rue}, {SITE.adresse.codePostal} {SITE.adresse.ville}
        <br />
        Téléphone : <a href={`tel:${SITE.telephoneLien}`}>{SITE.telephone}</a>
        <br />
        E-mail : <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>
      <p>
        SIREN : {SITE.siren}
        <br />
        SIRET : {SITE.siret}
        <br />
        Immatriculation : {SITE.immatriculation || <ACompleter>numéro et ville du registre (RCS), sur l'extrait d'immatriculation</ACompleter>}
        {SITE.tvaNonApplicable && (
          <>
            <br />
            TVA non applicable, article 293 B du Code général des impôts
          </>
        )}
      </p>
      <p>Directeur de la publication : {SITE.responsable}</p>

      <h2>Qui héberge ce site</h2>
      <p>
        Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis
        <br />
        Téléphone : +1 650 319 8930. Site : cloudflare.com
      </p>
      <p>Nom de domaine : OVH SAS, 2 rue Kellermann, 59100 Roubaix, France</p>

      <h2>Les textes, les photos et le logo</h2>
      <p>Ils appartiennent à {SITE.nom} ou sont utilisés avec l'accord de leur propriétaire. On ne peut pas les reprendre sans autorisation écrite.</p>
      <p>
        Certaines images sont fabriquées par ordinateur pour bien montrer un produit ou son intérieur. Elles ne remplacent pas la description écrite sur la
        fiche.
      </p>

      <h2>Vous avez acheté et il y a un souci</h2>
      <p>
        Appelez-nous ou écrivez-nous d'abord : c'est le plus rapide. Si on ne trouve pas d'accord, vous pouvez saisir gratuitement le médiateur de la
        consommation : {SITE.mediateur || <ACompleter>nom, adresse et site du médiateur</ACompleter>}.
      </p>
    </Legal>
  );
}
