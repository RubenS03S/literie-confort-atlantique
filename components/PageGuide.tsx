// La page d'un guide : une matière, une taille, un besoin. Textes : data/guides.ts. Image et produits : data/guides-visuels.ts.
import Link from "next/link";
import { RAYONS } from "@/data/catalogue";
import { GUIDES } from "@/data/guides";
import { VISUELS } from "@/data/guides-visuels";
import { fr } from "@/lib/typo";
import Avantages from "./Avantages";
import Grille from "./Grille";
import Questions from "./Questions";
import Rappel from "./Rappel";
import { FilAriane } from "./ui";
import Titre from "./Titre";
import Vague from "./Vague";

export default function PageGuide({ slug }: { slug: string }) {
  const g = GUIDES.find((x) => x.slug === slug)!;
  const v = VISUELS[slug];
  const parent = RAYONS.find((r) => r.slug === g.rayon);
  const autres = GUIDES.filter((x) => x.slug !== slug && !x.horsMenu && (x.rayon === g.rayon || x.rayon === "guide"));
  return (
    <>
      <div className="in page-tete avec-image">
        <div>
          <FilAriane items={[...(parent ? [{ nom: parent.nom, url: `/${parent.slug}` }] : []), { nom: g.nom, url: `/${g.slug}` }]} />
          <h1>{fr(g.h1)}</h1>
          <p>{fr(g.intro)}</p>
        </div>
        <img
          src={`/guides/${v.img}.webp`}
          srcSet={`/guides/m/${v.img}.webp 640w, /guides/${v.img}.webp 1120w`}
          sizes="(max-width: 899px) 100vw, 600px"
          alt={v.alt}
          width={1120}
          height={840}
          fetchPriority="high"
        />
      </div>
      <Grille titre={v.titre} produits={v.produits} taille={v.dim?.[0]} litComplet={!v.produits.every((x) => x.startsWith("fauteuil"))} />
      <section className="bloc texte-bas">
        <div className="in texte deux-colonnes">
          {g.sections.map((s) => (
            <div key={s.h2}>
              <h2>{fr(s.h2)}</h2>
              {s.p.map((t) => (
                <p key={t.slice(0, 30)}>{fr(t)}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
      <Avantages />
      <Questions faq={g.faq} />
      <nav className="bloc guides-liens avec-vague" aria-labelledby="guides-titre">
        <Vague />
        <div className="in">
          <Titre id="guides-titre">Voir aussi</Titre>
          <ul>
            {parent && (
              <li>
                <Link href={`/${parent.slug}`}>{parent.nom}</Link>
              </li>
            )}
            {autres.map((x) => (
              <li key={x.slug}>
                <Link href={`/${x.slug}`}>{x.nom}</Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <Rappel />
    </>
  );
}
