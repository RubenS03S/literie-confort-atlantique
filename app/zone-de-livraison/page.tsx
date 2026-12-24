import Link from "next/link";
import CodePostal from "@/components/CodePostal";
import Rappel from "@/components/Rappel";
import { FilAriane } from "@/components/ui";
import { VILLES, ZONES } from "@/data/villes";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Zone de livraison : 100 km autour de Nantes | Literie Confort Atlantique",
  description:
    "Livraison et installation de literie gratuites à Nantes, dans la métropole, sur la côte, dans le vignoble, le Choletais, à Angers et en Vendée.",
  path: "/zone-de-livraison",
});

export default function PageZone() {
  const zones = Object.keys(ZONES) as (keyof typeof ZONES)[];
  return (
    <>
      <div className="in page-tete">
        <FilAriane items={[{ nom: "Zone de livraison", url: "/zone-de-livraison" }]} />
        <h1>On livre à 100 km autour de Nantes</h1>
        <p>Livraison, installation et reprise de l'ancienne literie gratuites dans toutes ces communes, et dans toutes celles qui sont dans le rayon.</p>
        <CodePostal grand />
      </div>
      <section className="bloc zones">
        <div className="in">
          {zones.map((z) => {
            const villes = VILLES.filter((x) => x.zone === z);
            return (
              villes.length > 0 && (
                <div key={z}>
                  <h2>{ZONES[z].charAt(0).toUpperCase() + ZONES[z].slice(1)}</h2>
                  <ul>
                    {villes.map((x) => (
                      <li key={x.slug}>
                        <Link href={`/literie-${x.slug}`}>
                          Literie {x.nom} <span>{x.cp}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            );
          })}
        </div>
      </section>
      <Rappel titre="Votre commune n'est pas dans la liste ?" />
    </>
  );
}
