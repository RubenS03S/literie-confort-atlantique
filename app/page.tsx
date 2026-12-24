import "./composer.css";
import { meta } from "@/lib/seo";
import Accueil from "@/components/Accueil";

export const metadata = meta({
  title: "Literie à Nantes : matelas et sommiers livrés et installés | Literie Confort Atlantique",
  description:
    "Literie Confort Atlantique : matelas, sommiers, oreillers et couettes à Nantes. Matelas fabriqués en France, garantis 2 à 5 ans, satisfait ou remboursé. Livraison et installation gratuites à 100 km.",
  path: "/",
});

export default function Page() {
  return <Accueil />;
}
