import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { SITE } from "@/data/site";
import { RAYONS } from "@/data/catalogue";
import { VILLES, VILLES_PIED } from "@/data/villes";
import { JsonLd } from "@/components/ui";
import { schemaEntreprise } from "@/lib/seo";
import Cookies from "@/components/Cookies";
import GererCookies from "@/components/GererCookies";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.nom} | Literie à Nantes`, template: "%s" },
  description: `${SITE.activite}. ${SITE.slogan}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <JsonLd data={schemaEntreprise()} />
      </head>
      <body>
        <header className="entete">
          <Link href="/" className="marque">{SITE.nom}</Link>
          <nav aria-label="Menu principal">
            <ul>
              {RAYONS.map((r) => <li key={r.slug}><Link href={`/${r.slug}`}>{r.nom}</Link></li>)}
              <li><Link href="/livraison-installation-gratuite">Livraison offerte</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <Link href="/commander" className="bouton">Commander</Link>
        </header>

        <main>{children}</main>

        <footer className="pied">
          <div>
            <strong>{SITE.nom}</strong>
            <p>{SITE.slogan}</p>
            <address>
              {SITE.adresse.rue}, {SITE.adresse.codePostal} {SITE.adresse.ville}
              {SITE.telephone && <><br /><a href={`tel:${SITE.telephoneLien}`}>{SITE.telephone}</a></>}
            </address>
            <p>{SITE.horaires}</p>
          </div>
          <div>
            <strong>Boutique</strong>
            <ul>
              {RAYONS.map((r) => <li key={r.slug}><Link href={`/${r.slug}`}>{r.nom}</Link></li>)}
              <li><Link href="/livraison-installation-gratuite">Livraison et installation gratuites</Link></li>
              <li><Link href="/reprise-ancienne-literie">Reprise de l'ancienne literie</Link></li>
              <li><Link href="/garanties-satisfait-ou-rembourse">Garanties et satisfait ou remboursé</Link></li>
              <li><Link href="/commander">Commander</Link></li>
            </ul>
          </div>
          <div>
            <strong>Zone de livraison</strong>
            <ul>
              {VILLES_PIED.map((slug) => VILLES.find((v) => v.slug === slug)).filter(Boolean).map((v) => <li key={v!.slug}><Link href={`/literie-${v!.slug}`}>Literie {v!.nom}</Link></li>)}
              <li><Link href="/zone-de-livraison">Toute la zone de livraison</Link></li>
            </ul>
          </div>
          <div>
            <strong>Informations</strong>
            <ul>
              <li><Link href="/conditions-generales-de-vente">Conditions générales de vente</Link></li>
              <li><Link href="/mentions-legales">Mentions légales</Link></li>
              <li><Link href="/confidentialite">Confidentialité et cookies</Link></li>
              <li><GererCookies /></li>
            </ul>
          </div>
          <p className="pied-bas">© {new Date().getFullYear()} {SITE.nom} · Literie à Nantes et 100 km autour</p>
        </footer>
        {SITE.gaId && <Cookies gaId={SITE.gaId} />}
      </body>
    </html>
  );
}
