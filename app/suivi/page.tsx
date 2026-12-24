import type { Metadata } from "next";
import Suivi from "@/components/boutique/Suivi";

export const metadata: Metadata = {
  title: "Suivre ma commande | Literie Confort Atlantique",
  description: "Où en est votre commande de literie : paiement, date de livraison, bon de commande à télécharger.",
  robots: { index: false },
};

export default function PageSuivi() {
  return <Suivi />;
}
