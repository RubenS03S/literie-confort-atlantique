import Link from "next/link";
import Rappel from "@/components/Rappel";
import Zone from "@/components/Zone";
import { FilAriane } from "@/components/ui";
import { VILLES, ZONES } from "@/data/villes";
import { CARTE_VILLES } from "@/lib/carte";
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
      <Zone villes={CARTE_VILLES} titre="h1" fil={<FilAriane items={[{ nom: "Zone de livraison", url: "/zone-de-livraison" }]} />} />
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
      <div className="bloc in">
        <Rappel titre="Votre commune n'est pas dans la liste ?" texte="Demandez-nous, on vous dit tout de suite si on livre chez vous." />
      </div>
    </>
  );
}
