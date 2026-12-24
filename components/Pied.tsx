// Le bas de toutes les pages : boutique, aide, villes livrées, pages légales.
import Lien from "next/link";
import { CATEGORIES } from "@/data/images";
import { SITE } from "@/data/site";
import { fr } from "@/lib/typo";
import { VILLES, VILLES_PIED } from "@/data/villes";
import GererCookies from "./GererCookies";

// Une trentaine de liens : on ne charge pas ces pages d'avance, le téléphone du client a mieux à faire.
const Link = (p: { href: string; className?: string; children: React.ReactNode }) => <Lien prefetch={false} {...p} />;

const AIDE = [
  ["Livraison et installation", "/livraison-installation-gratuite"],
  ["Reprise de l'ancienne literie", "/reprise-ancienne-literie"],
  ["Essai et garanties", "/garanties-satisfait-ou-rembourse"],
  ["Choisir son matelas", "/comment-choisir-son-matelas"],
  ["Suivre ma commande", "/suivi"],
  ["Qui sommes-nous", "/#qui-sommes-nous"],
  ["Nous contacter", "/contact"],
];

export default function Pied() {
  const villes = VILLES_PIED.map((s) => VILLES.find((v) => v.slug === s)).filter((v) => !!v);
  return (
    <footer className="pied">
      <div className="in pied-in">
        <div className="pied-marque">
          <img src="/logo-320.webp" srcSet="/logo-320.webp 320w, /logo-640.webp 640w" sizes="150px" alt={SITE.nom} width={320} height={156} loading="lazy" />
          <address>
            {SITE.adresse.rue}
            <br />
            {SITE.adresse.codePostal} {SITE.adresse.ville}
          </address>
          {SITE.telephone && (
            <a className="pied-tel" href={`tel:${SITE.telephoneLien}`}>
              {SITE.telephone}
            </a>
          )}
          <p>{fr(SITE.horaires)}</p>
        </div>
        <nav aria-label="La boutique">
          <h2>Boutique</h2>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`}>{c.nom}</Link>
              </li>
            ))}
            <li>
              <Link href="/composer-mon-lit">Le lit complet</Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Aide">
          <h2>Aide</h2>
          <ul>
            {AIDE.map(([nom, lien]) => (
              <li key={lien}>
                <Link href={lien}>{nom}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Villes livrées" className="pied-villes">
          <h2>On livre à</h2>
          <ul>
            {villes.map((v) => (
              <li key={v.slug}>
                <Link href={`/literie-${v.slug}`}>Literie {v.nom}</Link>
              </li>
            ))}
            <li>
              <Link href="/zone-de-livraison">Toutes les villes</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="in pied-legal">
        <Link href="/garantie-legale" className="pied-garantie">
          <img src="/legal/notice-petite.webp" alt="" width={184} height={255} loading="lazy" />
          Garantie légale de 2 ans : voir la notice officielle
        </Link>
        <ul>
          <li>
            <Link href="/retractation">Renoncer à une commande ici</Link>
          </li>
          <li>
            <Link href="/conditions-generales-de-vente">Conditions générales de vente</Link>
          </li>
          <li>
            <Link href="/mentions-legales">Mentions légales</Link>
          </li>
          <li>
            <Link href="/confidentialite">Confidentialité</Link>
          </li>
          <li>
            <Link href="/cookies">Cookies</Link>
          </li>
          <li>
            <GererCookies />
          </li>
        </ul>
        <p>
          © {new Date().getFullYear()} {SITE.nom}
        </p>
      </div>
    </footer>
  );
}
