// La page de chaque article : ses mesures, ses chiffres, ce qui le rend différent, ses questions.
// Rien d'inventé : tout vient du catalogue (data/catalogue.ts) et de la fiche du fournisseur pour le même article.
export type Trait = {
  /** une ligne de mesure posée sur la photo, en pixels de la photo */
  de: [number, number];
  a: [number, number];
  /** « largeur » et « longueur » : le nombre suit la taille choisie en haut de la page */
  dit: string;
  /** où écrire la mesure */
  ou: [number, number];
  cale?: "start" | "middle" | "end";
  /** seulement sur ordinateur, quand le téléphone montre l'article de tout près */
  large?: boolean;
};
type Cadre = [number, number, number, number];
export type PageArticle = {
  /** la photo avec ses mesures : le cadre (x, y, largeur, hauteur) autour de la photo, puis les lignes et la taille du texte.
      `pres` : au téléphone, un cadre plus serré, d'un bord à l'autre de l'écran */
  mesure: { cadre: Cadre; pres?: Cadre; traits: Trait[]; texte: number };
  titre: string; // le titre de la bande de couleur
  faits: { gros: string; petit: string }[];
  /** la partie qui n'appartient qu'à lui */
  propre: { titre: string; texte: string; lignes?: [string, string][]; img?: { src: string; petite: string; alt: string; l: number; h: number } };
  faq: { q: string; a: string }[];
};

const REPRISE = {
  q: "Reprenez-vous l'ancien ?",
  a: "Oui. On repart avec votre ancienne literie le jour de la livraison, gratuitement, avec tous les emballages.",
};
const DATE = {
  q: "Quand est-ce que je suis livré ?",
  a: "À la commande, vous nous dites les jours où vous êtes chez vous en général. On vous appelle ensuite pour fixer la date ensemble.",
};
const SOMMIER = {
  q: "Puis-je garder mon sommier ?",
  a: "Oui, s'il est en bon état. On vous dit franchement s'il vaut mieux le changer : un sommier fatigué abîme un matelas neuf.",
};

export const PAGES: Record<string, PageArticle> = {
  "matelas-mousse-21-cm": {
    mesure: {
      cadre: [-40, 0, 1880, 900],
      pres: [430, 60, 950, 830],
      traits: [
        { de: [905, 558], a: [905, 726], dit: "21 cm", ou: [905, 864], cale: "middle" },
        { de: [62, 316], a: [760, 720], dit: "longueur", ou: [370, 626], cale: "end", large: true },
        { de: [1052, 727], a: [1598, 432], dit: "largeur", ou: [1372, 690], cale: "start", large: true },
      ],
      texte: 116,
    },
    titre: "Épais, ferme, et au meilleur prix",
    faits: [
      { gros: "3 tailles", petit: "90, 140 et 160 de large" },
      { gros: "Ferme", petit: "un soutien régulier" },
      { gros: "15 jours", petit: "pour l'essayer chez vous" },
      { gros: "France", petit: "c'est là qu'il est fabriqué" },
    ],
    propre: {
      titre: "Essayez-le 15 jours chez vous",
      texte: "On ne choisit pas un matelas en deux minutes. Dormez dessus chez vous : s'il ne vous convient pas, on vous rembourse.",
    },
    faq: [
      {
        q: "Comment marche l'essai de 15 jours ?",
        a: "Vous dormez dessus chez vous pendant 15 jours. S'il ne vous convient pas, vous nous le dites et on vous rembourse.",
      },
      SOMMIER,
      REPRISE,
      DATE,
    ],
  },
  "matelas-latex-mal-de-dos": {
    mesure: {
      cadre: [-50, 30, 1850, 730],
      traits: [
        { de: [88, 290], a: [703, 685], dit: "longueur", ou: [356, 606], cale: "end" },
        { de: [808, 687], a: [1578, 437], dit: "largeur", ou: [1236, 690], cale: "start" },
      ],
      texte: 104,
    },
    titre: "Pensé pour le mal de dos",
    faits: [
      { gros: "Le dos", petit: "soutenu sur toute la longueur" },
      { gros: "Souple", petit: "aux épaules et aux hanches" },
      { gros: "Latex", petit: "une matière aérée et durable" },
      { gros: "France", petit: "c'est là qu'il est fabriqué" },
    ],
    propre: {
      titre: "La colonne reste droite",
      texte:
        "Quand un matelas est trop mou, le bassin s'enfonce et le dos se tord. Ici, les épaules et les hanches s'enfoncent juste ce qu'il faut, et la colonne reste droite.",
      img: {
        src: "/guides/dos-juste-pres.webp",
        petite: "/guides/m/dos-juste-pres.webp",
        alt: "Une personne allongée sur le côté : la colonne reste droite",
        l: 920,
        h: 590,
      },
    },
    faq: [
      {
        q: "Est-ce le bon matelas pour mon dos ?",
        a: "Il soutient bien le dos et reste souple aux épaules. Appelez-nous : selon votre poids et votre façon de dormir, on vous dit franchement s'il vous convient.",
      },
      SOMMIER,
      REPRISE,
      DATE,
    ],
  },
  sommier: {
    mesure: {
      cadre: [30, -10, 1580, 820],
      traits: [
        { de: [120, 381], a: [770, 753], dit: "longueur", ou: [404, 690], cale: "end" },
        { de: [896, 761], a: [1461, 503], dit: "largeur", ou: [1236, 766], cale: "start" },
      ],
      texte: 92,
    },
    titre: "La base d'un bon lit",
    faits: [
      { gros: "Monté", petit: "dans votre chambre, même à l'étage" },
      { gros: "3 tailles", petit: "90, 140 et 160 de large" },
      { gros: "Repris", petit: "on repart avec l'ancien" },
      { gros: "France", petit: "c'est là qu'il est fabriqué" },
    ],
    propre: {
      titre: "À la taille du matelas",
      texte: "Touchez une taille, le lit change. On monte le sommier dans votre chambre et on pose le matelas dessus.",
    },
    faq: [
      { q: "Le montage est-il compris ?", a: "Oui. On installe le sommier et le matelas dans la chambre, et on retire les emballages." },
      SOMMIER,
      REPRISE,
      DATE,
    ],
  },
  "surmatelas-royal-palace": {
    mesure: {
      cadre: [-60, 0, 1700, 990],
      pres: [330, 270, 740, 660],
      traits: [
        { de: [704, 806], a: [704, 872], dit: "7 cm", ou: [574, 900], cale: "end" },
        { de: [-6, 302], a: [470, 768], dit: "longueur", ou: [190, 640], cale: "end", large: true },
        { de: [780, 904], a: [1560, 482], dit: "largeur", ou: [1240, 830], cale: "start", large: true },
      ],
      texte: 100,
    },
    titre: "Un grand confort en plus",
    faits: [
      { gros: "Mémoire", petit: "de forme, sur 7 cm" },
      { gros: "30 °C", petit: "la housse se lave en machine" },
      { gros: "4 attaches", petit: "il reste bien en place" },
      { gros: "CertiPUR", petit: "mousse certifiée, tissu Oeko-Tex" },
    ],
    propre: {
      titre: "Votre lit est trop ferme ?",
      texte: "Posez-le sur votre matelas. La mémoire de forme épouse le corps et soulage les épaules et les hanches, sans tout changer.",
    },
    faq: [
      { q: "Comment tient-il en place ?", a: "Il a 4 attaches, qui le tiennent sur votre matelas." },
      { q: "Peut-on laver la housse ?", a: "Oui, elle se retire et se lave en machine à 30 °C. Pas de sèche-linge." },
      {
        q: "Suffit-il si mon matelas est creusé ?",
        a: "Non. Il adoucit un matelas trop ferme, il ne répare pas un matelas fatigué. Appelez-nous, on vous dit quoi changer.",
      },
      DATE,
    ],
  },
  "oreiller-confort": {
    mesure: {
      cadre: [-150, -20, 1860, 1210],
      traits: [
        { de: [-48, 442], a: [677, 1027], dit: "60 cm", ou: [205, 850], cale: "end" },
        { de: [790, 1030], a: [1600, 410], dit: "60 cm", ou: [1290, 860], cale: "start" },
      ],
      texte: 96,
    },
    titre: "La tête bien posée",
    faits: [
      { gros: "60 × 60", petit: "le grand carré" },
      { gros: "La nuque", petit: "soutenue, dans l'axe du dos" },
      { gros: "Moelleux", petit: "quand on pose la tête" },
      { gros: "Ensemble", petit: "il arrive avec votre literie" },
    ],
    propre: {
      titre: "Et vous, comment dormez-vous ?",
      texte: "L'oreiller compte autant que le matelas. Dites-nous votre position, on vous aide à choisir.",
      lignes: [
        ["Sur le côté", "Un oreiller épais, qui garde la tête dans l'axe."],
        ["Sur le dos", "Un oreiller moyen, qui soutient la nuque."],
        ["Sur le ventre", "Un oreiller fin et souple."],
      ],
    },
    faq: [
      { q: "Puis-je commander des oreillers seuls ?", a: "Ils arrivent avec votre literie. Pour des oreillers seuls, appelez-nous." },
      { q: "Combien en prendre ?", a: "Un par personne, ou deux si vous aimez lire au lit." },
      DATE,
    ],
  },
  "fauteuil-relax-paris": {
    mesure: {
      cadre: [-90, 30, 1590, 1400],
      traits: [
        { de: [1215, 205], a: [1215, 1140], dit: "108 cm", ou: [1245, 690], cale: "start" },
        { de: [500, 1322], a: [1075, 1214], dit: "86 cm", ou: [830, 1390], cale: "start" },
        { de: [70, 1062], a: [432, 1314], dit: "95 cm", ou: [210, 1290], cale: "end" },
      ],
      texte: 74,
    },
    titre: "Il prend peu de place",
    faits: [
      { gros: "1 moteur", petit: "dossier et repose-pieds ensemble" },
      { gros: "Tissu", petit: "traité anti-taches, beige ou gris" },
      { gros: "Pochette", petit: "pour la télécommande et les lunettes" },
      { gros: "2 ans", petit: "de garantie" },
    ],
    propre: { titre: "Il vous aide à vous lever", texte: "" },
    faq: [
      { q: "Est-il livré monté ?", a: "Oui. On le place où vous voulez, on le branche et on vous montre comment marche la télécommande." },
      {
        q: "Un moteur ou deux ?",
        a: "Avec un moteur, le dossier et le repose-pieds bougent ensemble : c'est le plus simple. Avec deux moteurs, comme sur le Bordeaux, chacun se règle de son côté.",
      },
      { q: "Quelle garantie ?", a: "Il est garanti 2 ans." },
      DATE,
    ],
  },
  "fauteuil-relax-bordeaux": {
    mesure: {
      cadre: [-90, 30, 1590, 1320],
      traits: [
        { de: [1200, 195], a: [1200, 1072], dit: "109 cm", ou: [1230, 650], cale: "start" },
        { de: [520, 1246], a: [1110, 1140], dit: "91 cm", ou: [860, 1312], cale: "start" },
        { de: [118, 1036], a: [448, 1242], dit: "94 cm", ou: [240, 1212], cale: "end" },
      ],
      texte: 72,
    },
    titre: "Deux moteurs, tous les réglages",
    faits: [
      { gros: "2 moteurs", petit: "le dos et les jambes, séparément" },
      { gros: "Têtière", petit: "confortable, pour poser la tête" },
      { gros: "Tissu", petit: "traité anti-taches, gris ou beige" },
      { gros: "2 ans", petit: "de garantie" },
    ],
    propre: { titre: "Il vous aide à vous lever", texte: "" },
    faq: [
      { q: "Est-il livré monté ?", a: "Oui. On le place où vous voulez, on le branche et on vous montre comment marche la télécommande." },
      {
        q: "À quoi servent les deux moteurs ?",
        a: "Le dossier et le repose-pieds se règlent chacun de leur côté. Par exemple le dos droit et les jambes en l'air.",
      },
      { q: "Quelle garantie ?", a: "Il est garanti 2 ans." },
      DATE,
    ],
  },
};
