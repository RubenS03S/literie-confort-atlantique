"use client";
// L'offre du moment : un matelas et son sommier, un seul prix, livraison comprise. On touche sa taille, le prix suit.
// Le bouton met l'ensemble dans le panier, comme un article. Les prix sont dans data/catalogue.ts (ENSEMBLE). Sur sa première affiche il y avait aussi « -30 %, 410 € barré » : pas repris ici, la boutique n'a jamais vendu l'ensemble à 410 € (article L112-1-1 du Code de la consommation).
import { useState } from "react";
import { SITE } from "@/data/site";
import { ENSEMBLE, euros, STOCK } from "@/data/catalogue";
import { taille, trouver } from "@/lib/boutique";
import { usePanier } from "./boutique/Panier";
import Francais from "./Francais";
import Vague from "./Vague";

/** ce que coûtent le matelas et le sommier achetés chacun de leur côté, aux prix du catalogue */
const separes = (dim: string) => ["matelas-mousse-19-cm", "sommier-cadre-a-lattes"].reduce((n, slug) => n + (taille(trouver(slug)!, dim)?.prix ?? 0), 0);

export default function OffreEnsemble() {
  const { ajouter } = usePanier();
  const [dim, setDim] = useState("140 × 190");
  const prix = taille(ENSEMBLE, dim)!.prix!;
  const gain = separes(dim) - prix;
  return (
    <section id="offre" className="ens avec-vague" aria-labelledby="ens-titre">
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
            {ENSEMBLE.tailles.map(({ dimensions: t }) => (
              <button key={t} type="button" aria-pressed={t === dim} onClick={() => setDim(t)}>
                {t}
              </button>
            ))}
          </div>
          <p className="ens-taille">Matelas mousse 19 cm et sommier à lattes en {dim} cm. Pieds fournis, garantis 2 ans.</p>
          <Francais />
          <p className="ens-stock">{STOCK}</p>
          <p className="ens-achat">
            <button type="button" className="bouton" onClick={() => ajouter([{ slug: ENSEMBLE.slug, dim, qte: 1 }])} aria-haspopup="dialog">
              Ajouter au panier
            </button>
            <a href={`tel:${SITE.telephoneLien}`}>{SITE.telephone}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
