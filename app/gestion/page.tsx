import type { Metadata, Viewport } from "next";
import Patron from "@/components/patron/Patron";

export const metadata: Metadata = {
  title: "Commandes",
  robots: { index: false, follow: false },
  referrer: "no-referrer", // la clé est dans l'adresse : elle ne part jamais vers un autre site
  other: { "apple-mobile-web-app-capable": "yes" },
  appleWebApp: { capable: true, title: "Commandes", statusBarStyle: "default" },
};
export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export default function PageGestion() {
  return <Patron />;
}
