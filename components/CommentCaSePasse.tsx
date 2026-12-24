// La livraison en trois images : ce que le client veut savoir avant d'acheter un matelas en ligne.
import Link from "next/link";
import Titre from "./Titre";
import Vague from "./Vague";

const ETAPES = [
  {
    img: "camion",
    lien: "/livraison-installation-gratuite",
    titre: "On fixe la date ensemble",
    texte: "Vous nous dites vos jours en général. On vous appelle, et on choisit la date avec vous.",
  },
  {
    img: "escalier",
    lien: "/livraison-installation-gratuite",
    titre: "On monte tout",
    texte: "Le matelas et le sommier, même à l'étage. Vous n'avez rien à porter.",
  },
  {
    img: "chambre",
    lien: "/reprise-ancienne-literie",
    titre: "On repart avec l'ancien",
    texte: "Le lit est installé dans la chambre. Les emballages et l'ancienne literie partent avec nous.",
  },
];

export default function CommentCaSePasse() {
  return (
    <section className="bloc passe avec-vague dessus" aria-labelledby="passe-titre">
      <Vague sens={-1} />
      <div className="in">
        <Titre id="passe-titre">Comment ça se passe</Titre>
        <ol>
          {ETAPES.map((e) => (
            <li key={e.img}>
              <Link href={e.lien}>
                <img
                  src={`/guides/m/${e.img}.webp`}
                  srcSet={`/guides/m/${e.img}.webp 640w, /guides/${e.img}.webp 1120w`}
                  sizes="(max-width: 899px) 76vw, 420px"
                  alt=""
                  width={1120}
                  height={840}
                  loading="lazy"
                />
                <h3>{e.titre}</h3>
              </Link>
              <p>{e.texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
