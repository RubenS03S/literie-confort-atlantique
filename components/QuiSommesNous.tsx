// Qui sommes-nous : l'année des premiers matelas vendus, en matelas, contre le mur de la chambre. Et trois choses vraies, sans détour.
// Rien d'inventé ici : pas de photo d'équipe, pas de chiffre qu'on ne peut pas prouver.
import { Phone } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { fr } from "@/lib/typo";
import { Drapeau } from "./Francais";
import Titre from "./Titre";
import Vague from "./Vague";

const FAITS = [
  {
    titre: "On vous conseille vraiment",
    texte: "Quelques questions simples sur votre sommeil, et on vous dit quel modèle prendre, sans pousser au plus cher.",
  },
  {
    titre: "On vous livre nous-mêmes",
    texte: "On monte le lit dans la chambre, puis on repart avec l'ancien et les cartons. Gratuitement, à 100 km autour de Nantes.",
  },
  {
    drapeau: true,
    titre: "Fabrication française",
    texte: "Matelas garantis de 2 à 5 ans, sommiers garantis 10 ans, avec un certificat remis à la livraison. Le drapeau sur la fiche dit lesquels sont fabriqués en France.",
  },
];

export default function QuiSommesNous() {
  return (
    <section className="qui" id="qui-sommes-nous" aria-labelledby="qui-titre">
      <div className="qui-mur sur-bleu">
        <Vague haut sens={-1} />
        <picture>
          <source media="(min-width: 900px)" srcSet="/qui/2001-m.webp 1500w, /qui/2001.webp 2600w" sizes="100vw" width={2600} height={1200} />
          <img
            src="/qui/2001-tel.webp"
            alt="« 2001 » écrit avec quatre matelas, posés contre le mur d'une chambre bleue"
            width={1290}
            height={1060}
            loading="lazy"
          />
        </picture>
        <div className="in">
          <Titre id="qui-titre">Qui sommes-nous</Titre>
          <p className="qui-fort">{fr("Un magasin de literie à Nantes, sans le magasin.")}</p>
          <p className="qui-histoire">
            {fr(
              `Nos premiers matelas ont été vendus en 2001. Aujourd'hui, on vend la literie en direct, depuis notre bureau du ${SITE.adresse.rue.replace(/^Bureau \d+, /, "")}, à Nantes. Pas de vitrine à payer : c'est ce qui nous permet de garder des prix bas.`,
            )}
          </p>
        </div>
      </div>
      <div className="in qui-bas">
        <ul>
          {FAITS.map((f) => (
            <li key={f.titre}>
              <h3>
                {f.drapeau && <Drapeau />} {f.titre}
              </h3>
              <p>{fr(f.texte)}</p>
            </li>
          ))}
        </ul>
        {SITE.telephone && (
          <p className="qui-tel">
            <a className="bouton" href={`tel:${SITE.telephoneLien}`}>
              <Phone size={20} aria-hidden /> {SITE.telephone}
            </a>
            <span>{fr(SITE.horaires)}</span>
          </p>
        )}
      </div>
    </section>
  );
}
