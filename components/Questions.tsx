// Les questions qui reviennent. La réponse s'ouvre quand on touche la question.
import { JsonLd } from "./ui";
import { schemaFaq } from "@/lib/seo";
import { fr } from "@/lib/typo";

export default function Questions({ faq, titre = "Vos questions" }: { faq: { q: string; a: string }[]; titre?: string }) {
  if (!faq.length) return null;
  return (
    <section className="bloc questions">
      <JsonLd data={schemaFaq(faq)} />
      <div className="in">
        <h2>{fr(titre)}</h2>
        <div>
          {faq.map((x) => (
            <details key={x.q}>
              <summary>{fr(x.q)}</summary>
              <p>{fr(x.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
