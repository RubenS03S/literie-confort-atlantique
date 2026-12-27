"use client";
// L'offre du moment : un matelas et son sommier, un seul prix, livraison comprise. On touche sa taille, le prix suit.
// Le bouton ouvre « on vous rappelle », déjà rempli avec l'offre.
// Prix de William du 27/12/2026. Sur sa première affiche il y avait aussi « -30 %, 410 € barré » : pas repris ici, la boutique n'a jamais vendu l'ensemble à 410 € (article L112-1-1 du Code de la consommation).
import { useState } from "react";
import { SITE } from "@/data/site";
import { euros, STOCK } from "@/data/catalogue";
import Francais from "./Francais";
import Vague from "./Vague";

const PRIX: [string, number | null][] = [
  ["70 × 190", 519],
  ["90 × 190", 279],
  ["120 × 190", 519],
  ["130 × 190", 519],
  ["140 × 190", 279],
  ["160 × 200", null], // ⚠️ prix à demander à William
  ["180 × 200", 706],
];

export default function OffreEnsemble() {
  const [taille, setTaille] = useState("140 × 190");
  const prix = PRIX.find(([t]) => t === taille)![1];
  const demander = () =>
    dispatchEvent(new CustomEvent("joindre", { detail: `Matelas mousse + sommier à lattes ${taille}${prix ? ` à ${prix} €` : ", prix à me donner"}` }));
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
          <p className="ens-prix" aria-live="polite">
            <strong className={prix ? "" : "sans-prix"}>{prix ? euros(prix) : "Prix sur demande"}</strong> {prix && <span>TTC, livraison incluse</span>}
          </p>
          <div className="ens-tailles rangs" role="group" aria-label="La taille du lit">
            {PRIX.map(([t]) => (
              <button key={t} type="button" aria-pressed={t === taille} onClick={() => setTaille(t)}>
                {t}
              </button>
            ))}
          </div>
          <p className="ens-taille">Matelas mousse 19 cm et sommier à lattes en {taille} cm. Pieds fournis, garantis 2 ans.</p>
          <Francais />
          <p className="ens-stock">{STOCK}</p>
          <p className="ens-achat">
            <button type="button" className="bouton" onClick={demander} aria-haspopup="dialog">
              {prix ? "Je veux cette offre" : "Demander le prix"}
            </button>
            <a href={`tel:${SITE.telephoneLien}`}>{SITE.telephone}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
