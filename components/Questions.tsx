// Les questions qui reviennent : une pile de matelas blancs à liseré d'or, un oreiller posé dessus. Celui qu'on touche devient bleu, s'épaissit, et la réponse est dedans.
// Ce sont de simples volets <details> : ils marchent au clavier, avec un lecteur d'écran, et même sans JavaScript (Volets.tsx les déplie en douceur).
// Tout est dans app/faq.css ; la seule image est l'oreiller de la vitrine.
import { Plus } from "@phosphor-icons/react/dist/ssr";
import { schemaFaq } from "@/lib/seo";
import { fr } from "@/lib/typo";
import { JsonLd } from "./ui";
import Vague from "./Vague";
import Volets from "./Volets";

export default function Questions({ faq, titre = "Vos questions" }: { faq: { q: string; a: string }[]; titre?: string }) {
  if (!faq.length) return null;
  return (
    <section className={"faq avec-vague" + (titre.length > 16 ? " longue" : "")} aria-labelledby="questions">
      <JsonLd data={schemaFaq(faq)} />
      <Vague />
      <div className="in faq-in">
        <h2 id="questions">{fr(titre)}</h2>
        <div className="faq-pile">
          <img className="faq-oreiller" src="/vitrine/m/oreiller.webp" alt="" width={900} height={472} loading="lazy" />
          <Volets>
            {faq.map((x, i) => (
              <details key={x.q} open={i === 0}>
                <summary>
                  <span>{fr(x.q)}</span>
                  <i aria-hidden="true">
                    <Plus size={20} weight="bold" />
                  </i>
                </summary>
                <div className="reponse">
                  <p>{fr(x.a)}</p>
                </div>
              </details>
            ))}
          </Volets>
        </div>
      </div>
    </section>
  );
}
