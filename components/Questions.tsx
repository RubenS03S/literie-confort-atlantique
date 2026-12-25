// Les questions qui reviennent : une pile de matelas blancs à liseré d'or, un oreiller posé dessus. Celui qu'on touche devient bleu, s'épaissit, et la réponse est dedans.
// Ce sont de simples volets <details> : ils marchent au clavier, avec un lecteur d'écran, et même sans JavaScript (Volets.tsx les déplie en douceur).
// Tout est dans app/faq.css ; la seule image est l'oreiller de la vitrine.
import { Plus } from "@phosphor-icons/react/dist/ssr";
import { schemaFaq } from "@/lib/seo";
import { fr } from "@/lib/typo";
import { JsonLd } from "./ui";
import Titre from "./Titre";
import Vague from "./Vague";
import Volets from "./Volets";

/** `fin` : les questions sont la dernière partie de la page, le blanc du pied remonte en vague dessous */
export default function Questions({ faq, titre = "Vos questions", fin }: { faq: { q: string; a: string }[]; titre?: string; fin?: boolean }) {
  if (!faq.length) return null;
  return (
    <section className={"faq avec-vague sur-or" + (titre.length > 16 ? " longue" : "") + (fin ? " derniere" : "")} aria-labelledby="questions">
      <JsonLd data={schemaFaq(faq)} />
      <Vague />
      <div className="in faq-in">
        <Titre id="questions">{fr(titre)}</Titre>
        <div className="faq-pile">
          <img className="faq-oreiller" src="/vitrine/m/oreiller.webp" alt="" width={900} height={601} loading="lazy" />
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
      {fin && <Vague bas sens={-1} />}
    </section>
  );
}
