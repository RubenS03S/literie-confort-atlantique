import Link from "next/link";
import { VILLES, ZONES } from "@/data/villes";
import { meta } from "@/lib/seo";
import { FilAriane, Appel } from "@/components/ui";

export const metadata = meta({
  title: "Zone de livraison : 100 km autour de Nantes | Literie Confort Atlantique",
  description: "Livraison et installation de literie gratuites à Nantes, dans la métropole, sur la côte, dans le vignoble, le Choletais, à Angers et en Vendée.",
  path: "/zone-de-livraison",
});

export default function Zone() {
  const zones = Object.keys(ZONES) as (keyof typeof ZONES)[];
  return (
    <>
      <FilAriane items={[{ nom: "Zone de livraison", url: "/zone-de-livraison" }]} />
      <header className="entete-page">
        <h1>Notre zone de livraison : 100 km autour de Nantes</h1>
        <p className="intro">Livraison, installation et reprise de l'ancienne literie gratuites dans toutes ces communes, et toutes celles qui sont dans le rayon.</p>
      </header>
      {zones.map((z) => {
        const v = VILLES.filter((x) => x.zone === z);
        if (!v.length) return null;
        return (
          <section key={z} className="texte">
            <h2>{ZONES[z].charAt(0).toUpperCase() + ZONES[z].slice(1)}</h2>
            <ul>{v.map((x) => <li key={x.slug}><Link href={`/literie-${x.slug}`}>Literie {x.nom} ({x.cp})</Link></li>)}</ul>
          </section>
        );
      })}
      <p>Votre commune n'est pas dans la liste ? Si elle est à moins de 100 km de Nantes, on vous livre aussi.</p>
      <Appel />
    </>
  );
}
