import type { Metadata } from "next";
import Gestion from "@/components/boutique/Gestion";

export const metadata: Metadata = { title: "Vos commandes", robots: { index: false, follow: false } };

export default function PageGestion() {
  return <Gestion />;
}
