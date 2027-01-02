// Le bas de toutes les pages : le logo dans le blanc, comme en haut, puis la vague d'or et le bleu.
// Le téléphone d'abord, la boutique et l'aide, les villes livrées, les pages légales, et « Bonne nuit. » pour finir.
import { Heures } from "./Direct";
import Lien from "next/link";
import { CATEGORIES } from "@/data/images";
import { SITE } from "@/data/site";
import { fr } from "@/lib/typo";
import { VILLES, VILLES_PIED } from "@/data/villes";
import GererCookies from "./GererCookies";
import Titre from "./Titre";
import Francais from "./Francais";
import Reseaux from "./Reseaux";
import Vague from "./Vague";

// Une trentaine de liens : on ne charge pas ces pages d'avance, le téléphone du client a mieux à faire.
const Link = (p: { href: string; className?: string; children: React.ReactNode }) => <Lien prefetch={false} {...p} />;

const AIDE = [
  ["Livraison et installation", "/livraison-installation-gratuite"],
  ["Reprise de l'ancien lit", "/reprise-ancienne-literie"],
  ["Essai et garanties", "/garanties-satisfait-ou-rembourse"],
  ["Choisir son matelas", "/comment-choisir-son-matelas"],
  ["Suivre ma commande", "/suivi"],
  ["Qui sommes-nous", "/#qui-sommes-nous"],
  ["Nous contacter", "/contact"],
];
const LEGAL = [
  ["Conditions générales de vente", "/conditions-generales-de-vente"],
  ["Mentions légales", "/mentions-legales"],
  ["Confidentialité", "/confidentialite"],
  ["Cookies", "/cookies"],
];

export default function Pied() {
  const villes = VILLES_PIED.map((s) => VILLES.find((v) => v.slug === s)).filter((v) => !!v);
  return (
    <footer className="pied">
      <Lien href="/" className="pied-logo" prefetch={false}>
        <img src="/logo-320.webp" srcSet="/logo-320.webp 320w, /logo-640.webp 640w" sizes="230px" alt={SITE.nom} width={320} height={156} loading="lazy" />
      </Lien>
      <div className="pied-bleu avec-vague">
        <Vague />
        <div className="in pied-in">
          <div className="pied-joindre">
            {SITE.telephone && (
              <a className="pied-tel" href={`tel:${SITE.telephoneLien}`}>
                {SITE.telephone.replace(/ /g, "\u00a0")}
              </a>
            )}
            <p>
              <Heures />
            </p>
            <Francais texte="Matelas et sommiers français" />
            <address>
              {SITE.adresse.rue},{" "}
              <span>
                {SITE.adresse.codePostal} {SITE.adresse.ville}
              </span>
            </address>
            <Reseaux />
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
            <h2>On livre à 100 km autour de Nantes</h2>
            <ul>
              {villes.map((v) => (
                <li key={v.slug}>
                  <Link href={`/literie-${v.slug}`}>{v.nom}</Link>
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
            <span>
              Garantie légale de 2 ans
              <small>Voir la notice officielle</small>
            </span>
          </Link>
          <ul>
            <li>
              <Link href="/retractation">Renoncer à une commande ici</Link>
            </li>
            {LEGAL.map(([nom, lien]) => (
              <li key={lien}>
                <Link href={lien}>{nom}</Link>
              </li>
            ))}
            <li>
              <GererCookies />
            </li>
          </ul>
          <p>
            © {new Date().getFullYear()} {SITE.nom}
          </p>
        </div>
        <div className="pied-nuit sur-bleu">
          <Titre niveau="p">Bonne nuit.</Titre>
        </div>
      </div>
    </footer>
  );
}
