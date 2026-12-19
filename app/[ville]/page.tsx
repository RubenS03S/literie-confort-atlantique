import { notFound } from "next/navigation";
import Link from "next/link";
import { VILLES, ZONES } from "@/data/villes";
import { RAYONS } from "@/data/catalogue";
import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";
import { FilAriane, Engagements, Faq, Appel } from "@/components/ui";

export const dynamicParams = false;
export function generateStaticParams() {
  return VILLES.map((v) => ({ ville: `literie-${v.slug}` }));
}

const trouver = (param: string) => VILLES.find((v) => `literie-${v.slug}` === param);

export async function generateMetadata({ params }: { params: Promise<{ ville: string }> }) {
  const v = trouver((await params).ville);
  if (!v) return {};
  return meta({
    title: `Literie ${v.nom} : matelas livré et installé | ${SITE.nom}`,
    description: `Matelas, sommiers et literie à ${v.nom} (${v.cp}) : livraison et installation gratuites, reprise de votre ancienne literie. ${SITE.slogan}.`,
    path: `/literie-${v.slug}`,
  });
}

export default async function PageVille({ params }: { params: Promise<{ ville: string }> }) {
  const v = trouver((await params).ville);
  if (!v) notFound();
  const voisines = VILLES.filter((x) => x.zone === v.zone && x.slug !== v.slug).slice(0, 5);
  return (
    <>
      <FilAriane items={[{ nom: "Zone de livraison", url: "/zone-de-livraison" }, { nom: `Literie ${v.nom}`, url: `/literie-${v.slug}` }]} />
      <header className="entete-page">
        <h1>Literie à {v.nom} : matelas et sommiers livrés et installés</h1>
        <p className="intro">{v.accroche}</p>
        <Appel />
      </header>
      <section className="texte">
        {v.texte.map((t) => <p key={t.slice(0, 30)}>{t}</p>)}
      </section>
      <Engagements />
      <section className="texte">
        <h2>Toute la literie livrée à {v.nom}</h2>
        <ul>
          {RAYONS.map((r) => <li key={r.slug}><Link href={`/${r.slug}`}>{r.nom}</Link></li>)}
        </ul>
      </section>
      <Faq faq={v.faq} titre={`Vos questions à ${v.nom}`} />
      {voisines.length > 0 && (
        <nav className="villes-voisines" aria-label="Communes proches">
          <h2>On livre aussi dans {ZONES[v.zone]}</h2>
          <ul>{voisines.map((x) => <li key={x.slug}><Link href={`/literie-${x.slug}`}>Literie {x.nom}</Link></li>)}</ul>
        </nav>
      )}
    </>
  );
}
