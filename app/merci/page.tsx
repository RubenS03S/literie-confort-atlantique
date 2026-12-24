import type { Metadata } from "next";
import Merci from "@/components/boutique/Merci";

export const metadata: Metadata = { title: "Merci | Literie Confort Atlantique", robots: { index: false } };

export default function PageMerci() {
  return <Merci />;
}
