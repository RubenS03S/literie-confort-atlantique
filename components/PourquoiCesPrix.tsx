// Juste sous la vitrine : pourquoi il n'y a pas de magasin, et ce que le client y gagne. Texte de William, mot pour mot (27/12/2026).
// En dessous, trois choses utiles : quand on commande, quand on livre, comment on nous parle. Horaires donnés par William le 27/12/2026 au soir.
import { Clock, Phone, Truck } from "@phosphor-icons/react/dist/ssr";
import { fr } from "@/lib/typo";

const PLUS = [
  { I: Clock, gros: "Commandez 24 h/24", petit: "Sur le site, tous les jours" },
  { I: Truck, gros: "Livré de 7 h à 20 h", petit: "Du lundi au samedi, le jour choisi ensemble" },
  { I: Phone, gros: "Conseillé au téléphone", petit: "On vous aide à trouver le bon matelas" },
];

export default function PourquoiCesPrix() {
  return (
    <section className="pq" aria-labelledby="pq-titre">
      <div className="in">
        <h2 id="pq-titre">{fr("Pourquoi nos prix sont\u2060-\u2060ils aussi avantageux ?")}</h2>
        <p>
          {fr(
            "Sans showroom ni magasin physique, nous réduisons nos frais pour vous proposer des prix plus compétitifs. Nous restons proches de vous grâce à la livraison et à l'installation gratuites à domicile, et à un service après-vente à votre écoute.",
          )}
        </p>
        <ul>
          {PLUS.map(({ I, gros, petit }) => (
            <li key={gros}>
              <I size={26} weight="fill" aria-hidden />
              <strong>{fr(gros)}</strong>
              <span>{fr(petit)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
