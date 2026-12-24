// Page d'une ville. Les textes viennent de data/villes.ts, la carte de data/communes.json.
import Link from "next/link";
import { VILLES, ZONES } from "@/data/villes";
import { FilAriane, Appel } from "@/components/ui";
import { aVille } from "@/lib/ville";
import { fr } from "@/lib/typo";
import CarteVille from "@/components/CarteVille";
import Services from "@/components/boutique/Services";
import Selection from "@/components/boutique/Selection";
import Questions from "@/components/boutique/Questions";
import Rappel from "@/components/boutique/Rappel";

export default function PageVille({ slug }: { slug: string }) {
  const v = VILLES.find((x) => x.slug === slug)!, ou = aVille(v.nom);
  const voisines = VILLES.filter((x) => x.zone === v.zone && x.slug !== v.slug).slice(0, 5);
  return (
    <>
      <section className="pl vil">
        <div className="in vil-t">
          <FilAriane items={[{ nom: "Zone de livraison", url: "/zone-de-livraison" }, { nom: `Literie ${v.nom}`, url: `/literie-${v.slug}` }]} />
          <h1><b>Literie {ou}</b><span className="visually-hidden"> : </span><span>matelas et sommiers livrés et installés</span></h1>
        </div>
        <CarteVille slug={v.slug} nom={v.nom} />
        <div className="in vil-b"><p className="chapo">{fr(v.accroche)}</p><Appel /></div>
      </section>
      <Services />
      <Selection titre={`Toute la literie livrée ${ou}`} />
      <section className="pl vl-l" id="livraison"><div className="in deux">
        <div><h2>Le prix affiché, c'est le prix chez vous, installé</h2>{v.texte.map((t) => <p key={t.slice(0, 30)}>{fr(t)}</p>)}</div>
        <div><h3>Le jour de la livraison {ou}</h3><ol className="etapes"><li><strong>On vous appelle avant</strong> pour fixer le jour qui vous arrange.</li><li><strong>On monte tout</strong> dans la chambre : sommier, pieds, matelas.</li><li><strong>On repart avec l'ancien lit</strong> et tous les emballages.</li></ol></div>
      </div></section>
      <Questions faq={v.faq} titre={`Vos questions ${ou}`} />
      <Rappel />
      {voisines.length > 0 && (
        <nav className="pl vois" aria-labelledby="vois-t"><div className="in">
          <h2 id="vois-t">On livre aussi dans {ZONES[v.zone]}</h2>
          <ul>{voisines.map((x) => <li key={x.slug}><Link href={`/literie-${x.slug}`}><img src={`/villes/${x.slug}.webp`} alt="" width={300} height={220} loading="lazy" /><span>Literie {x.nom}</span></Link></li>)}</ul>
          <p><Link href="/zone-de-livraison">Toute la zone de livraison</Link></p>
        </div></nav>
      )}
    </>
  );
}
