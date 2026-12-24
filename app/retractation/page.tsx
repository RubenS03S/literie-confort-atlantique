import { meta } from "@/lib/seo";
import { FilAriane } from "@/components/ui";
import Retractation from "@/components/boutique/Retractation";

export const metadata = meta({
  title: "Renoncer à une commande | Literie Confort Atlantique",
  description: "Changer d'avis après un achat en ligne : 14 jours après la livraison, formulaire de rétractation avec accusé de réception par e-mail.",
  path: "/retractation",
});
export default function Page() {
  return (
    <>
      <div className="in">
        <FilAriane items={[{ nom: "Renoncer à une commande", url: "/retractation" }]} />
      </div>
      <Retractation />
    </>
  );
}
