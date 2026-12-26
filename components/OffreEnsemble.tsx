"use client";
// L'offre du moment : un matelas et son sommier, un seul prix, livraison comprise. Le bouton ouvre « on vous rappelle », déjà rempli avec l'offre.
// ⚠️ La taille de lit de cette offre est à confirmer : dès qu'elle est connue, l'écrire dans TAILLE, elle s'affiche toute seule.
import { SITE } from "@/data/site";
import { euros } from "@/data/catalogue";
import Francais from "./Francais";
import Vague from "./Vague";

const PRIX = 285;
const TAILLE = "";

export default function OffreEnsemble() {
  const demander = () => dispatchEvent(new CustomEvent("joindre", { detail: `Matelas + sommier à ${PRIX} €` }));
  return (
    <section className="ens avec-vague" aria-labelledby="ens-titre">
      <Vague />
      <div className="in ens-in">
        <img
          src="/offre/ensemble-m.webp"
          srcSet="/offre/ensemble-m.webp 820w, /offre/ensemble.webp 1500w"
          sizes="(max-width: 899px) 94vw, 640px"
          alt="Un matelas blanc posé sur un sommier gris à pieds en bois"
          width={1500}
          height={804}
          loading="lazy"
        />
        <div className="ens-txt">
          <h2 id="ens-titre">Matelas + sommier</h2>
          <p className="ens-prix">
            <strong>{euros(PRIX)}</strong> <span>TTC, livraison incluse</span>
          </p>
          {TAILLE && <p className="ens-taille">En {TAILLE}</p>}
          <Francais />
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
