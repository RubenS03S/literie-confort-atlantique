import type { Metadata, Viewport } from "next";
import Patron from "@/components/patron/Patron";

export const metadata: Metadata = {
  title: "Commandes",
  robots: { index: false, follow: false },
  manifest: "/appli/commandes.webmanifest",
  appleWebApp: { capable: true, title: "Commandes", statusBarStyle: "default" },
};
export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export default function PageGestion() {
  return <Patron />;
}
