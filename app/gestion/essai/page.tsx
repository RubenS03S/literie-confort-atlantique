// La même page que /gestion, avec des clients inventés : pour apprendre à s'en servir et pour la montrer en vidéo.
import type { Metadata, Viewport } from "next";
import Patron from "@/components/patron/Patron";

export const metadata: Metadata = {
  title: "Commandes, essai",
  robots: { index: false, follow: false },
  manifest: "/appli/essai.webmanifest",
  other: { "apple-mobile-web-app-capable": "yes" },
  appleWebApp: { capable: true, title: "Commandes", statusBarStyle: "default" },
};
export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export default function PageEssai() {
  return <Patron essai />;
}
