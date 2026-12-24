import type { Metadata } from "next";
import "@fontsource-variable/red-hat-display";
import "@fontsource-variable/red-hat-text";
import "./globals.css";
import { SITE } from "@/data/site";
import { JsonLd } from "@/components/ui";
import { schemaEntreprise } from "@/lib/seo";
import Entete from "@/components/boutique/Entete";
import Pied from "@/components/boutique/Pied";
import { PanierFournisseur } from "@/components/boutique/Panier";
import Cookies from "@/components/Cookies";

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
        <PanierFournisseur>
          <Entete />
          <main>{children}</main>
          <Pied />
        </PanierFournisseur>
        {SITE.gaId && <Cookies gaId={SITE.gaId} />}
      </body>
    </html>
  );
}
