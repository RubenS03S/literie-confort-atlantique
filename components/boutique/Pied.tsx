import Link from "next/link";
import { SITE } from "@/data/site";
import { RAYONS } from "@/data/catalogue";
import { VILLES, VILLES_PIED } from "@/data/villes";
import GererCookies from "@/components/GererCookies";
export default function Pied() {
  return (
    <footer className="pied"><div className="in pied-g">
      <div><span className="pied-logo"><img src="/logo-320.webp" srcSet="/logo-320.webp 320w, /logo-640.webp 640w" sizes="170px" alt={SITE.nom} width={320} height={156} loading="lazy" /></span>
        <address>{SITE.adresse.rue}<br />{SITE.adresse.codePostal} {SITE.adresse.ville}{SITE.telephone && <><br /><a href={`tel:${SITE.telephoneLien}`}>{SITE.telephone}</a></>}</address><p>{SITE.horaires}</p></div>
      <div><strong>Boutique</strong><ul>{RAYONS.map((r) => <li key={r.slug}><Link href={`/${r.slug}`}>{r.nom}</Link></li>)}<li><Link href="/commander">Commander</Link></li><li><Link href="/suivi">Suivre ma commande</Link></li></ul></div>
      <div><strong>Vos droits et services</strong><ul>
        <li><Link href="/livraison-installation-gratuite">Livraison et installation</Link></li><li><Link href="/reprise-ancienne-literie">Reprise de l'ancienne literie</Link></li><li><Link href="/garanties-satisfait-ou-rembourse">Garanties</Link></li>
        <li><Link href="/retractation">Renoncer à une commande ici</Link></li><li><Link href="/conditions-generales-de-vente">Conditions générales de vente</Link></li><li><Link href="/mentions-legales">Mentions légales</Link></li><li><Link href="/confidentialite">Confidentialité et cookies</Link></li><li><GererCookies /></li></ul></div>
      <div className="pied-v"><strong>On livre à</strong><ul>{VILLES_PIED.map((s) => VILLES.find((v) => v.slug === s)).filter(Boolean).map((v) => <li key={v!.slug}><Link href={`/literie-${v!.slug}`}>Literie {v!.nom}</Link></li>)}<li><Link href="/zone-de-livraison">Toute la zone</Link></li></ul></div>
      <p className="pied-bas">© {new Date().getFullYear()} {SITE.nom}. Literie à Nantes et 100 km autour.</p>
    </div></footer>
  );
}
