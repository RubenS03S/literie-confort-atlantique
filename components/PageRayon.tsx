// La page d'une catégorie : les produits tout de suite, les explications en dessous.
// Les matelas sont en grand tous les deux, avec les tailles de lit ; les fauteuils, leur télécommande ; les autres, leur article prêt à acheter.
import Link from "next/link";
import { PRODUITS, RAYONS } from "@/data/catalogue";
import { GUIDES } from "@/data/guides";
import { AVEC } from "@/data/images";
import { fr } from "@/lib/typo";
import { BlocHesite } from "./Hesite";
import LesMatelas from "./Affiche";
import Avantages from "./Avantages";
import FauteuilPositions from "./FauteuilPositions";
import Fauteuils from "./Fauteuils";
import { FicheSeule } from "./Fiche";
import Grille from "./Grille";
import OffreEnsemble from "./OffreEnsemble";
import Questions from "./Questions";
import Rappel from "./Rappel";
import Rayons from "./Rayons";
import TaillesDeLit from "./TaillesDeLit";
import Titre from "./Titre";
import { FilAriane } from "./ui";
import Vague from "./Vague";

export default function PageRayon({ slug }: { slug: string }) {
  const r = RAYONS.find((x) => x.slug === slug)!;
  const produits = PRODUITS.filter((p) => p.rayon === slug).map((p) => p.slug);
  const guides = GUIDES.filter((g) => (!g.horsMenu && g.rayon === slug) || (slug === "matelas" && g.rayon === "guide"));
  return (
    <>
      <Rayons actif={slug} />
      <div className="in page-tete rayon-tete">
        <FilAriane items={[{ nom: r.nom, url: `/${r.slug}` }]} />
        <h1>{fr(r.h1)}</h1>
      </div>
      {slug === "matelas" || slug === "sommiers" ? (
        <section aria-labelledby="nos-matelas">
          <h2 id="nos-matelas" className="visually-hidden">
            Nos {slug}
          </h2>
          <LesMatelas vite rayon={slug} />
        </section>
      ) : slug === "fauteuils-releveurs" ? (
        <Fauteuils discret />
      ) : (
        <FicheSeule p={PRODUITS.find((p) => p.rayon === slug)!} />
      )}
      {/* du bleu au blanc : la vague du logo */}
      <div className="avec-vague fin-bleue">
        <Vague />
      </div>
      {slug === "matelas" && (
        <div className="bloc in">
          <BlocHesite />
        </div>
      )}
      {(slug === "matelas" || slug === "sommiers") && <OffreEnsemble />}
      {produits.length > 1 && slug !== "sommiers" && (
        <div className="bloc in">
          <Rappel fauteuil={slug === "fauteuils-releveurs"} />
        </div>
      )}
      {slug === "matelas" && <TaillesDeLit />}
      {slug === "fauteuils-releveurs" && <FauteuilPositions />}
      {(produits.length === 1 || slug === "sommiers") && <Grille titre="Pour aller avec" produits={AVEC[produits[0]]} litComplet />}
      <Avantages />
      {guides.length > 0 && (
        <nav className="bloc guides-liens" aria-labelledby="guides-titre">
          <div className="in">
            <Titre id="guides-titre">Pour bien choisir</Titre>
            <ul>
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/${g.slug}`}>{g.nom}</Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
      <section className="bloc texte-bas">
        <div className="in texte deux-colonnes">
          <p className="chapo">{fr(r.intro)}</p>
          {r.sections.map((s) => (
            <div key={s.h2}>
              <h2>{fr(s.h2)}</h2>
              {s.p.map((t) => (
                <p key={t.slice(0, 30)}>{fr(t)}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
      <Questions faq={r.faq} fin />
    </>
  );
}
