// Les quatre promesses en petit : sur les catégories, les villes, les guides et « Le lit complet ». En grand, sur l'accueil : Promesses.tsx.
import { PROMESSES } from "@/data/promesses";
import { fr } from "@/lib/typo";
import { MER } from "@/lib/vague";
import CodePostal from "./CodePostal";

/** les images ont chacune leur forme : la part de la case qu'elles occupent */
const LARGEUR = { livre: 92, installe: 84, repris: 45, essai: 90 };
const FAUTEUIL: Partial<Record<keyof typeof LARGEUR, string>> = { installe: "Branché, cartons emportés", essai: "Même une fois déballé" };

/** `fauteuil` : sur la page d'un fauteuil, on ne parle ni de chambre ni de matelas */
export default function Avantages({ codePostal = true, fauteuil }: { codePostal?: boolean; fauteuil?: boolean }) {
  return (
    <section className="bloc avantages" aria-label="Compris dans le prix">
      <div className="in">
        <ul>
          {PROMESSES.map((p, i) => (
            <li key={p.cle}>
              <span className="av-case">
                <svg viewBox={`${i * 100} 0 100 24`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <path className="v-or" d={MER.or} />
                  <path className="v-filet" d={MER.filet} />
                  <path className="v-corps" d={MER.corps} />
                </svg>
                {(p.cle === "installe" ? ["lit-1", "lit-2", "lit-3"] : [p.img]).map((c) => (
                  <img key={c} src={`/promesses/m/${c}.webp`} alt="" width={p.l} height={p.h} loading="lazy" style={{ width: `${LARGEUR[p.cle]}%` }} />
                ))}
              </span>
              <strong>{fr(p.titre)}</strong>
              <span>{fr((fauteuil && FAUTEUIL[p.cle]) || p.texte)}</span>
            </li>
          ))}
        </ul>
        {codePostal && <CodePostal />}
      </div>
    </section>
  );
}
