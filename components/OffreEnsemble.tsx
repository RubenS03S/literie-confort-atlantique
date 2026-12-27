"use client";
// L'offre du moment : un matelas et son sommier, un seul prix, livraison comprise. On touche sa taille, le prix suit.
// Le bouton ouvre « on vous rappelle », déjà rempli avec l'offre.
// Prix de William du 27/12/2026. Sur sa première affiche il y avait aussi « -30 %, 410 € barré » : pas repris ici, la boutique n'a jamais vendu l'ensemble à 410 € (article L112-1-1 du Code de la consommation).
import { useState } from "react";
import { SITE } from "@/data/site";
import { euros, STOCK } from "@/data/catalogue";
import { taille, trouver } from "@/lib/boutique";
import Francais from "./Francais";
import Vague from "./Vague";

// William laisse Ruben fixer ces prix (27/12/2026 au soir) : toujours un peu moins cher que les deux articles séparés.
// 140 et 160 : ses prix à lui. Les autres : environ 5 % de moins que séparément.
const PRIX: [string, number][] = [
  ["70 × 190", 399],
  ["90 × 190", 199],
  ["120 × 190", 429],
  ["130 × 190", 449],
  ["140 × 190", 279],
  ["160 × 200", 516],
  ["180 × 200", 649],
];
/** ce que coûtent le matelas et le sommier achetés chacun de leur côté, aux prix du catalogue */
const separes = (dim: string) => ["matelas-mousse-19-cm", "sommier-cadre-a-lattes"].reduce((n, slug) => n + (taille(trouver(slug)!, dim)?.prix ?? 0), 0);

export default function OffreEnsemble() {
  const [dim, setDim] = useState("140 × 190");
  const prix = PRIX.find(([t]) => t === dim)![1];
  const gain = separes(dim) - prix;
  const demander = () => dispatchEvent(new CustomEvent("joindre", { detail: `Matelas mousse + sommier à lattes ${dim} à ${prix} €` }));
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
            <strong>{euros(prix)}</strong> <span>TTC, livraison incluse</span>
          </p>
          {gain > 0 && <p className="ens-gain">{euros(gain)} de moins que séparément</p>}
          <div className="ens-tailles rangs" role="group" aria-label="La taille du lit">
            {PRIX.map(([t]) => (
              <button key={t} type="button" aria-pressed={t === dim} onClick={() => setDim(t)}>
                {t}
              </button>
            ))}
          </div>
          <p className="ens-taille">Matelas mousse 19 cm et sommier à lattes en {dim} cm. Pieds fournis, garantis 2 ans.</p>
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
