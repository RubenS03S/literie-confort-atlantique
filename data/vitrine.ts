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
  /** dans le catalogue, mais pas dans le haut de l'accueil */ horsVitrine?: boolean;
  debout?: boolean; // un article plus haut que large : les fauteuils
};

export const ARTICLES: Article[] = [
  {
    slug: "matelas-mousse-19-cm",
    nom: "Matelas mousse 19 cm",
    mot: "MOUSSE",
    monde: "monde-mousse",
    img: "mousse",
    l: 1798,
    h: 904,
    dit: "Mousse haute densité, confort ferme. Garantie 2 ans, 15 jours pour l'essayer.",
    quoi: "Mousse haute densité, ferme",
  },
  {
    slug: "matelas-confort-25-cm",
    nom: "Matelas Confort 25 cm",
    mot: "CONFORT",
    monde: "monde-confort",
    img: "confort",
    l: 1800,
    h: 759,
    dit: "Mémoire de forme dessus, mousse haute densité dessous.",
    quoi: "25 cm, doux dessus, ferme dessous",
  },
  {
    slug: "matelas-premium-special-dos",
    nom: "Confort Premium, spécial dos",
    mot: "SPÉCIAL DOS",
    monde: "monde-premium",
    img: "premium",
    l: 1799,
    h: 812,
    dit: "Il tient le dos et reste doux aux épaules.",
    quoi: "Le dos bien tenu, 5 cm de mémoire de forme",
  },
  {
    slug: "matelas-latex",
    nom: "Matelas latex",
    mot: "LATEX",
    monde: "monde-latex",
    img: "latex",
    l: 1800,
    h: 748,
    dit: "Latex, mémoire de forme et mousse haute densité.",
    quoi: "Souple et aéré, trois matières en une",
    horsVitrine: true,
  },
  {
    slug: "matelas-grand-luxe-30-cm",
    nom: "Matelas Grand Luxe 30 cm",
    mot: "LUXE",
    monde: "monde-luxe",
    img: "luxe",
    l: 1800,
    h: 936,
    dit: "Ressorts ensachés, surmatelas intégré.",
    quoi: "Le plus épais, 30 cm de confort",
    horsVitrine: true,
  },
  {
    slug: "matelas-terre-d-origine",
    nom: "Matelas Terre d'Origine",
    mot: "ORIGINE",
    monde: "monde-terre",
    img: "terre",
    l: 1800,
    h: 959,
    dit: "Fait à la main : lin, latex et poils de chameau.",
    quoi: "Fait à la main, matières naturelles",
    horsVitrine: true,
  },
  {
    // l'offre matelas + sommier : seulement pour le panier et les e-mails
    slug: "ensemble-mousse-sommier",
    nom: "Matelas mousse + sommier",
    mot: "",
    monde: "monde-mousse",
    img: "ensemble",
    l: 1500,
    h: 1141,
    dit: "Le matelas mousse 19 cm et son sommier à lattes.",
    quoi: "Matelas mousse et sommier à lattes",
    horsVitrine: true,
  },
  {
    slug: "sommier-cadre-a-lattes",
    nom: "Sommier cadre à lattes",
    mot: "LATTES",
    monde: "monde-lattes",
    img: "lattes",
    l: 1800,
    h: 1051,
    dit: "Le premier prix, avec les pieds inclus.",
    quoi: "Lattes en bois, pieds inclus",
    horsVitrine: true,
  },
  {
    slug: "sommier",
    nom: "Sommier tapissier à lattes",
    mot: "SOMMIER",
    monde: "monde-sommier",
    img: "sommier-confort",
    l: 1800,
    h: 872,
    dit: "Lattes de soutien renforcé, pieds inclus.",
    quoi: "Lattes de soutien renforcé, pieds inclus",
  },
  {
    slug: "sommier-luxe",
    nom: "Sommier tapissier Luxe",
    mot: "LUXE",
    monde: "monde-sommier-luxe",
    img: "sommier-luxe",
    l: 1800,
    h: 941,
    dit: "Dessus plat, beau tissu, pieds en bois clair.",
    quoi: "Dessus plat, pieds en bois clair",
    horsVitrine: true,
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

/** ceux qu'on fait glisser en haut de l'accueil */
export const EN_VITRINE = ARTICLES.filter((a) => !a.horsVitrine);
export const articleDe = (slug: string) => ARTICLES.find((a) => a.slug === slug)!;
/** trois tailles de chaque image : petite, moyenne (dossier g/, pour les téléphones récents), grande */
export const imagesDe = (a: Article) =>
  `/vitrine/m/${a.img}.webp ${a.debout ? 700 : 900}w, /vitrine/g/${a.img}.webp ${a.debout ? 960 : 1300}w, /vitrine/${a.img}.webp ${a.l}w`;
