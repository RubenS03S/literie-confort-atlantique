import GererCookies from "@/components/GererCookies";
import Legal from "@/components/Legal";
import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Cookies | Literie Confort Atlantique",
  description: "Les cookies du site Literie Confort Atlantique : à quoi ils servent, combien de temps ils restent, comment changer votre choix.",
  path: "/cookies",
});

const NECESSAIRES = [
  { nom: "lca-panier", role: "Garde votre panier.", duree: "Jusqu'à ce que vous le vidiez" },
  { nom: "lca-taille", role: "Garde la taille de lit que vous avez choisie, pour afficher les bons prix.", duree: "Jusqu'à ce que vous la changiez" },
  {
    nom: "lca-coord, lca-commande, lca-photo",
    role: "Gardent votre commande en cours, pour ne rien avoir à retaper.",
    duree: "Jusqu'à la fermeture de la page",
  },
  { nom: "consentement-cookies", role: "Se souvient de votre choix sur cette page.", duree: "6 mois" },
];
const AVEC_ACCORD = [
  { nom: "_ga, _ga_…", role: "Google Analytics : compte les visites et les pages vues.", duree: "13 mois", quoi: "Mesure des visites" },
  { nom: "_gcl_au, _gcl_aw", role: "Google Ads : nous dit si une annonce a amené une commande.", duree: "3 mois", quoi: "Publicité" },
];

export default function PageCookies() {
  const google = !!SITE.gaId || !!SITE.ads.id || process.env.NEXT_PUBLIC_DEMO === "1";
  return (
    <Legal titre="Cookies" lien="/cookies">
      <p className="chapo">
        Un cookie est un petit fichier gardé par votre navigateur. Certains font marcher le panier. Les autres ne démarrent que si vous dites oui.
      </p>
      <p>
        <GererCookies bouton />
      </p>

      <h2>Nécessaires, toujours actifs</h2>
      <p>Sans eux, le panier ne marcherait pas. La loi ne demande pas d'accord pour ceux-là. Ils restent sur votre appareil, on ne les lit pas.</p>
      <ul className="fiches">
        {NECESSAIRES.map((c) => (
          <li key={c.nom}>
            <h3>{c.nom}</h3>
            <dl>
              <dt>À quoi il sert</dt>
              <dd>{c.role}</dd>
              <dt>Durée</dt>
              <dd>{c.duree}</dd>
            </dl>
          </li>
        ))}
      </ul>

      <h2>Seulement avec votre accord</h2>
      {google ? (
        <ul className="fiches">
          {AVEC_ACCORD.map((c) => (
            <li key={c.nom}>
              <h3>{c.quoi}</h3>
              <dl>
                <dt>Nom</dt>
                <dd>{c.nom}</dd>
                <dt>À quoi il sert</dt>
                <dd>{c.role}</dd>
                <dt>Durée</dt>
                <dd>{c.duree}</dd>
              </dl>
            </li>
          ))}
        </ul>
      ) : (
        <p>Aucun pour le moment.</p>
      )}

      <h2>Changer d'avis</h2>
      <p>
        Votre choix est gardé 6 mois, puis on vous redemande. Vous pouvez le changer quand vous voulez : <GererCookies />. Si vous refusez, le site marche
        pareil.
      </p>
    </Legal>
  );
}
