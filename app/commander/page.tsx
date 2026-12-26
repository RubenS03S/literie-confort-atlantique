import { meta } from "@/lib/seo";
import Commande from "@/components/boutique/Commande";

export const metadata = {
  ...meta({
    title: "Commander votre literie | Literie Confort Atlantique",
    description: "Commandez votre matelas, sommier ou literie : livraison et installation gratuites à 100 km autour de Nantes, reprise de l'ancienne literie.",
    path: "/commander",
  }),
  robots: { index: false, follow: true }, // une page de panier n'a rien à faire dans Google
};

export default function Commander() {
  return <Commande />;
}
