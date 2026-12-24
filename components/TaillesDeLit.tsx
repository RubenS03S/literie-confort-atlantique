// « Quelle taille de lit ? » Le même lit, dans la même chambre, en trois largeurs.
import Link from "next/link";
import { fr } from "@/lib/typo";
import Titre from "./Titre";

const TAILLES = [
  { l: 90, dim: "90 × 190", pour: "Une personne", lien: "/matelas-90x190" },
  { l: 140, dim: "140 × 190", pour: "Deux personnes", lien: "/matelas-140x190" },
  { l: 160, dim: "160 × 200", pour: "Deux, au large", lien: "/matelas-160x200" },
];

export default function TaillesDeLit() {
  return (
    <section className="bloc tailles" id="tailles" aria-labelledby="tailles-titre">
      <div className="in">
        <Titre id="tailles-titre">{fr("Quelle taille de lit ?")}</Titre>
        <ul>
          {TAILLES.map((t) => (
            <li key={t.l}>
              <Link href={t.lien}>
                <img src={`/accueil/taille-${t.l}.webp`} alt="" width={720} height={720} loading="lazy" />
                <strong>{t.dim}</strong>
                <span>{t.pour}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
