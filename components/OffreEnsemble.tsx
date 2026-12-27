"use client";
// L'offre du moment : un matelas et son sommier, un seul prix, livraison comprise. Le bouton ouvre « on vous rappelle », déjà rempli avec l'offre.
// Affiche de William du 26/12/2026, prix, épaisseur et phrase sur les stocks du 27/12/2026. Sur la première, il y met aussi « -30 %, 410 € barré » : pas repris ici, la boutique n'a jamais vendu l'ensemble à 410 € (article L112-1-1 du Code de la consommation).
import { SITE } from "@/data/site";
import { euros, STOCK } from "@/data/catalogue";
import Francais from "./Francais";
import Vague from "./Vague";

const PRIX = 279;
const TAILLE = "140 × 190";

export default function OffreEnsemble() {
  const demander = () => dispatchEvent(new CustomEvent("joindre", { detail: `Matelas mousse + sommier à lattes ${TAILLE} à ${PRIX} €` }));
  return (
    <section className="ens avec-vague" aria-labelledby="ens-titre">
      <Vague />
      <div className="in ens-in">
        <img
          src="/offre/matelas-lattes-m.webp"
          srcSet="/offre/matelas-lattes-m.webp 820w, /offre/matelas-lattes.webp 1500w"
          sizes="(max-width: 899px) 94vw, 640px"
          alt="Le matelas mousse au-dessus du sommier à lattes, cadre noir et pieds ronds"
          width={1500}
          height={1141}
          loading="lazy"
        />
        <div className="ens-txt">
          <h2 id="ens-titre">Matelas + sommier</h2>
          <p className="ens-prix">
            <strong>{euros(PRIX)}</strong> <span>TTC, livraison incluse</span>
          </p>
          <p className="ens-taille">Matelas mousse 19 cm et sommier à lattes en {TAILLE} cm. Pieds fournis, garantis 2 ans.</p>
          <Francais />
          <p className="ens-stock">{STOCK}</p>
          <p className="ens-achat">
            <button type="button" className="bouton" onClick={demander} aria-haspopup="dialog">
              Je veux cette offre
            </button>
            <a href={`tel:${SITE.telephoneLien}`}>{SITE.telephone}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
