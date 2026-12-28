// Le texte de William sur les garanties et le service après-vente (28/12/2026), mot pour mot : page Garanties et conditions de vente.
import { fr } from "@/lib/typo";

export default function TexteSav() {
  return (
    <>
      <p>{fr("En notre qualité de revendeur spécialisé en literie, nous sélectionnons nos matelas et sommiers auprès de fournisseurs professionnels.")}</p>
      <p>{fr("Les garanties commerciales éventuellement proposées sont assurées par les fabricants, conformément à leurs conditions de garantie.")}</p>
      <p>{fr("Nous restons à votre disposition pour vous accompagner dans vos démarches, sans préjudice des garanties légales applicables.")}</p>
    </>
  );
}
