// La page de chaque article : ses mesures, ses chiffres, ce qui le rend différent, ses questions.
// Rien d'inventé : tout vient du catalogue (data/catalogue.ts) et de la fiche du fournisseur pour le même article.
import { euros, PRODUITS } from "./catalogue";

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
  propre: { titre: string; texte: string; lignes?: [string, string][]; img?: { src: string; petite: string; alt: string; l: number; h: number; dit?: string } };
  faq: { q: string; a: string }[];
};

/** « Dès 110 € » : le plus petit prix du moment */
const desPrix = (slug: string) => {
  const p = PRODUITS.find((x) => x.slug === slug)!,
    l = p.tailles.flatMap((t) => (t.prix === null ? [] : [t.prix]));
  return l.length ? `Dès ${euros(Math.min(...l))}` : p.epuise ? "Épuisé" : "Sur demande";
};

const REPRISE = {
  q: "Reprenez-vous l'ancien ?",
  a: "Oui. On repart avec votre ancienne literie le jour de la livraison, gratuitement, avec tous les emballages.",
};
const DATE = {
  q: "Quand est-ce que je suis livré ?",
  a: "À la commande, vous nous dites les jours où vous êtes chez vous en général. On vous appelle ensuite pour fixer la date ensemble.",
};
const GARANTIE5 = {
  q: "Comment marche la garantie de 5 ans ?",
  a: "Elle vaut si le matelas est posé sur un sommier adapté, en bon état : c'est ce qui l'empêche de s'affaisser. Si vous gardez le vôtre, décrivez-le-nous au téléphone, on vous dit s'il convient. Les 2 ans de garantie de la loi, eux, s'appliquent dans tous les cas.",
};
const GARANTIE2 = { q: "Combien de temps est-il garanti ?", a: "2 ans. Nos sommiers des gammes Confort et Luxe sont garantis 10 ans." };
const GARANTIE10 = { q: "Combien de temps est-il garanti ?", a: "10 ans. Un certificat de garantie vous est remis à la livraison." };
const SOMMIER = {
  q: "Puis-je garder mon sommier ?",
  a: "Oui, s'il est en bon état. On vous dit franchement s'il vaut mieux le changer : un sommier fatigué abîme un matelas neuf.",
};

export const PAGES: Record<string, PageArticle> = {
  "matelas-mousse-19-cm": {
    mesure: {
      cadre: [-40, 0, 1880, 900],
      pres: [430, 60, 950, 830],
      traits: [
        { de: [905, 558], a: [905, 726], dit: "19 cm", ou: [905, 864], cale: "middle" },
        { de: [62, 316], a: [760, 720], dit: "longueur", ou: [370, 626], cale: "end", large: true },
        { de: [1052, 727], a: [1598, 432], dit: "largeur", ou: [1372, 690], cale: "start", large: true },
      ],
      texte: 116,
    },
    titre: "Épais, ferme, et au meilleur prix",
    faits: [
      { gros: "7 tailles", petit: "de 70 à 180 de large" },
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
  "matelas-confort-25-cm": {
    mesure: {
      cadre: [-60, -10, 1910, 849],
      traits: [
        { de: [1074, 414], a: [1074, 655], dit: "25 cm", ou: [1074, 785], cale: "middle" },
        { de: [66, 361], a: [916, 654], dit: "longueur", ou: [466, 575], cale: "end" },
        { de: [1181, 661], a: [1691, 423], dit: "largeur", ou: [1465, 608], cale: "start" },
      ],
      texte: 104,
    },
    titre: "Doux dessus, ferme dessous",
    faits: [
      { gros: "25 cm", petit: "d'épaisseur" },
      { gros: "Mi-ferme", petit: "ni trop dur, ni trop mou" },
      { gros: "Mémoire", petit: "de forme, sur le dessus" },
      { gros: "France", petit: "c'est là qu'il est fabriqué" },
    ],
    propre: {
      titre: "Deux couches, deux rôles",
      texte:
        "La mémoire de forme, au-dessus, épouse les épaules et les hanches. La mousse haute densité, en dessous, porte le corps et garde sa tenue. La bande grise, tout autour, laisse passer l'air.",
      img: {
        src: "/photos/matelas-confort-poignee.webp",
        petite: "/photos/m/matelas-confort-poignee.webp",
        alt: "Le côté du matelas Confort : les deux couches, et la bande d'aération grise au milieu",
        l: 1024,
        h: 683,
      },
    },
    faq: [
      {
        q: "Quelle différence avec le matelas mousse 19 cm ?",
        a: "Il est plus épais et il a une couche à mémoire de forme en plus. L'accueil est plus doux. Le matelas mousse 19 cm est plus ferme et moins cher.",
      },
      { q: "Convient-il pour dormir à deux ?", a: "Oui. Prenez-le en 140, en 160 ou en 180 de large : la mémoire de forme amortit les mouvements de l'autre." },
      SOMMIER,
      GARANTIE5,
      REPRISE,
      DATE,
    ],
  },
  "matelas-premium-special-dos": {
    mesure: {
      cadre: [-50, 30, 1850, 730],
      traits: [
        { de: [88, 290], a: [703, 685], dit: "longueur", ou: [356, 606], cale: "end" },
        { de: [808, 687], a: [1578, 437], dit: "largeur", ou: [1236, 690], cale: "start" },
      ],
      texte: 104,
    },
    titre: "Le dos bien tenu, toute la nuit",
    faits: [
      { gros: "24 cm", petit: "d'épaisseur" },
      { gros: "5 cm", petit: "de mémoire de forme" },
      { gros: "15 tailles", petit: "de 70 à 200 de large" },
      { gros: "Lavable", petit: "la housse passe en machine" },
    ],
    propre: {
      titre: "Ferme dessous, doux dessus",
      texte:
        "Quand un matelas est trop mou, le bassin s'enfonce et le dos se tord. Ici, la mousse haute densité tient les reins, et 5 cm de mémoire de forme laissent leur place aux épaules et aux hanches.",
      img: {
        src: "/guides/dos-colonne.webp",
        petite: "/guides/m/dos-colonne.webp",
        alt: "Une femme allongée sur le côté, la ligne de son dos est dessinée en bleu",
        l: 1500,
        h: 873,
        dit: "Image d'illustration, le matelas montré n'est pas le Confort Premium.",
      },
    },
    faq: [
      {
        q: "Est-ce un matelas orthopédique ?",
        a: "On appelle souvent « orthopédique » un matelas qui soutient bien et garde le dos droit. C'est ce qu'on recherche ici : une mousse haute densité qui tient les reins, et 5 cm de mémoire de forme pour les épaules. Mais ce n'est pas un matelas médical, et on préfère vous le dire.",
      },
      {
        q: "Est-ce le bon matelas pour mon dos ?",
        a: "Il est mi-ferme : il tient bien les reins et reste doux aux épaules. Appelez-nous : selon votre poids et votre façon de dormir, on vous dit franchement s'il vous convient.",
      },
      {
        q: "Est-ce qu'un matelas soigne le mal de dos ?",
        a: "Non, un matelas ne soigne pas. Un bon soutien évite d'ajouter de la fatigue pendant la nuit. Si la douleur dure, parlez-en à votre médecin.",
      },
      {
        q: "Tient-il chaud ?",
        a: "La bande d'aération fait circuler l'air, et vous pouvez le retourner : une face pour l'été, une face pour l'hiver.",
      },
      SOMMIER,
      REPRISE,
      DATE,
    ],
  },
  "matelas-latex": {
    mesure: {
      cadre: [-60, -10, 1910, 838],
      traits: [
        { de: [784, 473], a: [784, 643], dit: "24 cm", ou: [784, 773], cale: "middle" },
        { de: [51, 301], a: [659, 632], dit: "longueur", ou: [324, 531], cale: "end" },
        { de: [924, 653], a: [1674, 425], dit: "largeur", ou: [1322, 607], cale: "start" },
      ],
      texte: 104,
    },
    titre: "Trois matières, un seul matelas",
    faits: [
      { gros: "Latex", petit: "percé, pour laisser passer l'air" },
      { gros: "24 cm", petit: "d'épaisseur" },
      { gros: "Souple", petit: "il suit les mouvements" },
      { gros: "Lavable", petit: "la housse passe en machine" },
    ],
    propre: {
      titre: "La housse s'enlève et se lave",
      texte: "Une fermeture éclair fait le tour du matelas. On retire la housse, on la lave à 30 °C, on la laisse sécher à l'air et on la remet.",
      img: {
        src: "/photos/matelas-latex-zip.webp",
        petite: "/photos/m/matelas-latex-zip.webp",
        alt: "La fermeture éclair de la housse du matelas latex",
        l: 1024,
        h: 683,
      },
    },
    faq: [
      { q: "Est-ce un matelas 100 % latex ?", a: "Non. Il associe trois matières : du latex perforé, de la mémoire de forme et une mousse haute densité." },
      {
        q: "Le latex convient-il aux personnes allergiques ?",
        a: "Il résiste bien aux acariens. Mais si vous êtes allergique au latex lui-même, prenez un autre modèle : appelez-nous, on vous conseille.",
      },
      SOMMIER,
      REPRISE,
      DATE,
    ],
  },
  "matelas-grand-luxe-30-cm": {
    mesure: {
      cadre: [-60, -10, 1910, 1026],
      traits: [
        { de: [991, 514], a: [1015, 833], dit: "30 cm", ou: [1015, 963], cale: "middle" },
        { de: [83, 435], a: [863, 815], dit: "longueur", ou: [443, 690], cale: "end" },
        { de: [1135, 816], a: [1694, 460], dit: "largeur", ou: [1449, 701], cale: "start" },
      ],
      texte: 104,
    },
    titre: "Le confort d'un bel hôtel, chez vous",
    faits: [
      { gros: "30 cm", petit: "d'épaisseur" },
      { gros: "Ressorts", petit: "ensachés, chacun dans sa poche" },
      { gros: "Surmatelas", petit: "à mémoire de forme intégré" },
      { gros: "7 tailles", petit: "de 70 à 180 de large" },
    ],
    propre: {
      titre: "Un matelas et son surmatelas",
      texte:
        "En dessous, chaque ressort travaille seul : quand l'un bouge, l'autre ne le sent presque pas. Au-dessus, la mémoire de forme adoucit l'accueil. Pas besoin d'acheter un surmatelas en plus.",
      img: {
        src: "/photos/matelas-grand-luxe-face.webp",
        petite: "/photos/m/matelas-grand-luxe-face.webp",
        alt: "Le matelas Grand Luxe vu de face, avec son surmatelas posé dessus",
        l: 1024,
        h: 683,
      },
    },
    faq: [
      { q: "Les ressorts font-ils du bruit ?", a: "Non. Chaque ressort est enfermé dans sa poche de tissu, il ne frotte pas contre les autres." },
      { q: "Mes draps vont-ils aller ?", a: "Il fait 30 cm d'épaisseur : prenez un drap-housse avec un bonnet d'au moins 30 cm." },
      {
        q: "Passe-t-il dans un escalier étroit ?",
        a: "Il est épais et se plie moins qu'un matelas en mousse. Donnez-nous la largeur de l'escalier au téléphone, on vous répond avant la commande.",
      },
      SOMMIER,

      REPRISE,
      DATE,
    ],
  },
  "matelas-terre-d-origine": {
    mesure: {
      cadre: [-60, -10, 1910, 1049],
      traits: [
        { de: [70, 574], a: [735, 883], dit: "largeur", ou: [374, 794], cale: "end" },
        { de: [908, 874], a: [1691, 476], dit: "longueur", ou: [1330, 740], cale: "start" },
      ],
      texte: 104,
    },
    titre: "Fait à la main, du début à la fin",
    faits: [
      { gros: "Lin", petit: "naturel" },
      { gros: "Latex", petit: "naturel, percé de petits trous" },
      { gros: "Chameau", petit: "ses poils régulent la chaleur" },
      { gros: "Ressorts", petit: "ensachés, chacun dans sa poche" },
    ],
    propre: {
      titre: "Regardez ce qu'il y a dedans",
      texte:
        "De haut en bas : le lin (A), les poils de chameau (C), le latex naturel (D), la mousse à 7 zones (E et G), puis les ressorts ensachés (H). Chaque couche a son rôle.",
      img: {
        src: "/photos/matelas-terre-d-origine-couches.webp",
        petite: "/photos/m/matelas-terre-d-origine-couches.webp",
        alt: "Le matelas Terre d'Origine ouvert, avec ses couches repérées par des lettres",
        l: 1024,
        h: 683,
      },
    },
    faq: [
      {
        q: "À quoi servent les poils de chameau ?",
        a: "C'est une fibre naturelle qui garde la chaleur l'hiver et laisse partir l'humidité l'été. On dort plus au sec.",
      },
      { q: "Convient-il à une personne allergique au latex ?", a: "Non, il contient du latex naturel. Appelez-nous, on vous conseille un autre modèle." },
      SOMMIER,
      GARANTIE5,
      REPRISE,
      DATE,
    ],
  },
  "sommier-cadre-a-lattes": {
    mesure: {
      cadre: [-130, 0, 1960, 1120],
      traits: [
        { de: [45, 440], a: [455, 985], dit: "longueur", ou: [215, 790], cale: "end" },
        { de: [580, 1012], a: [1660, 752], dit: "largeur", ou: [1150, 1020], cale: "start" },
      ],
      texte: 104,
    },
    titre: "Simple, solide, à petit prix",
    faits: [
      {
        get gros() {
          return desPrix("sommier-cadre-a-lattes");
        },
        petit: "livré et monté dans votre chambre",
      },
      { gros: "Inclus", petit: "les pieds sont compris dans le prix" },
      { gros: "8 tailles", petit: "de 70 à 180 de large" },
      { gros: "France", petit: "c'est là qu'il est fabriqué" },
    ],
    propre: {
      titre: "Des lattes et une barre au milieu",
      texte: "Le matelas repose sur deux rangées de lattes en bois, légèrement bombées. Une barre au milieu du cadre les tient, d'un bout à l'autre du lit.",
      img: {
        src: "/photos/sommier-cadre-a-lattes-milieu.webp",
        petite: "/photos/m/sommier-cadre-a-lattes-milieu.webp",
        alt: "La barre centrale du cadre et les deux rangées de lattes en bois",
        l: 1200,
        h: 800,
      },
    },
    faq: [
      { q: "Les pieds sont-ils compris ?", a: "Oui, les pieds sont inclus dans le prix." },
      { q: "Le montage est-il compris ?", a: "Oui. On monte le sommier dans la chambre, on pose le matelas dessus et on retire les emballages." },
      {
        q: "Quelle différence avec le sommier tapissier ?",
        a: "Le sommier tapissier est recouvert de tissu. Le cadre à lattes reste ouvert : on voit le cadre noir et les lattes en bois. C'est le plus simple des deux, et le premier prix.",
      },
      GARANTIE2,
      REPRISE,
      DATE,
    ],
  },
  sommier: {
    mesure: {
      cadre: [-130, -10, 1960, 950],
      traits: [
        { de: [80, 385], a: [470, 762], dit: "longueur", ou: [240, 660], cale: "end" },
        { de: [590, 798], a: [1630, 614], dit: "largeur", ou: [1140, 830], cale: "start" },
      ],
      texte: 100,
    },
    titre: "Il soutient bien le dos du matelas",
    faits: [
      {
        get gros() {
          return desPrix("sommier");
        },
        petit: "livré et monté dans votre chambre",
      },
      { gros: "Renforcé", petit: "des lattes de soutien renforcé" },
      { gros: "Inclus", petit: "les pieds sont compris dans le prix" },
      { gros: "10 ans", petit: "de garantie, avec un certificat" },
    ],
    propre: {
      titre: "Des lattes de soutien renforcé",
      texte: "Deux rangées de lattes en bois et une barre au milieu portent le matelas. C'est le sommier à prendre avec un matelas de soutien du dos.",
      img: {
        src: "/photos/sommier-confort-lattes.webp",
        petite: "/photos/m/sommier-confort-lattes.webp",
        alt: "Les deux rangées de lattes du sommier tapissier, et la barre du milieu",
        l: 1200,
        h: 503,
      },
    },
    faq: [
      { q: "Les pieds sont-ils compris ?", a: "Oui, les pieds sont inclus dans le prix." },
      { q: "Le montage est-il compris ?", a: "Oui. On installe le sommier et le matelas dans la chambre, et on retire les emballages." },
      {
        q: "Quelle différence avec le cadre à lattes ?",
        a: "Ici, le cadre est habillé de tissu et les lattes ont un soutien renforcé. Le cadre à lattes est plus simple et moins cher, avec un cadre noir sans tissu.",
      },
      GARANTIE10,
      REPRISE,
      DATE,
    ],
  },
  "sommier-luxe": {
    mesure: {
      cadre: [-130, -10, 1960, 1020],
      traits: [
        { de: [73, 409], a: [570, 851], dit: "longueur", ou: [270, 730], cale: "end" },
        { de: [680, 875], a: [1630, 667], dit: "largeur", ou: [1190, 890], cale: "start" },
      ],
      texte: 100,
    },
    titre: "Le plus beau, entièrement habillé",
    faits: [
      { gros: "Plat", petit: "le matelas se pose bien à plat" },
      { gros: "Habillé", petit: "de tissu gris foncé" },
      { gros: "Bois clair", petit: "pour les pieds" },
      { gros: "10 ans", petit: "de garantie, avec un certificat" },
    ],
    propre: {
      titre: "Un sommier qu'on peut montrer",
      texte:
        "Pas de lattes apparentes : le dessus est plat et clair, le tour est en tissu gris foncé, et les pieds ronds sont en bois clair. Il fait un vrai lit, même sans cadre autour.",
      img: {
        src: "/rayon/sommier-luxe.webp",
        petite: "/rayon/m/sommier-luxe.webp",
        alt: "Le sommier Luxe dans une chambre bleue, sans matelas",
        l: 1600,
        h: 1200,
      },
    },
    faq: [
      { q: "Le montage est-il compris ?", a: "Oui. On installe le sommier et le matelas dans la chambre, et on retire les emballages." },
      {
        q: "Quelle différence avec le sommier tapissier à lattes ?",
        a: "Le Luxe a un dessus plat et des pieds en bois clair. Le tapissier à lattes a des lattes apparentes et des pieds noirs, et il est moins cher.",
      },
      GARANTIE10,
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
