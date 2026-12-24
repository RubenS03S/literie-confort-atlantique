/** L'éco-participation comprise dans le prix (obligatoire à afficher). Rien tant que le montant n'est pas rempli dans data/catalogue.ts. */
export default function Eco({ n }: { n?: number }) {
  return n ? <small className="eco">dont {n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })} d'éco-participation</small> : null;
}
