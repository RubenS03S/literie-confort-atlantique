// Petits morceaux communs : données pour Google, fil d'Ariane, information à compléter.
import Link from "next/link";
import { schemaFilAriane } from "@/lib/seo";

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function FilAriane({ items }: { items: { nom: string; url: string }[] }) {
  const tout = [{ nom: "Accueil", url: "/" }, ...items];
  return (
    <nav aria-label="Fil d'Ariane" className="ariane">
      <JsonLd data={schemaFilAriane(tout)} />
      <ol>
        {tout.map((x, i) => (
          <li key={x.url}>{i < tout.length - 1 ? <Link href={x.url}>{x.nom}</Link> : <span aria-current="page">{x.nom}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

/** Une information que l'on n'a pas encore. Elle se voit en jaune sur la page, pour ne pas l'oublier avant l'ouverture. */
export const ACompleter = ({ children }: { children: React.ReactNode }) => <mark className="a-completer">À compléter : {children}</mark>;
