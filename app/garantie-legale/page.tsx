import Link from "next/link";
import EncadreGaranties from "@/components/EncadreGaranties";
import Legal from "@/components/Legal";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Garantie légale de conformité : 2 ans | Literie Confort Atlantique",
  description: "La notice officielle de l'Union européenne sur la garantie légale de conformité, et le texte prévu par le Code de la consommation.",
  path: "/garantie-legale",
});

// La notice européenne est obligatoire sur tout site marchand depuis le 27 septembre 2026 (règlement UE 2025/1960).
// On ne la redessine pas et on ne la recolore pas. Fichiers officiels : commission.europa.eu, « EU notice and label product guarantees ».
export default function GarantieLegale() {
  return (
    <Legal titre="Garantie légale" lien="/garantie-legale">
      <p className="chapo">Tout ce que vous achetez ici est garanti 2 ans par la loi. Voici la notice officielle.</p>
      <img
        className="notice"
        src="/legal/garantie-legale-notice-ue.webp"
        width={930}
        height={1291}
        alt="Notice officielle de l'Union européenne. Garantie légale : protection minimale de deux ans sur les biens vendus dans l'Union européenne. Si un bien ne correspond pas à la description ou ne fonctionne pas comme prévu, le vendeur doit proposer une réparation ou un remplacement gratuits, et dans certains cas une réduction de prix ou un remboursement intégral. Contactez le vendeur dès que possible, avec une preuve d'achat."
      />
      <p>
        En savoir plus : <a href="https://europa.eu/youreurope/garanties">europa.eu/youreurope/garanties</a>
      </p>
      <h2>Le texte de la loi française</h2>
      <EncadreGaranties />
      <h2>Et la garantie de votre literie</h2>
      <p>
        En plus de la loi, nos sommiers sont garantis de 2 à 10 ans, et nos matelas de 2 à 5 ans selon la gamme.{" "}
        <Link href="/garanties-satisfait-ou-rembourse">Voir l'essai et les garanties</Link>.
      </p>
    </Legal>
  );
}
