import { RAYONS, PRODUITS } from "@/data/catalogue";
import { FilAriane, Engagements, Faq, Appel } from "@/components/ui";
import CarteProduit from "@/components/CarteProduit";
import Link from "next/link";

export default function PageRayon({ slug }: { slug: string }) {
  const r = RAYONS.find((x) => x.slug === slug)!;
  const produits = PRODUITS.filter((p) => p.rayon === slug);
  return (
    <>
      <FilAriane items={[{ nom: r.nom, url: `/${r.slug}` }]} />
      <header className="entete-page">
        <h1>{r.h1}</h1>
        <p className="intro">{r.intro}</p>
        <Appel />
      </header>
      <section className="grille-produits" aria-label={`Nos ${r.nom.toLowerCase()}`}>
        {produits.map((p) => <CarteProduit key={p.slug} p={p} />)}
      </section>
      <Engagements />
      {r.sections.map((s) => (
        <section key={s.h2} className="texte">
          <h2>{s.h2}</h2>
          {s.p.map((t) => <p key={t.slice(0, 30)}>{t}</p>)}
        </section>
      ))}
      <Faq faq={r.faq} />
      <nav className="autres-rayons" aria-label="Autres rayons">
        <h2>Nos autres rayons</h2>
        <ul>
          {RAYONS.filter((x) => x.slug !== slug).map((x) => <li key={x.slug}><Link href={`/${x.slug}`}>{x.nom}</Link></li>)}
        </ul>
      </nav>
    </>
  );
}
