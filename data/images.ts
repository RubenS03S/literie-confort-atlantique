// Les images de la boutique, produit par produit. Pour changer une photo : remplacer le fichier, garder le même nom.
// public/affiches/ et public/produits/ : les images de la chambre bleue. public/photos/ : les vraies photos.
// Le haut de l'accueil a sa propre liste, data/vitrine.ts. Les fauteuils en grand sont dans components/Fauteuils.tsx.

export type Vue = {
  src: string;
  petite?: string; // la même image en petit
  alt: string;
  l: number; // largeur de l'image, en pixels
  h: number; // hauteur
  fond?: boolean; // image sans fond : elle se pose sur le bleu très clair des cases
  couleur?: string; // fauteuils : la couleur montrée
  scene?: boolean; // l'affiche du matelas : sa couleur et son mot géant (voir AFFICHES)
  direct?: boolean; // le lit en direct, dans la chambre : il change de taille avec le choix du client
};

// Les deux matelas ont leur affiche : une couleur, un mot géant, et la vraie photo détourée devant.
// Les couleurs sont dans app/globals.css (.monde-mousse et .monde-latex).
export const AFFICHES: Record<string, { mot: string; monde: string; img: string; petite: string; l: number; h: number; dit: string }> = {
  "matelas-mousse-21-cm": {
    mot: "MOUSSE",
    monde: "monde-mousse",
    img: "/vitrine/mousse.webp",
    petite: "/vitrine/m/mousse.webp",
    l: 1798,
    h: 904,
    dit: "Ferme, 21 cm d'épaisseur. 15 jours pour l'essayer.",
  },
  "matelas-latex-mal-de-dos": {
    mot: "LATEX",
    monde: "monde-latex",
    img: "/vitrine/latex.webp",
    petite: "/vitrine/m/latex.webp",
    l: 1799,
    h: 812,
    dit: "Il soutient le dos et reste souple aux épaules.",
  },
};

const produit = (nom: string, alt: string, l: number, h: number, fond = false): Vue => ({
  src: `/produits/${nom}.webp`,
  petite: `/produits/m/${nom}.webp`,
  alt,
  l,
  h,
  fond,
});
const affiche = (nom: string, alt: string, l = 1500, h = 1138): Vue => ({ src: `/affiches/${nom}.webp`, petite: `/affiches/${nom}-m.webp`, alt, l, h });
const scene = (slug: string, alt: string): Vue => ({
  src: AFFICHES[slug].img,
  petite: AFFICHES[slug].petite,
  alt,
  l: AFFICHES[slug].l,
  h: AFFICHES[slug].h,
  scene: true,
});
const direct = (slug: string, alt: string): Vue => ({ ...produit(`${slug}-chambre`, alt, 1250, 938), direct: true });
const photo = (modele: "paris" | "bordeaux", n: number, alt: string, couleur: string): Vue => ({
  src: `/photos/fauteuil-releveur-electrique-${modele}-${String(n).padStart(2, "0")}.webp`,
  petite: `/photos/m/fauteuil-releveur-electrique-${modele}-${String(n).padStart(2, "0")}.webp`,
  alt,
  l: 1600,
  h: modele === "paris" && n === 2 ? 976 : 1067,
  couleur,
});

// La première vue est celle de la case dans la boutique.
export const VUES: Record<string, Vue[]> = {
  "matelas-mousse-21-cm": [
    scene("matelas-mousse-21-cm", "Matelas mousse 21 cm"),
    direct("matelas-mousse-21-cm", "Le matelas mousse sur un lit, à la taille choisie"),
    produit("matelas-mousse-21-cm-pres", "Le tissu et la poignée du matelas mousse, de près", 1250, 938),
  ],
  "matelas-latex-mal-de-dos": [
    scene("matelas-latex-mal-de-dos", "Matelas latex spécial mal de dos"),
    direct("matelas-latex-mal-de-dos", "Le matelas latex sur un lit, à la taille choisie"),
    produit("matelas-latex-mal-de-dos-pres", "Le tissu et la poignée du matelas latex, de près", 1250, 938),
  ],
  sommier: [
    affiche("sommier", "Le sommier tapissier gris, sur ses pieds en bois"),
    direct("sommier", "Le sommier avec un matelas, à la taille choisie"),
    produit("sommier-pres", "Le tissu et le pied en bois du sommier, de près", 1250, 938),
    produit("sommier", "Le sommier seul", 1200, 1200, true),
  ],
  "surmatelas-royal-palace": [
    affiche("surmatelas", "Le surmatelas Royal Palace posé sur un matelas"),
    direct("surmatelas-royal-palace", "Le surmatelas sur un lit, à la taille choisie"),
    produit("surmatelas-royal-palace-pres", "Le surmatelas de près, sur le matelas", 1250, 938),
    produit("surmatelas-royal-palace", "Le surmatelas seul, 7 cm de mémoire de forme", 1200, 1200, true),
    {
      src: "/photos/surmatelas-grand-confort-nantes.webp",
      petite: "/photos/m/surmatelas-grand-confort-nantes.webp",
      alt: "Des mains déplient le surmatelas sur un tapis",
      l: 1600,
      h: 1066,
    },
  ],
  "oreiller-confort": [
    affiche("oreiller", "Deux oreillers confort sur le lit", 1250, 938),
    produit("oreiller-confort-chambre", "Des oreillers sur un lit fait", 772, 578),
    produit("oreiller-confort", "L'oreiller seul, 60 × 60", 1200, 1200, true),
  ],
  "fauteuil-relax-paris": [
    photo("paris", 1, "Fauteuil releveur Paris beige, assise relevée", "Beige"),
    photo("paris", 2, "Fauteuil releveur Paris beige dans un salon", "Beige"),
    photo("paris", 3, "Fauteuil releveur Paris beige, repose-pieds sorti", "Beige"),
    photo("paris", 4, "Fauteuil releveur Paris gris, vu de côté, assise relevée", "Gris"),
    photo("paris", 5, "Fauteuil releveur Paris gris, vu de côté", "Gris"),
    photo("paris", 6, "Fauteuil releveur Paris gris, allongé", "Gris"),
    photo("paris", 7, "Le repose-pieds du fauteuil Paris gris", "Gris"),
    photo("paris", 8, "Le dossier du fauteuil Paris gris", "Gris"),
    photo("paris", 9, "L'accoudoir et la pochette du fauteuil Paris beige", "Beige"),
    photo("paris", 10, "La télécommande du fauteuil Paris", "Beige"),
  ],
  "fauteuil-relax-bordeaux": [
    photo("bordeaux", 1, "Fauteuil releveur Bordeaux gris, assise relevée", "Gris"),
    photo("bordeaux", 2, "Fauteuil releveur Bordeaux gris dans un salon", "Gris"),
    photo("bordeaux", 3, "Fauteuil releveur Bordeaux gris, repose-pieds sorti", "Gris"),
    photo("bordeaux", 4, "Fauteuil releveur Bordeaux beige, vu de côté, assise relevée", "Beige"),
    photo("bordeaux", 5, "Fauteuil releveur Bordeaux beige, vu de côté", "Beige"),
    photo("bordeaux", 6, "Fauteuil releveur Bordeaux beige, allongé", "Beige"),
    photo("bordeaux", 7, "Le repose-pieds du fauteuil Bordeaux gris", "Gris"),
    photo("bordeaux", 8, "La pochette du fauteuil Bordeaux gris", "Gris"),
    photo("bordeaux", 9, "La têtière du fauteuil Bordeaux beige", "Beige"),
    photo("bordeaux", 10, "La télécommande du fauteuil Bordeaux", "Beige"),
  ],
};

// Les catégories : le mot court du menu, et la petite image.
export const CATEGORIES = [
  { slug: "matelas", nom: "Matelas", img: "/rayons/matelas.webp" },
  { slug: "sommiers", nom: "Sommiers", img: "/rayons/sommiers.webp" },
  { slug: "accessoires-literie", nom: "Surmatelas", img: "/rayons/surmatelas.webp" },
  { slug: "oreillers-couettes", nom: "Oreillers", img: "/rayons/oreillers.webp" },
  { slug: "fauteuils-releveurs", nom: "Fauteuils", img: "/rayons/fauteuils.webp" },
];

// « Pour aller avec » : ce qu'on propose sous chaque produit, avec la case « Le lit complet ».
export const AVEC: Record<string, string[]> = {
  "matelas-mousse-21-cm": ["sommier", "surmatelas-royal-palace", "oreiller-confort"],
  "matelas-latex-mal-de-dos": ["sommier", "surmatelas-royal-palace", "oreiller-confort"],
  sommier: ["matelas-mousse-21-cm", "oreiller-confort"],
  "surmatelas-royal-palace": ["matelas-latex-mal-de-dos", "oreiller-confort"],
  "oreiller-confort": ["matelas-mousse-21-cm", "sommier"],
  "fauteuil-relax-paris": ["fauteuil-relax-bordeaux"],
  "fauteuil-relax-bordeaux": ["fauteuil-relax-paris"],
};
