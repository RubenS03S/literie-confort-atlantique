// Page d'un guide (par matière, par taille, par besoin). Textes : data/guides.ts. Images et produits : data/guides-visuels.ts.
import Link from "next/link";
import { GUIDES } from "@/data/guides";
import { VISUELS } from "@/data/guides-visuels";
import { RAYONS } from "@/data/catalogue";
import { trouver } from "@/lib/boutique";
import { fr } from "@/lib/typo";
import { FilAriane, Appel } from "@/components/ui";
import Services from "@/components/boutique/Services";
import CarteAchat from "@/components/boutique/CarteAchat";
import Affiche from "@/components/boutique/Affiche";
import VisuelGuide, { Dos, Matieres, Pieces, Tailles, VignetteGuide } from "@/components/boutique/VisuelGuide";
import TailleChambre from "@/components/boutique/TailleChambre";
import GuideMatelas from "@/components/boutique/GuideMatelas";
import ComposeLit from "@/components/boutique/ComposeLit";
import Questions from "@/components/boutique/Questions";
import Rappel from "@/components/boutique/Rappel";

export default function PageGuide({ slug }: { slug: string }) {
  const g = GUIDES.find((x) => x.slug === slug)!, v = VISUELS[slug];
  const parent = RAYONS.find((r) => r.slug === g.rayon);
  const autres = GUIDES.filter((x) => x.slug !== slug && !x.horsMenu && (x.rayon === g.rayon || x.rayon === "guide"));
  const produits = v.produits.map((x) => trouver(x)!);
  const fil = <FilAriane items={[...(parent ? [{ nom: parent.nom, url: `/${parent.slug}` }] : []), { nom: g.nom, url: `/${g.slug}` }]} />;
  return (
    <>
      {v.sorte === "dos" || v.sorte === "matieres" ? (
        <section className={"pl gd gd-" + v.sorte}><div className="in">
          {fil}<h1>{fr(g.h1)}</h1>
          {v.sorte === "dos" ? <Dos /> : <Matieres />}
          <div className="gd-i2"><p>{fr(g.intro)}</p><Appel /></div>
        </div></section>
      ) : (
        <Affiche fil={fil} titre={fr(g.h1)} photo={<VisuelGuide slug={slug} />} className={v.sorte ? "af-" + v.sorte : ""}>
          <p>{fr(g.intro)}</p><Appel />
          {v.sorte === "tailles" && <Tailles dim={v.dim || []} />}{v.sorte === "eclate" && <Pieces />}
        </Affiche>
      )}
      <Services />
      <section className="pl gd-p" id="produits"><div className="in">
        <h2>{v.titre}</h2>
        <div className={"grille n" + produits.length}>{produits.map((p) => <CarteAchat key={p.slug} p={p} dimVoulue={v.dim?.[0]} />)}</div>
      </div></section>
      <section className="pl gd-s"><div className="in">
        {g.sections.map((s) => <div key={s.h2}><h2>{fr(s.h2)}</h2><div>{s.p.map((t) => <p key={t.slice(0, 30)}>{fr(t)}</p>)}</div></div>)}
      </div></section>
      {v.outil === "chambre" && <TailleChambre depart={v.dim?.[0]} />}
      {v.outil === "questions" && <GuideMatelas />}
      {v.outil === "composer" && <ComposeLit />}
      <Questions faq={g.faq} titre="Questions fréquentes" />
      <Rappel />
      <nav className="pl gd-a" aria-labelledby="gd-a"><div className="in">
        <h2 id="gd-a">Voir aussi</h2>
        <ul>
          {autres.map((x) => <li key={x.slug}><Link href={`/${x.slug}`}><span className="gd-i"><VignetteGuide n={VISUELS[x.slug].img} /></span>{x.nom}</Link></li>)}
          {parent && <li className="gd-tous"><Link href={`/${parent.slug}`}>Tous nos {parent.nom.toLowerCase()}</Link></li>}
        </ul>
      </div></nav>
    </>
  );
}
