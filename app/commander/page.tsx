import { meta } from "@/lib/seo";
import { FilAriane, Engagements } from "@/components/ui";
import FormulaireCommande from "@/components/FormulaireCommande";

export const metadata = meta({
  title: "Commander votre literie | Literie Confort Atlantique",
  description: "Commandez votre matelas, sommier ou literie : livraison et installation gratuites à 100 km autour de Nantes, reprise de l'ancienne literie.",
  path: "/commander",
});

export default function Commander() {
  return (
    <>
      <FilAriane items={[{ nom: "Commander", url: "/commander" }]} />
      <header className="entete-page">
        <h1>Commander votre literie</h1>
        <p className="intro">Remplissez le formulaire : on vous rappelle pour tout confirmer avec vous.</p>
      </header>
      <FormulaireCommande />
      <Engagements />
    </>
  );
}
