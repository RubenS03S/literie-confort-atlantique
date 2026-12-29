import type { Metadata } from "next";
import "@fontsource-variable/red-hat-display";
import "@fontsource-variable/red-hat-text";
import "./globals.css";
import "./vitrine.css";
import "./vague.css";
import "./menu.css";
import "./passage.css";
import "./article.css";
import "./pied.css";
import "./joindre.css";
import "./jour.css";
import "./qui.css";
import "./faq.css";
import "./lit.css";
import "./achat.css";
import "./recherche.css";
import "./hesite.css";
import "./patron.css";
import Avance from "@/components/Avance";
import Cookies from "@/components/Cookies";
import Direct from "@/components/Direct";
import Entete from "@/components/Entete";
import Hesite from "@/components/Hesite";
import Joindre from "@/components/Joindre";
import Passage from "@/components/Passage";
import { FeuilleTailleFournisseur } from "@/components/FeuilleTaille";
import { MaTailleFournisseur } from "@/components/MaTaille";
import Recherche from "@/components/Recherche";
import Pied from "@/components/Pied";
import { JsonLd } from "@/components/ui";
import { PanierFournisseur } from "@/components/boutique/Panier";
import { SITE } from "@/data/site";
import { schemaEntreprise } from "@/lib/seo";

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
        <a className="vers-contenu" href="#contenu">
          Aller au contenu
        </a>
        <Direct>
          <MaTailleFournisseur>
            <PanierFournisseur>
              <FeuilleTailleFournisseur>
                <Entete />
                <main id="contenu">{children}</main>
                <Pied />
                <Hesite />
              </FeuilleTailleFournisseur>
            </PanierFournisseur>
          </MaTailleFournisseur>
          <Joindre />
          <Recherche />
        </Direct>
        <Cookies />
        <Passage />
        <Avance />
      </body>
    </html>
  );
}
