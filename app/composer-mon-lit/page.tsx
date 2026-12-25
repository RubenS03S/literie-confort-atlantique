import "../composer.css";
import Avantages from "@/components/Avantages";
import Rappel from "@/components/Rappel";
import ComposeLit from "@/components/boutique/ComposeLit";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Composer son lit complet, livré et monté à Nantes | Literie Confort Atlantique",
  description:
    "Taille, matelas, sommier, surmatelas, oreillers : composez votre lit complet, voyez le prix, tout arrive et se monte le même jour à 100 km de Nantes.",
  path: "/composer-mon-lit",
});

export default function ComposerMonLit() {
  return (
    <>
      <ComposeLit titre="h1" />
      <div className="bloc in">
        <Rappel />
      </div>
      <Avantages />
    </>
  );
}
