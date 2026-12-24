// Les photos de la boutique, article par article. Rien que de vraies photos du fournisseur, sauf mention contraire.
// Pour changer une photo : remplacer le fichier, garder le même nom (public/photos/ et la même en petit dans public/photos/m/).
// La première image de chaque article est son affiche : data/vitrine.ts et components/Poster.tsx.

export type Vue = {
  src: string;
  petite: string; // la même photo en petit
  alt: string;
  dit: string; // la légende, courte : ce qu'on voit
  l: number; // largeur de l'image, en pixels
  h: number; // hauteur
  couleur?: string; // fauteuils : la couleur montrée
  calculee?: boolean; // une image calculée, en attendant une vraie photo
};

const photo = (nom: string, alt: string, dit: string, l = 1500, h = 1000): Vue => ({
  src: `/photos/${nom}.webp`,
  petite: `/photos/m/${nom}.webp`,
  alt,
  dit,
  l,
  h,
});
const fauteuil = (modele: "paris" | "bordeaux", n: number, alt: string, dit: string, couleur: string): Vue => ({
  ...photo(`fauteuil-releveur-electrique-${modele}-${String(n).padStart(2, "0")}`, alt, dit, 1600, modele === "paris" && n === 2 ? 976 : 1067),
  couleur,
});

export const VUES: Record<string, Vue[]> = {
  "matelas-mousse-21-cm": [
    photo("matelas-mousse-21-cm-coin", "Le coin du matelas mousse, avec son liseré rayé", "Le liseré rayé, cousu tout autour", 840, 560),
    photo("matelas-mousse-21-cm-poignee", "La poignée noire du matelas mousse, de près", "Les poignées, pour le déplacer", 1500, 1000),
    photo("matelas-mousse-21-cm-tissu", "Le tissu matelassé du matelas mousse, de près", "Le tissu, matelassé en vagues", 600, 400),
  ],
  "matelas-latex-mal-de-dos": [
    photo("matelas-latex-coin", "Le coin du matelas latex, avec son tissu en relief", "Le bord, et sa bande qui laisse passer l'air", 1500, 1000),
    photo("matelas-latex-poignee", "La poignée grise du matelas latex, de près", "Les poignées, cousues sur le côté", 1500, 1000),
    photo("matelas-latex-tissu", "Le tissu en relief du matelas latex, de près", "Le tissu en relief, vu de près", 990, 660),
  ],
  sommier: [
    {
      src: "/affiches/sommier.webp",
      petite: "/affiches/sommier-m.webp",
      alt: "Le sommier dans une chambre",
      dit: "Posé dans la chambre",
      l: 1500,
      h: 1138,
      calculee: true,
    },
    {
      src: "/produits/sommier-pres.webp",
      petite: "/produits/m/sommier-pres.webp",
      alt: "Le tissu et le pied du sommier, de près",
      dit: "Le tissu et les pieds",
      l: 1250,
      h: 938,
      calculee: true,
    },
    {
      src: "/produits/sommier-chambre.webp",
      petite: "/produits/m/sommier-chambre.webp",
      alt: "Le sommier avec un matelas dessus",
      dit: "Avec un matelas dessus",
      l: 1250,
      h: 938,
      calculee: true,
    },
  ],
  "surmatelas-royal-palace": [
    photo("surmatelas-royal-palace-coin", "Le coin du surmatelas Royal Palace, de près", "Le coin, bien rond", 780, 520),
    photo("surmatelas-royal-palace-tissu", "Le tissu à petits galets du surmatelas Royal Palace", "Le tissu à petits galets", 600, 400),
    photo("surmatelas-royal-palace-entier", "Le surmatelas Royal Palace en entier", "Le surmatelas en entier", 1500, 1000),
  ],
  "oreiller-confort": [
    photo("oreiller-confort-60x60", "L'oreiller confort posé sur un parquet", "Bien gonflé, 60 × 60 cm", 1500, 1000),
    photo("oreiller-confort-couture", "Le coin et les coutures de l'oreiller confort", "Les coutures, ligne par ligne", 1500, 1000),
  ],
  "fauteuil-relax-paris": [
    fauteuil("paris", 2, "Fauteuil releveur Paris beige dans un salon", "Dans un salon", "Beige"),
    fauteuil("paris", 3, "Fauteuil releveur Paris beige, repose-pieds sorti", "Le repose-pieds sorti", "Beige"),
    fauteuil("paris", 1, "Fauteuil releveur Paris beige, assise relevée", "L'assise relevée", "Beige"),
    fauteuil("paris", 9, "L'accoudoir et la pochette du fauteuil Paris beige", "La pochette, sur le côté", "Beige"),
    fauteuil("paris", 10, "La télécommande du fauteuil Paris", "La télécommande", "Beige"),
    fauteuil("paris", 5, "Fauteuil releveur Paris gris, vu de côté", "En gris, vu de côté", "Gris"),
    fauteuil("paris", 6, "Fauteuil releveur Paris gris, allongé", "Allongé", "Gris"),
    fauteuil("paris", 4, "Fauteuil releveur Paris gris, vu de côté, assise relevée", "Il vous aide à vous lever", "Gris"),
    fauteuil("paris", 8, "Le dossier du fauteuil Paris gris", "Le dossier", "Gris"),
    fauteuil("paris", 7, "Le repose-pieds du fauteuil Paris gris", "Le repose-pieds", "Gris"),
  ],
  "fauteuil-relax-bordeaux": [
    fauteuil("bordeaux", 2, "Fauteuil releveur Bordeaux gris dans un salon", "Dans un salon", "Gris"),
    fauteuil("bordeaux", 3, "Fauteuil releveur Bordeaux gris, repose-pieds sorti", "Le repose-pieds sorti", "Gris"),
    fauteuil("bordeaux", 1, "Fauteuil releveur Bordeaux gris, assise relevée", "L'assise relevée", "Gris"),
    fauteuil("bordeaux", 8, "La pochette du fauteuil Bordeaux gris", "La pochette, sur le côté", "Gris"),
    fauteuil("bordeaux", 7, "Le repose-pieds du fauteuil Bordeaux gris", "Le repose-pieds", "Gris"),
    fauteuil("bordeaux", 5, "Fauteuil releveur Bordeaux beige, vu de côté", "En beige, vu de côté", "Beige"),
    fauteuil("bordeaux", 6, "Fauteuil releveur Bordeaux beige, allongé", "Allongé", "Beige"),
    fauteuil("bordeaux", 4, "Fauteuil releveur Bordeaux beige, vu de côté, assise relevée", "Il vous aide à vous lever", "Beige"),
    fauteuil("bordeaux", 9, "La têtière du fauteuil Bordeaux beige", "La têtière", "Beige"),
    fauteuil("bordeaux", 10, "La télécommande du fauteuil Bordeaux", "La télécommande", "Beige"),
  ],
};

/** Les fauteuils sans fond, assis, dans chaque couleur : taille en pixels, largeur à l'écran (centièmes de l'affiche), milieu du fauteuil dans la photo.
 *  Une couleur a été photographiée de trois quarts, l'autre de profil. */
export const FAUTEUILS: Record<string, { modele: string; vues: Record<string, { l: number; h: number; large: number; milieu: number }> }> = {
  "fauteuil-relax-paris": {
    modele: "paris",
    vues: { Beige: { l: 1297, h: 1358, large: 80, milieu: 46 }, Gris: { l: 1794, h: 1462, large: 99, milieu: 54 } },
  },
  "fauteuil-relax-bordeaux": {
    modele: "bordeaux",
    vues: { Gris: { l: 1283, h: 1285, large: 83, milieu: 46 }, Beige: { l: 1964, h: 1502, large: 99, milieu: 43 } },
  },
};

// Les catégories : le mot court du menu, et l'article qui la montre (data/vitrine.ts).
export const CATEGORIES = [
  { slug: "matelas", nom: "Matelas", article: "matelas-mousse-21-cm" },
  { slug: "sommiers", nom: "Sommiers", article: "sommier" },
  { slug: "accessoires-literie", nom: "Surmatelas", article: "surmatelas-royal-palace" },
  { slug: "oreillers-couettes", nom: "Oreillers", article: "oreiller-confort" },
  { slug: "fauteuils-releveurs", nom: "Fauteuils", article: "fauteuil-relax-paris" },
];

// « Pour aller avec » : ce qu'on propose sous chaque produit, avec la case « Le lit complet ».
export const AVEC: Record<string, string[]> = {
  "matelas-mousse-21-cm": ["sommier", "surmatelas-royal-palace", "oreiller-confort"],
  "matelas-latex-mal-de-dos": ["sommier", "surmatelas-royal-palace", "oreiller-confort"],
  sommier: ["matelas-mousse-21-cm", "matelas-latex-mal-de-dos", "oreiller-confort"],
  "surmatelas-royal-palace": ["matelas-mousse-21-cm", "sommier", "oreiller-confort"],
  "oreiller-confort": ["matelas-mousse-21-cm", "matelas-latex-mal-de-dos", "sommier"],
  "fauteuil-relax-paris": ["fauteuil-relax-bordeaux"],
  "fauteuil-relax-bordeaux": ["fauteuil-relax-paris"],
};
