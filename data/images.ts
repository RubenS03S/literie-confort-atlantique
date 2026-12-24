// Les images de la boutique, produit par produit. Pour changer une photo : remplacer le fichier, garder le même nom.
// public/produits/ : grande image. public/produits/m/ : la même en petit, pour les téléphones.

export type Vue = {
  src: string;
  petite?: string; // la même image en petit
  alt: string;
  l: number; // largeur de l'image, en pixels
  h: number; // hauteur
  fond?: boolean; // image sans fond : elle se pose sur le gris clair des cases
  couleur?: string; // fauteuils : la couleur montrée
};

const produit = (nom: string, alt: string, l: number, h: number, fond = false): Vue => ({
  src: `/produits/${nom}.webp`,
  petite: `/produits/m/${nom}.webp`,
  alt,
  l,
  h,
  fond,
});
const photo = (modele: "paris" | "bordeaux", n: number, alt: string, couleur: string): Vue => ({
  src: `/photos/fauteuil-releveur-electrique-${modele}-${String(n).padStart(2, "0")}.webp`,
  petite: `/photos/m/fauteuil-releveur-electrique-${modele}-${String(n).padStart(2, "0")}.webp`,
  alt,
  l: 1600,
  h: 1067,
  couleur,
});

// La première vue est celle de la case dans la boutique.
export const VUES: Record<string, Vue[]> = {
  "matelas-mousse-21-cm": [
    produit("matelas-mousse-21-cm", "Matelas mousse 21 cm", 1600, 800, true),
    produit("matelas-mousse-21-cm-chambre", "Matelas mousse 21 cm posé sur un sommier, avec deux oreillers", 1250, 938),
    produit("matelas-mousse-21-cm-pres", "Le tissu et la poignée du matelas mousse, de près", 1250, 938),
  ],
  "matelas-latex-mal-de-dos": [
    produit("matelas-latex-mal-de-dos", "Matelas latex spécial mal de dos", 1600, 800, true),
    produit("matelas-latex-mal-de-dos-chambre", "Matelas latex posé sur un sommier, avec deux oreillers", 1250, 938),
    produit("matelas-latex-mal-de-dos-pres", "Le tissu et la poignée du matelas latex, de près", 1250, 938),
  ],
  sommier: [
    produit("sommier", "Sommier tapissier gris sur pieds en bois", 1200, 1200, true),
    produit("sommier-chambre", "Le sommier avec un matelas posé dessus", 1250, 938),
    produit("sommier-pres", "Le tissu et le pied en bois du sommier, de près", 1250, 938),
  ],
  "surmatelas-royal-palace": [
    produit("surmatelas-royal-palace", "Surmatelas Royal Palace, 7 cm de mémoire de forme", 1200, 1200, true),
    produit("surmatelas-royal-palace-chambre", "Le surmatelas posé sur un matelas", 1250, 938),
    produit("surmatelas-royal-palace-pres", "Le surmatelas de près, sur le matelas", 1250, 938),
    {
      src: "/photos/surmatelas-grand-confort-nantes.webp",
      petite: "/photos/m/surmatelas-grand-confort-nantes.webp",
      alt: "Des mains déplient le surmatelas sur un tapis",
      l: 1600,
      h: 1066,
    },
  ],
  "oreiller-confort": [
    produit("oreiller-confort", "Oreiller confort 60 × 60", 1200, 1200, true),
    produit("oreiller-confort-chambre", "Des oreillers sur un lit fait", 772, 578),
    produit("oreiller-confort-pres", "Deux oreillers confort sur le lit", 1250, 938),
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
