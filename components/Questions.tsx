// Les questions qui reviennent : une pile de matelas. Chaque matelas porte une question ; on le touche, il s'épaissit et la réponse est dedans.
// Ce sont de simples volets <details> : ils marchent au clavier, avec un lecteur d'écran, et même sans JavaScript (Volets.tsx les déplie en douceur).
// Les images (le mur, le matelas vu de face, sa poignée, le sommier) sont dans public/pile/, le style dans app/pile.css.
import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import { schemaFaq } from "@/lib/seo";
import { fr } from "@/lib/typo";
import { JsonLd } from "./ui";
import Volets from "./Volets";

export default function Questions({ faq, titre = "Vos questions" }: { faq: { q: string; a: string }[]; titre?: string }) {
  if (!faq.length) return null;
  return (
    <section className="pile-section" aria-labelledby="questions">
      <JsonLd data={schemaFaq(faq)} />
      <picture className="pile-mur">
        <source media="(min-width: 900px)" srcSet="/pile/mur-o.webp" width={2400} height={1000} />
        <img src="/pile/mur-t.webp" alt="" width={1290} height={1000} loading="lazy" />
      </picture>
      <div className="in pile-in">
        <div className="pile-tete">
          <h2 id="questions">{fr(titre)}</h2>
          <p>Touchez une question, la réponse est dedans.</p>
        </div>
        <Volets className="pile">
          {faq.map((x) => (
            <div className="matelas" key={x.q}>
              <details>
                <summary>
                  <span>{fr(x.q)}</span>
                  <i className="poignee" aria-hidden="true">
                    <CaretDown size={16} weight="bold" />
                  </i>
                </summary>
                <div className="reponse">
                  <p>{fr(x.a)}</p>
                </div>
              </details>
            </div>
          ))}
          <i className="pile-sommier" aria-hidden="true" />
        </Volets>
      </div>
    </section>
  );
}
