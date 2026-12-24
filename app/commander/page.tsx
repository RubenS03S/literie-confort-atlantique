import { meta } from "@/lib/seo";
import Commande from "@/components/boutique/Commande";

export const metadata = meta({
  title: "Commander votre literie | Literie Confort Atlantique",
  description: "Commandez votre matelas, sommier ou literie : livraison et installation gratuites à 100 km autour de Nantes, reprise de l'ancienne literie.",
  path: "/commander",
});

export default function Commander() {
  return <Commande />;
}
