import { RAYONS } from "@/data/catalogue";
import { VISUELS } from "@/data/guides-visuels";
import { FilAriane } from "@/components/ui";
import Services from "@/components/boutique/Services";
import Questions from "@/components/boutique/Questions";
import { VignetteGuide } from "@/components/boutique/VisuelGuide";
import Selection from "@/components/boutique/Selection";
import Comparer from "@/components/boutique/Comparer";
import UnePiece from "@/components/boutique/UnePiece";
import QuelleCouette from "@/components/boutique/QuelleCouette";
import ComposeLit from "@/components/boutique/ComposeLit";
import FauteuilPositions from "@/components/boutique/FauteuilPositions";
import Rappel from "@/components/boutique/Rappel";

import Link from "next/link";
import { fr } from "@/lib/typo";
import { GUIDES } from "@/data/guides";

// À côté d'un produit seul dans son rayon : le conseil d'à côté, pour ne pas laisser la moitié de la page vide.
const AVEC: Record<string, { t: string; x: string; img: string; b: string; h: string }> = {
  sommiers: { t: "Et le matelas avec ?", x: "Matelas, sommier, oreillers : le lit complet arrive et se monte le même jour.", img: "eclate", b: "Composer mon lit", h: "#lit-complet" },
  "accessoires-literie": { t: "Votre matelas fait un creux ?", x: "Un surmatelas n'y changera rien, il prendra la forme du creux. Dans ce cas, c'est le matelas qu'il faut changer.", img: "creux", b: "Voir les matelas", h: "/matelas" },
  "oreillers-couettes": { t: "Le lit complet, oreillers compris", x: "Matelas, sommier et deux oreillers à la bonne taille, livrés et montés ensemble.", img: "eclate", b: "Voir l'ensemble", h: "/ensemble-matelas-sommier" },
};
// Les rayons à un seul produit : la pièce en grand, sur le lit du client.
const SEUL: Record<string, { k: "som" | "sur" | "ore"; t: string }> = { sommiers: { k: "som", t: "Le sommier, à votre taille" }, "accessoires-literie": { k: "sur", t: "7 cm de moelleux sur votre matelas" }, "oreillers-couettes": { k: "ore", t: "Un oreiller, ou deux ?" } };
export default function PageRayon({ slug }: { slug: string }) {
  const r = RAYONS.find((x) => x.slug === slug)!, a = AVEC[slug], seul = SEUL[slug];
  const k = r.intro.indexOf(". ") + 1, tete = k ? r.intro.slice(0, k) : r.intro, suite = k ? r.intro.slice(k + 1) : ""; // une phrase en haut, les produits tout de suite, le reste après
  const guides = GUIDES.filter((g) => !g.horsMenu && (g.rayon === slug || (slug === "matelas" && g.rayon === "guide")));
  return (
    <>
      <FilAriane items={[{ nom: r.nom, url: `/${r.slug}` }]} />
      <header className="entete-page">
        <h1>{r.h1}</h1>
        <p className="intro">{fr(tete)}</p>
      </header>
      {seul ? <><UnePiece depart={seul.k} titre={seul.t} />{a && slug !== "sommiers" && <section className="pl avec"><div className="in"><Link className="compa compa-l" href={a.h}><img src={`/guides/t-${a.img}.webp`} alt="" width={1170} height={1360} loading="lazy" /><strong>{fr(a.t)}</strong><span>{fr(a.x)}</span><em className="bouton">{a.b}</em></Link></div></section>}</> : <Selection rayon={slug} titre={`Nos ${r.nom.toLowerCase()}`} />}
      {slug === "oreillers-couettes" && <QuelleCouette />}
      {slug === "matelas" && <Comparer />}
      {(slug === "matelas" || slug === "sommiers") && <ComposeLit tailles={slug === "matelas"} />}
      {slug === "fauteuils-releveurs" && <FauteuilPositions />}
      {guides.length > 0 && (
        <nav className="pl gd-a" aria-labelledby="ray-g"><div className="in">
          <h2 id="ray-g">Par type et par taille</h2>
          <ul>{guides.map((g) => <li key={g.slug}><Link href={`/${g.slug}`}><span className="gd-i"><VignetteGuide n={VISUELS[g.slug].img} /></span>{g.nom}</Link></li>)}</ul>
        </div></nav>
      )}
      {suite && <p className="ray-s">{fr(suite)}</p>}
      <Services />
      <section className="pl gd-s gd-s1"><div className="in">{r.sections.map((x) => <div key={x.h2}><h2>{fr(x.h2)}</h2><div>{x.p.map((t) => <p key={t.slice(0, 30)}>{fr(t)}</p>)}</div></div>)}</div></section>
      <Questions faq={r.faq} titre="Questions fréquentes" />
      <Rappel />
      <nav className="autres-rayons" aria-label="Autres rayons">
        <h2>Nos autres rayons</h2>
        <ul>
          {RAYONS.filter((x) => x.slug !== slug).map((x) => <li key={x.slug}><Link href={`/${x.slug}`}>{x.nom}</Link></li>)}
        </ul>
      </nav>
    </>
  );
}
