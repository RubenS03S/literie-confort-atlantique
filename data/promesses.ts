// Les quatre promesses de la maison. Le même texte sert en grand sur l'accueil et en petit sur les autres pages.
// Les images sont fabriquées (docs/photos.md) : public/promesses/<image>.webp, et la même en petit dans public/promesses/m/.
export type Promesse = {
  cle: "livre" | "installe" | "repris" | "essai";
  titre: string;
  fort?: string; // le début du titre, écrit plus gros
  texte: string;
  img: string;
  l: number;
  h: number;
};

export const PROMESSES: Promesse[] = [
  { cle: "livre", titre: "Livraison gratuite", texte: "À 100 km autour de Nantes", img: "camion", l: 1300, h: 676 },
  { cle: "installe", titre: "Installé chez vous", texte: "Dans la chambre, cartons emportés", img: "lit", l: 1187, h: 748 },
  { cle: "repris", titre: "Ancien lit repris", texte: "Gratuit, le jour même", img: "diable", l: 700, h: 919 },
  { cle: "essai", titre: "14 jours pour changer d'avis", fort: "14 jours", texte: "Même si le matelas est déballé", img: "deballe", l: 1300, h: 612 },
];
