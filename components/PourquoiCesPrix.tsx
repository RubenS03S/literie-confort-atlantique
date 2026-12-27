// Juste sous la vitrine : pourquoi il n'y a pas de magasin, et ce que le client y gagne. Texte de William, mot pour mot (27/12/2026).
import { fr } from "@/lib/typo";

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
      </div>
    </section>
  );
}
