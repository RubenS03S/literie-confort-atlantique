// La vitrine de l'accueil : tout ce qui se vend, un article à la fois, dans l'ordre où on les fait glisser.
// Une couleur, un mot géant et une image sans fond par article. Les couleurs (.monde-…) sont dans app/globals.css.
// Pour changer une image : public/vitrine/<nom>.webp et la même en petit dans public/vitrine/m/.

export type Article = {
  slug: string; // le produit, dans data/catalogue.ts
  nom: string; // le nom court, écrit sous l'article
  mot: string; // le mot géant
  monde: string; // sa couleur
  img: string; // le nom de l'image
  l: number; // taille de l'image, en pixels
  h: number;
  dit: string; // une seule phrase
  quoi: string; // ce que c'est, en trois mots : la ligne sous le nom, dans le catalogue
  debout?: boolean; // un article plus haut que large : les fauteuils
};

export const ARTICLES: Article[] = [
  {
    slug: "matelas-mousse-21-cm",
    nom: "Matelas mousse 21 cm",
    mot: "MOUSSE",
    monde: "monde-mousse",
    img: "mousse",
    l: 1798,
    h: 904,
    dit: "Ferme, fabriqué en France. 15 jours pour l'essayer.",
    quoi: "Ferme, fabriqué en France",
  },
  {
    slug: "matelas-latex-mal-de-dos",
    nom: "Matelas latex mal de dos",
    mot: "LATEX",
    monde: "monde-latex",
    img: "latex",
    l: 1799,
    h: 812,
    dit: "Il soutient le dos et reste souple aux épaules.",
    quoi: "Soutient le dos, souple aux épaules",
  },
  {
    slug: "sommier",
    nom: "Sommier",
    mot: "SOMMIER",
    monde: "monde-sommier",
    img: "sommier",
    l: 1560,
    h: 835,
    dit: "Fabriqué en France. On le monte dans votre chambre.",
    quoi: "Il porte le matelas, monté chez vous",
  },
  {
    slug: "surmatelas-royal-palace",
    nom: "Surmatelas Royal Palace",
    mot: "ROYAL",
    monde: "monde-royal",
    img: "royal",
    l: 1560,
    h: 888,
    dit: "7 cm de mémoire de forme, à poser sur votre matelas.",
    quoi: "7 cm, à poser sur votre matelas",
  },
  {
    slug: "oreiller-confort",
    nom: "Oreiller confort",
    mot: "OREILLER",
    monde: "monde-oreiller",
    img: "oreiller",
    l: 1560,
    h: 1042,
    dit: "La nuque bien soutenue, la tête bien posée.",
    quoi: "Moelleux, il soutient la nuque",
  },
  {
    slug: "fauteuil-relax-paris",
    nom: "Fauteuil releveur Paris",
    mot: "PARIS",
    monde: "monde-paris",
    img: "paris",
    l: 1380,
    h: 1408,
    dit: "Il s'allonge et vous aide à vous lever.",
    quoi: "Électrique, il vous aide à vous lever",
    debout: true,
  },
  {
    slug: "fauteuil-relax-bordeaux",
    nom: "Fauteuil releveur Bordeaux",
    mot: "BORDEAUX",
    monde: "monde-bordeaux",
    img: "bordeaux",
    l: 1380,
    h: 1365,
    dit: "Le dos et les jambes se règlent séparément.",
    quoi: "Électrique, dos et jambes réglés à part",
    debout: true,
  },
];

export const articleDe = (slug: string) => ARTICLES.find((a) => a.slug === slug)!;
/** trois tailles de chaque image : petite, moyenne (dossier g/, pour les téléphones récents), grande */
export const imagesDe = (a: Article) =>
  `/vitrine/m/${a.img}.webp ${a.debout ? 700 : 900}w, /vitrine/g/${a.img}.webp ${a.debout ? 960 : 1300}w, /vitrine/${a.img}.webp ${a.l}w`;
