// Questions avant achat. Le balisage FAQ pour Google est inclus.
import { schemaFaq } from "@/lib/seo";
import { JsonLd } from "@/components/ui";
import { fr } from "@/lib/typo";
export default function Questions({ faq, titre = "Vos questions avant d'acheter" }: { faq: { q: string; a: string }[]; titre?: string }) {
  return (
    <section className="pl" id="questions"><JsonLd data={schemaFaq(faq)} />
      <div className="in q-g"><h2>{titre}</h2><div className="q">{faq.map((f, i) => <details key={f.q} open={i === 0} name="faq"><summary>{fr(f.q)}</summary><p>{fr(f.a)}</p></details>)}</div></div>
    </section>
  );
}
