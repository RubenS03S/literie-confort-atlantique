// La page d'une ville. Tous les textes viennent de data/villes.ts et ne servent que pour cette ville.
import Link from "next/link";
import { VILLES } from "@/data/villes";
import { fr } from "@/lib/typo";
import { aVille, proches } from "@/lib/ville";
import Avantages from "./Avantages";
import Grille from "./Grille";
import Questions from "./Questions";
import { FilAriane } from "./ui";
import Titre from "./Titre";
import Vague from "./Vague";

const maj = (t: string) => t[0].toUpperCase() + t.slice(1);

export default function PageVille({ slug }: { slug: string }) {
  const v = VILLES.find((x) => x.slug === slug)!;
  const ou = aVille(v.nom);
  const voisines = proches(v);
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
      <section className="bloc ville-mots">
        <div className="in">
          <div className="ville-logement">
            <Titre>{fr(v.logement.titre)}</Titre>
            {v.logement.texte.map((t) => (
              <p key={t.slice(0, 30)}>{fr(t)}</p>
            ))}
          </div>
          <aside className="ville-anecdote sur-bleu">
            <h2>{fr(v.anecdote.titre)}</h2>
            <p>{fr(v.anecdote.texte)}</p>
          </aside>
          <div className="ville-conseil">
            <h2>{fr(v.conseil.titre)}</h2>
            <p>{fr(v.conseil.texte)}</p>
            <Link href={v.conseil.url}>{fr(v.conseil.lien)}</Link>
          </div>
        </div>
      </section>
      <section className="bloc ville-mots ville-suite">
        <div className="in">
          {[v.secteur, v.chambre].map((b) => (
            <div key={b.titre}>
              <h2>{fr(b.titre)}</h2>
              {b.texte.map((t) => (
                <p key={t.slice(0, 30)}>{fr(t)}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
      <Questions faq={v.faq} titre={`Vos questions ${ou}`} />
      <nav className="bloc guides-liens avec-vague" aria-labelledby="voisines-titre">
        <Vague />
        <div className="in">
          <Titre id="voisines-titre">{fr(`${maj(ou)} et tout autour`)}</Titre>
          <p className="ville-autour">{fr(v.autour)}</p>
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
    </>
  );
}
