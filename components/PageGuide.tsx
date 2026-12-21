import Link from "next/link";
import { GUIDES } from "@/data/guides";
import { RAYONS } from "@/data/catalogue";
import { FilAriane, Engagements, Faq, Appel } from "@/components/ui";

export default function PageGuide({ slug }: { slug: string }) {
  const g = GUIDES.find((x) => x.slug === slug)!;
  const parent = RAYONS.find((r) => r.slug === g.rayon);
  const autres = GUIDES.filter((x) => x.slug !== slug && !x.horsMenu && (x.rayon === g.rayon || x.rayon === "guide"));
  return (
    <>
      <FilAriane
        items={[
          ...(parent ? [{ nom: parent.nom, url: `/${parent.slug}` }] : []),
          { nom: g.nom, url: `/${g.slug}` },
        ]}
      />
      <header className="entete-page">
        <h1>{g.h1}</h1>
        <p className="intro">{g.intro}</p>
        <Appel />
      </header>
      <Engagements />
      {g.sections.map((s) => (
        <section key={s.h2} className="texte">
          <h2>{s.h2}</h2>
          {s.p.map((t) => <p key={t.slice(0, 30)}>{t}</p>)}
        </section>
      ))}
      <Faq faq={g.faq} />
      <nav className="autres-rayons" aria-label="Voir aussi">
        <h2>Voir aussi</h2>
        <ul>
          {parent && <li><Link href={`/${parent.slug}`}>Tous nos {parent.nom.toLowerCase()}</Link></li>}
          {autres.map((x) => <li key={x.slug}><Link href={`/${x.slug}`}>{x.nom}</Link></li>)}
        </ul>
      </nav>
    </>
  );
}
