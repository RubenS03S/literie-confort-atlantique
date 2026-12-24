// La page d'une ville. Les textes viennent de data/villes.ts.
import Link from "next/link";
import { VILLES, ZONES } from "@/data/villes";
import { fr } from "@/lib/typo";
import { aVille } from "@/lib/ville";
import Avantages from "./Avantages";
import Grille from "./Grille";
import Questions from "./Questions";
import Rappel from "./Rappel";
import { FilAriane } from "./ui";
import Titre from "./Titre";
import Vague from "./Vague";

export default function PageVille({ slug }: { slug: string }) {
  const v = VILLES.find((x) => x.slug === slug)!;
  const ou = aVille(v.nom);
  const voisines = VILLES.filter((x) => x.zone === v.zone && x.slug !== v.slug).slice(0, 8);
  return (
    <>
      <div className="in page-tete avec-image ville">
        <div>
          <FilAriane
            items={[
              { nom: "Zone de livraison", url: "/zone-de-livraison" },
              { nom: `Literie ${v.nom}`, url: `/literie-${v.slug}` },
            ]}
          />
          <h1>{fr(`Literie ${ou} : matelas et sommiers livrés et installés`)}</h1>
          <p>{fr(v.accroche)}</p>
        </div>
        <img src={`/villes/${v.slug}.webp`} alt={`Un matelas découpé à la forme de ${v.nom}`} width={1183} height={845} fetchPriority="high" />
      </div>
      <Grille titre={`Toute la literie livrée ${ou}`} litComplet />
      <Avantages codePostal={false} />
      <section className="bloc texte-bas">
        <div className="in texte deux-colonnes">
          <div>
            <h2>Le prix affiché, c'est le prix chez vous, installé</h2>
            {v.texte.map((t) => (
              <p key={t.slice(0, 30)}>{fr(t)}</p>
            ))}
          </div>
          <div>
            <h2>Le jour de la livraison {ou}</h2>
            <ol>
              <li>On vous appelle avant, pour fixer la date ensemble.</li>
              <li>On monte tout dans la chambre : sommier, pieds, matelas.</li>
              <li>On repart avec l'ancien lit et tous les cartons.</li>
            </ol>
          </div>
        </div>
      </section>
      <Questions faq={v.faq} titre={`Vos questions ${ou}`} />
      {voisines.length > 0 && (
        <nav className="bloc guides-liens avec-vague" aria-labelledby="voisines-titre">
          <Vague />
          <div className="in">
            <Titre id="voisines-titre">On livre aussi dans {ZONES[v.zone]}</Titre>
            <ul>
              {voisines.map((x) => (
                <li key={x.slug}>
                  <Link href={`/literie-${x.slug}`}>Literie {x.nom}</Link>
                </li>
              ))}
              <li>
                <Link href="/zone-de-livraison">Toutes les villes</Link>
              </li>
            </ul>
          </div>
        </nav>
      )}
      <Rappel />
    </>
  );
}
