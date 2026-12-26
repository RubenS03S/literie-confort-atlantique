// Les photos de la boutique, article par article. Rien que de vraies photos du fournisseur, sauf mention contraire.
// Pour changer une photo : remplacer le fichier, garder le même nom (public/photos/ et la même en petit dans public/photos/m/).
// Avant elles, dans l'ordre : l'article dans une chambre (CHAMBRE, plus bas), puis son affiche de couleur (components/Poster.tsx).

export type Vue = {
  src: string;
  petite: string; // la même photo en petit
  moyenne?: string; // et en moyen, pour les téléphones récents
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

// La photo du catalogue, et la première de la page de l'article : la vraie photo du fournisseur, posée dans une chambre calculée.
// Pour changer une image : public/rayon/<nom>.webp, et la même dans g/, m/ et p/.
const chambre = (nom: string, alt: string, dit: string, calculee = false): Vue => ({
  src: `/rayon/${nom}.webp`,
  moyenne: `/rayon/g/${nom}.webp`,
  petite: `/rayon/m/${nom}.webp`,
  alt,
  dit,
  l: 1600,
  h: 1200,
  calculee,
});
export const CHAMBRE: Record<string, Vue> = {
  "matelas-mousse-21-cm": chambre("mousse", "Le matelas mousse posé sur un sommier gris, dans une chambre bleue", "Dans la chambre"),
  "matelas-premium-special-dos": chambre("premium", "Le matelas Confort Premium posé sur un sommier gris, dans une chambre jaune", "Dans la chambre"),
  "matelas-confort-25-cm": chambre("confort", "Le matelas Confort 25 cm posé sur un sommier gris, dans une chambre jaune", "Dans la chambre"),
  "matelas-latex": chambre("latex", "Le matelas latex posé sur un sommier gris, dans une chambre bleue", "Dans la chambre"),
  "matelas-grand-luxe-30-cm": chambre("luxe", "Le matelas Grand Luxe posé sur un sommier gris, dans une chambre bleue", "Dans la chambre"),
  "matelas-terre-d-origine": chambre("terre", "Le matelas Terre d'Origine sur un lit brun à tête de lit matelassée", "Dans une chambre"),
  "sommier-cadre-a-lattes": chambre("lattes", "Le sommier à lattes, cadre noir et pieds ronds, dans une chambre jaune", "Dans la chambre, sans matelas"),
  sommier: chambre("sommier-confort", "Le sommier tapissier à lattes, en tissu gris foncé, dans une chambre bleu clair", "Dans la chambre, sans matelas"),
  "sommier-luxe": chambre("sommier-luxe", "Le sommier tapissier Luxe, dessus clair et pieds en bois, dans une chambre bleue", "Dans la chambre, sans matelas"),
  "surmatelas-royal-palace": chambre("royal", "Le surmatelas blanc posé sur un matelas en drap bleu", "Il se pose sur votre matelas"),
  "oreiller-confort": chambre("oreiller", "L'oreiller blanc posé sur un lit en drap jaune", "Sur le lit"),
};
export const LIT_COMPLET = chambre("lit", "Un lit complet : le sommier, le matelas et deux oreillers", "Le lit complet", true);

export const VUES: Record<string, Vue[]> = {
  "matelas-mousse-21-cm": [
    photo("matelas-mousse-21-cm-coin", "Le coin du matelas mousse, avec son liseré rayé", "Le liseré rayé, cousu tout autour", 840, 560),
    photo("matelas-mousse-21-cm-poignee", "La poignée noire du matelas mousse, de près", "Les poignées, pour le déplacer", 1500, 1000),
    photo("matelas-mousse-21-cm-tissu", "Le tissu matelassé du matelas mousse, de près", "Le tissu, matelassé en vagues", 600, 400),
  ],
  "matelas-premium-special-dos": [
    photo("matelas-premium-coin", "Le coin du matelas Confort Premium, avec son tissu en relief", "Le bord, et sa bande qui laisse passer l'air", 1500, 1000),
    photo("matelas-premium-poignee", "La poignée grise du matelas Confort Premium, de près", "Les poignées, cousues sur le côté", 1500, 1000),
    photo("matelas-premium-maille", "Le tissu en relief du matelas Confort Premium, de près", "Le tissu en relief, vu de près", 990, 660),
  ],
  "matelas-confort-25-cm": [
    photo("matelas-confort-coin", "Le coin du matelas Confort, avec sa bande d'aération grise", "Le coin, et la bande qui laisse passer l'air", 1024, 683),
    photo("matelas-confort-tissu", "Le tissu à petits galets du matelas Confort, matelassé en losanges", "Le tissu, matelassé en losanges", 1024, 683),
    photo("matelas-confort-entier", "Le matelas Confort en entier, sur fond blanc", "Le matelas en entier", 1024, 683),
  ],
  "matelas-latex": [
    photo("matelas-latex-bord", "Le bord du matelas latex, blanc dessus, gris chiné dessous", "Le bord, et son liseré orange", 1024, 683),
    photo("matelas-latex-tissu", "Le tissu blanc en relief du matelas latex, de près", "Le tissu en relief, vu de près", 1024, 683),
    photo("matelas-latex-entier", "Le matelas latex en entier, sur fond blanc", "Le matelas en entier", 1024, 683),
  ],
  "matelas-grand-luxe-30-cm": [
    photo("matelas-grand-luxe-coin", "Le coin du matelas Grand Luxe et son surmatelas brodé", "Le surmatelas brodé, posé dessus", 1024, 683),
    photo("matelas-grand-luxe-poignee", "La poignée du matelas Grand Luxe, sur son tour matelassé gris", "Le tour matelassé et ses poignées", 1024, 683),
    photo("matelas-grand-luxe-entier", "Le matelas Grand Luxe en entier, sur fond blanc", "Le matelas en entier", 1024, 683),
  ],
  "matelas-terre-d-origine": [
    photo("matelas-terre-d-origine-coin", "Le coin du matelas Terre d'Origine, ses capitons et son tissu brodé", "Les capitons et le tissu brodé", 1024, 683),
    photo("matelas-terre-d-origine-entier", "Le matelas Terre d'Origine en entier, sur fond blanc", "Le matelas en entier", 1024, 683),
  ],
  "sommier-cadre-a-lattes": [
    photo("sommier-cadre-a-lattes-entier", "Le sommier entier : cadre noir, lattes en bois, pieds ronds", "Le cadre entier, avec ses pieds", 1500, 1000),
    photo("sommier-cadre-a-lattes-pres", "Un coin du cadre noir, le pied rond et les lattes en bois", "Le coin, le pied et les lattes", 1200, 800),
  ],
  sommier: [
    photo("sommier-confort-entier", "Le sommier entier : cadre en tissu gris foncé, lattes en bois, pieds noirs", "Le sommier entier", 1500, 1000),
    photo("sommier-confort-pres", "Un coin du sommier : le tissu, le pied noir et les lattes", "Le tissu, le pied et les lattes", 1200, 800),
  ],
  "sommier-luxe": [
    photo("sommier-luxe-entier", "Le sommier entier : tissu gris foncé, dessus clair, quatre pieds en bois", "Le sommier entier", 1500, 1001),
    photo("sommier-luxe-pres", "Un coin du sommier Luxe : le tissu, le bord et le pied en bois clair", "Le tissu et le pied en bois", 1200, 800),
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
  "matelas-mousse-21-cm": ["sommier-cadre-a-lattes", "surmatelas-royal-palace", "oreiller-confort"],
  "matelas-confort-25-cm": ["sommier-luxe", "surmatelas-royal-palace", "oreiller-confort"],
  "matelas-premium-special-dos": ["sommier", "surmatelas-royal-palace", "oreiller-confort"],
  "matelas-latex": ["sommier", "oreiller-confort", "matelas-premium-special-dos"],
  "matelas-terre-d-origine": ["sommier-luxe", "oreiller-confort", "matelas-grand-luxe-30-cm"],
  "matelas-grand-luxe-30-cm": ["sommier", "oreiller-confort", "matelas-premium-special-dos"],
  "sommier-cadre-a-lattes": ["matelas-mousse-21-cm", "matelas-confort-25-cm", "oreiller-confort"],
  sommier: ["matelas-premium-special-dos", "matelas-latex", "oreiller-confort"],
  "sommier-luxe": ["matelas-confort-25-cm", "matelas-terre-d-origine", "oreiller-confort"],
  "surmatelas-royal-palace": ["matelas-mousse-21-cm", "sommier", "oreiller-confort"],
  "oreiller-confort": ["matelas-mousse-21-cm", "matelas-premium-special-dos", "sommier"],
  "fauteuil-relax-paris": ["fauteuil-relax-bordeaux"],
  "fauteuil-relax-bordeaux": ["fauteuil-relax-paris"],
};

/** La photo d'un article dans le catalogue, et celle qu'on découvre en passant la souris dessus. */
export const photoDe = (slug: string): Vue => CHAMBRE[slug] ?? VUES[slug][0];
export const secondeDe = (slug: string): Vue | undefined => VUES[slug]?.[CHAMBRE[slug] ? 0 : 1];
/** les trois tailles d'une photo, pour que chaque écran prenne la sienne */
export const taillesDe = (v: Vue) => (v.moyenne ? `${v.petite} 720w, ${v.moyenne} 1200w, ${v.src} ${v.l}w` : `${v.petite} 800w, ${v.src} ${v.l}w`);
