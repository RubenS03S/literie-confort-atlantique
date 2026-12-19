import Link from "next/link";
import { SITE, ENGAGEMENTS } from "@/data/site";
import { schemaFaq, schemaFilAriane } from "@/lib/seo";

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function FilAriane({ items }: { items: { nom: string; url: string }[] }) {
  const tout = [{ nom: "Accueil", url: "/" }, ...items];
  return (
    <nav aria-label="Fil d'Ariane" className="ariane">
      <JsonLd data={schemaFilAriane(tout)} />
      {tout.map((it, i) => (
        <span key={it.url}>
          {i > 0 && " › "}
          {i < tout.length - 1 ? <Link href={it.url}>{it.nom}</Link> : <span aria-current="page">{it.nom}</span>}
        </span>
      ))}
    </nav>
  );
}

export function Engagements() {
  return (
    <section className="engagements" aria-label="Nos engagements">
      {ENGAGEMENTS.map((e) => (
        <Link key={e.titre} href={e.lien} className="engagement">
          <strong>{e.titre}</strong>
          <span>{e.texte}</span>
        </Link>
      ))}
    </section>
  );
}

export function Faq({ faq, titre = "Questions fréquentes" }: { faq: { q: string; a: string }[]; titre?: string }) {
  if (!faq.length) return null;
  return (
    <section className="faq">
      <JsonLd data={schemaFaq(faq)} />
      <h2>{titre}</h2>
      {faq.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </section>
  );
}

export function Appel({ texte = "Commander ou demander conseil" }: { texte?: string }) {
  return (
    <div className="appel">
      <Link href="/commander" className="bouton">{texte}</Link>
      {SITE.telephone && <a href={`tel:${SITE.telephoneLien}`} className="bouton bouton-2">Appeler le {SITE.telephone}</a>}
    </div>
  );
}
