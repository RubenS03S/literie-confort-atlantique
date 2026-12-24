// Ce qui est compris dans le prix. Sert sur l'accueil, les catégories et les villes.
import { ArrowUUpLeft, Recycle, Truck, Wrench } from "@phosphor-icons/react/dist/ssr";
import CodePostal from "./CodePostal";

const LISTE = [
  { Icone: Truck, titre: "Livraison gratuite", texte: "À 100 km autour de Nantes" },
  { Icone: Wrench, titre: "Installé chez vous", texte: "Dans la chambre, cartons emportés" },
  { Icone: Recycle, titre: "Ancien lit repris", texte: "Gratuit, le jour même" },
  { Icone: ArrowUUpLeft, titre: "14 jours pour changer d'avis", texte: "Même si le matelas est déballé" },
];

export default function Avantages({ codePostal = true }: { codePostal?: boolean }) {
  return (
    <section className="bloc avantages" aria-label="Compris dans le prix">
      <div className="in">
        <ul>
          {LISTE.map(({ Icone, titre, texte }) => (
            <li key={titre}>
              <Icone size={26} weight="light" aria-hidden />
              <strong>{titre}</strong>
              <span>{texte}</span>
            </li>
          ))}
        </ul>
        {codePostal && <CodePostal />}
      </div>
    </section>
  );
}
