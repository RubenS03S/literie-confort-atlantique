// Catalogue : rayons et produits.
// ⚠️ La boutique change ses prix elle-même dans /gestion : ses réglages (lib/reglages.ts) passent avant les prix écrits ici.
// Produits réels de William (liste du 21/12/2026). Tailles, prix et photos à compléter.

import { REGLAGES } from "../lib/reglages";

export type Taille = {
  dimensions: string;
  prix: number | null;
  /** éco-participation comprise dans le prix, en euros (à demander au fournisseur, obligatoire à afficher) */ eco?: number;
  exemple?: boolean;
}; // prix TTC en euros, null = prix à venir
export type Produit = {
  slug: string;
  rayon: string; // slug du rayon
  nom: string;
  accroche: string;
  description: string[];
  caracteristiques: string[];
  tailles: Taille[];
  photo?: string; // l'image montrée quand on partage la page. Les photos de la boutique sont dans data/images.ts
  /** fabriqué en France, c'est sûr : le drapeau s'affiche */ francais?: boolean;
  /** la taille montrée en premier, quand ce n'est pas la première de la liste */ depart?: string;
  gamme?: string; // sommiers : Premier prix, Confort, Luxe
  garantieAns?: number; // matelas : 5 ans pour les plus chers, 2 ans pour les autres ; sommiers : 10 ans, sauf le premier prix, 2 ans (affiche de William, 26/12/2026). Certificat remis à la livraison.
  /** la boutique l'a mis en « épuisé » dans /gestion : aucun prix, on ne peut pas l'acheter */ epuise?: boolean;
  stock?: boolean; // « dans la limite des stocks disponibles », écrit sous le prix (William, 27/12/2026)
  essaiGratuit?: boolean; // gamme concernée par l'essai satisfait ou remboursé
  exemple?: boolean;
};

export type Rayon = {
  slug: string;
  nom: string;
  motCle: string;
  metaTitle: string;
  metaDesc: string;
  h1: string;
  intro: string;
  sections: { h2: string; p: string[] }[];
  faq: { q: string; a: string }[];
};

/** Au-delà des 2 ans de la loi. Pour un matelas, les 5 ans valent sur un sommier adapté ; la garantie légale, elle, n'a pas de condition. */
export const garantieDe = (p: Produit) =>
  p.garantieAns && p.garantieAns > 2 ? `Garanti ${p.garantieAns} ans${p.rayon === "matelas" ? ", sur un sommier adapté" : ""}` : "";

export const STOCK = "Offre valable dans la limite des stocks disponibles.";

export const RAYONS: Rayon[] = [
  {
    slug: "matelas",
    nom: "Matelas",
    motCle: "matelas nantes",
    metaTitle: "Matelas à Nantes, livré et installé gratuitement | Literie Confort Atlantique",
    metaDesc:
      "Matelas mousse, mémoire de forme, ressorts ou latex à Nantes : livraison et installation gratuites à 100 km, reprise de votre ancien matelas. Le confort au meilleur prix.",
    h1: "Matelas à Nantes, livrés et installés chez vous",
    intro:
      "Choisir un matelas, c'est choisir dix ans de nuits. On vous aide à trouver le bon soutien pour votre dos et votre façon de dormir, puis on vous le livre et on l'installe gratuitement, partout à 100 km autour de Nantes. Votre ancien matelas repart avec nous.",
    sections: [
      {
        h2: "Quel matelas choisir ?",
        p: [
          "La mousse haute densité est un bon choix pour un soutien ferme à petit prix. La mémoire de forme épouse le corps et soulage les points de pression, idéale si vous dormez sur le côté. Les ressorts ensachés laissent passer l'air et limitent la transmission des mouvements quand on dort à deux. Le latex est souple, durable et naturellement aéré.",
          "Le plus important reste votre ressenti : appelez-nous, on vous pose quelques questions simples (poids, position de sommeil, douleurs éventuelles) et on vous oriente vers le bon modèle.",
        ],
      },
      {
        h2: "Les tailles disponibles",
        p: [
          "Une place : 90 × 190 cm. Deux places : 140 × 190 cm, 160 × 200 cm (queen size) et 180 × 200 cm (king size). On fait aussi les tailles moins courantes : 70, 120 ou 130 de large, et jusqu'à 200 × 200 cm pour notre Confort Premium spécial dos.",
        ],
      },
      {
        h2: "Pourquoi changer de matelas ?",
        p: [
          "Un matelas se fatigue en 8 à 10 ans. Si vous vous réveillez avec mal au dos, si le matelas garde la forme de votre corps ou si vous sentez les ressorts, il est temps d'en changer. On reprend l'ancien le jour de la livraison : vous n'avez pas à vous en occuper.",
        ],
      },
    ],
    faq: [
      {
        q: "Livrez-vous les matelas à domicile ?",
        a: "Oui, la livraison est gratuite dans un rayon de 100 km autour de Nantes, et on installe le matelas chez vous.",
      },
      { q: "Reprenez-vous mon ancien matelas ?", a: "Oui, on repart avec votre ancien matelas le jour de la livraison, sans frais." },
      {
        q: "Comment savoir si un matelas me convient ?",
        a: "Appelez-nous : selon votre poids, votre position de sommeil et vos habitudes, on vous conseille la fermeté et la matière adaptées.",
      },
    ],
  },
  {
    slug: "sommiers",
    nom: "Sommiers et ensembles",
    motCle: "sommier nantes",
    metaTitle: "Sommiers et ensembles matelas + sommier à Nantes | Literie Confort Atlantique",
    metaDesc:
      "Sommiers tapissiers, à lattes ou relevables, et ensembles matelas + sommier à Nantes, garantis jusqu'à 10 ans. Livraison, montage et reprise de l'ancienne literie gratuits à 100 km.",
    h1: "Sommiers et ensembles literie à Nantes",
    intro:
      "Un bon matelas sur un sommier fatigué, c'est un matelas qui s'abîme plus vite. Sommier tapissier, à lattes ou relevable : on vous livre, on monte tout et on repart avec l'ancien.",
    sections: [
      {
        h2: "Tapissier, à lattes ou relevable ?",
        p: [
          "Le sommier tapissier donne une literie plus haute et plus ferme. Le sommier à lattes s'adapte au matelas et laisse bien respirer la literie. Le sommier relevable (manuel ou électrique) permet de lire ou de regarder la télévision au lit.",
        ],
      },
      {
        h2: "L'ensemble matelas + sommier",
        p: [
          "Acheter le matelas et le sommier ensemble, c'est la garantie qu'ils sont faits pour aller ensemble, et souvent un meilleur prix. On livre et on installe les deux en une seule fois.",
        ],
      },
    ],
    faq: [
      {
        q: "Combien de temps le sommier est-il garanti ?",
        a: "10 ans pour les gammes Confort et Luxe, 2 ans pour le premier prix. Un certificat vous est remis à la livraison.",
      },
      { q: "Montez-vous le sommier ?", a: "Oui, le montage est compris : on installe le sommier et le matelas, et on retire les emballages." },
      {
        q: "Puis-je garder mon sommier et changer seulement le matelas ?",
        a: "Oui, si votre sommier est en bon état. On vous dit franchement s'il vaut mieux le changer.",
      },
    ],
  },
  {
    slug: "oreillers-couettes",
    nom: "Oreillers et couettes",
    motCle: "oreiller couette nantes",
    metaTitle: "Oreillers et couettes à Nantes | Literie Confort Atlantique",
    metaDesc: "Oreillers ergonomiques, à mémoire de forme ou moelleux, couettes chaudes ou légères : livrés avec votre literie autour de Nantes.",
    h1: "Oreillers et couettes",
    intro:
      "L'oreiller compte autant que le matelas pour bien dormir. On vous aide à choisir l'oreiller adapté à votre position de sommeil, et la couette qui convient à votre chambre.",
    sections: [
      {
        h2: "Quel oreiller pour quelle position ?",
        p: [
          "Sur le côté : un oreiller épais et ferme qui garde la tête dans l'axe. Sur le dos : un oreiller moyen. Sur le ventre : un oreiller fin et souple. La mémoire de forme convient bien aux nuques sensibles.",
        ],
      },
    ],
    faq: [
      {
        q: "Livrez-vous les oreillers et couettes seuls ?",
        a: "Ils sont livrés avec votre literie. Pour une commande d'oreillers ou de couettes seule, appelez-nous.",
      },
    ],
  },
  {
    slug: "accessoires-literie",
    nom: "Accessoires",
    motCle: "accessoires literie nantes",
    metaTitle: "Protège-matelas, surmatelas et accessoires de literie | Literie Confort Atlantique",
    metaDesc:
      "Protège-matelas, surmatelas, alèses et accessoires pour garder votre literie propre plus longtemps. Livrés avec votre commande autour de Nantes.",
    h1: "Accessoires de literie",
    intro:
      "Un protège-matelas allonge la vie de votre matelas et le garde sain. Un surmatelas peut redonner du confort à une literie un peu ferme. On les livre avec votre commande.",
    sections: [
      {
        h2: "Protéger son matelas",
        p: [
          "Le protège-matelas arrête la transpiration, les taches et les acariens. Il se lave en machine, contrairement au matelas. C'est le meilleur investissement pour garder une literie propre pendant des années.",
        ],
      },
    ],
    faq: [
      {
        q: "Le protège-matelas est-il indispensable ?",
        a: "On le conseille vivement : il protège le matelas des taches et de l'humidité, et se lave facilement.",
      },
    ],
  },
  {
    slug: "fauteuils-releveurs",
    nom: "Fauteuils releveurs",
    motCle: "fauteuil releveur électrique nantes",
    metaTitle: "Fauteuil releveur électrique à Nantes, livré et installé | Literie Confort Atlantique",
    metaDesc:
      "Fauteuils relax releveurs électriques 1 ou 2 moteurs, tissu beige ou gris, garantie 2 ans. Livrés, installés et branchés gratuitement à 100 km autour de Nantes.",
    h1: "Fauteuils releveurs électriques, livrés et installés à Nantes",
    intro:
      "Un fauteuil relax releveur, c'est le confort pour se détendre et l'aide pour se lever sans effort. On vous le livre, on l'installe et on le branche gratuitement, partout à 100 km autour de Nantes.",
    sections: [
      {
        h2: "1 moteur ou 2 moteurs ?",
        p: [
          "Avec 1 moteur, le dossier et le repose-pieds bougent ensemble : simple et efficace. Avec 2 moteurs, on règle le dossier et le repose-pieds séparément, pour trouver la position exacte, par exemple dossier droit et jambes surélevées.",
        ],
      },
      {
        h2: "Pour qui ?",
        p: [
          "Pour se reposer devant la télé, faire la sieste, surélever les jambes, ou pour les personnes qui ont du mal à se relever d'un fauteuil classique : la fonction releveur soulève doucement l'assise pour aider à se mettre debout.",
        ],
      },
    ],
    faq: [
      {
        q: "Le fauteuil est-il livré monté ?",
        a: "Oui, on le livre, on le place où vous voulez, on le branche et on vous montre comment utiliser la télécommande.",
      },
      { q: "Quelles couleurs ?", a: "Les deux modèles existent en tissu beige ou gris, traité anti-taches." },
      { q: "Quelle garantie ?", a: "Les fauteuils sont garantis 2 ans." },
    ],
  },
];

const LISTE: Produit[] = [
  // Liste donnée par William le 21/12/2026. Prix : seul « matelas mousse dès 149 € TTC » est connu.
  // ⚠️ À compléter avec William : tailles et prix de chaque produit, garantie de chaque modèle, photos.
  {
    slug: "matelas-mousse-19-cm",
    depart: "140 × 190",
    francais: true,
    rayon: "matelas",
    nom: "Matelas mousse 19 cm",
    accroche: "Un vrai matelas épais et confortable, au meilleur prix.",
    description: [
      "Notre matelas en mousse haute densité de 19 cm d'épaisseur : un soutien ferme et régulier, un bon accueil, et un prix qui reste accessible. Fabriqué en France.",
      "Livré et installé gratuitement chez vous à 100 km autour de Nantes, avec reprise de votre ancien matelas.",
    ],
    caracteristiques: ["Mousse haute densité", "Confort ferme", "Épaisseur 19 cm", "Fabrication française", "Garantie 2 ans"],
    // William, soir du 27/12/2026. 70, 120 et 130 : sa grille de 21 h 14. 180 : 516 €, sa liste du soir (les 480 € viennent d'une liste remplacée depuis).
    tailles: [
      { dimensions: "70 × 190", prix: 309 },
      { dimensions: "90 × 190", prix: 89 },
      { dimensions: "120 × 190", prix: 329 },
      { dimensions: "130 × 190", prix: 339 },
      { dimensions: "140 × 190", prix: 149 },
      { dimensions: "160 × 200", prix: 379 },
      { dimensions: "180 × 200", prix: 516 },
    ],
    photo: "/photos/matelas-mousse-19-cm-nantes.webp",
    garantieAns: 2,
    stock: true,
    essaiGratuit: true, // matelas premier prix : essai 15 jours
  },
  // La gamme complète (26/12/2026). Matières, épaisseurs et photos : la fiche du fabricant de chaque modèle.
  // ⚠️ Prix à confirmer avec lui : tant qu'un prix est à null, le site écrit « Prix sur demande ».
  {
    slug: "matelas-confort-25-cm",
    depart: "140 × 190",
    francais: true,
    rayon: "matelas",
    nom: "Matelas Confort 25 cm",
    accroche: "Un accueil doux dessus, un bon maintien dessous.",
    description: [
      "Un matelas de 25 cm qui met une couche à mémoire de forme sur une mousse haute densité. On s'y pose en douceur, sans s'enfoncer. C'est le bon choix si vous voulez un vrai cran de confort au-dessus de l'entrée de gamme.",
      "Livré et installé gratuitement chez vous à 100 km autour de Nantes, avec reprise de votre ancien matelas.",
    ],
    caracteristiques: [
      "Épaisseur : 25 cm",
      "Mousse haute densité et mémoire de forme",
      "Mousses certifiées CertiPUR",
      "Tissu certifié Oeko-Tex, bande d'aération sur le côté",
      "Soutien mi-ferme",
      "4 poignées",
      "Fabrication française",
    ],
    garantieAns: 5,
    // William, soir du 27/12/2026
    tailles: [
      { dimensions: "70 × 190", prix: 569 },
      { dimensions: "90 × 190", prix: 349 },
      { dimensions: "120 × 190", prix: 589 },
      { dimensions: "130 × 190", prix: 599 },
      { dimensions: "140 × 190", prix: 499 },
      { dimensions: "160 × 200", prix: 729 },
      { dimensions: "180 × 200", prix: 776 },
    ],
    photo: "/photos/matelas-confort-entier.webp",
  },
  {
    slug: "matelas-premium-special-dos",
    francais: true,
    rayon: "matelas",
    nom: "Matelas Confort Premium, spécial dos",
    accroche: "Le dos bien tenu, les épaules au repos.",
    description: [
      "Le modèle à choisir quand on se lève avec le dos raide. Dessous, une mousse haute densité garde le bassin et les reins à leur place. Dessus, 5 cm de mémoire de forme prennent la forme du corps et relâchent la pression sur les épaules, les lombaires et les hanches.",
      "À deux, chacun bouge sans réveiller l'autre. La housse laisse passer l'air, se retire et se lave en machine. Une face pour l'été, une face pour l'hiver.",
      "Livré et installé gratuitement chez vous à 100 km autour de Nantes, avec reprise de votre ancien matelas.",
    ],
    caracteristiques: [
      "Épaisseur : 24 cm",
      "Mousse haute densité",
      "5 cm de mémoire de forme",
      "Soutien mi-ferme",
      "Bonne indépendance de couchage",
      "Bande d'aération tout autour",
      "Déhoussable, lavable en machine à 30 °C (pas de sèche-linge)",
      "Une face été, une face hiver",
      "Mousses certifiées CertiPUR, tissu certifié Oeko-Tex",
      "Fabrication française",
      "Garantie 2 ans",
    ],
    garantieAns: 2,
    depart: "140 × 190",
    tailles: [
      { dimensions: "70 × 190", prix: 769 },
      { dimensions: "80 × 190", prix: null },
      { dimensions: "80 × 200", prix: null },
      { dimensions: "90 × 190", prix: 549 },
      { dimensions: "90 × 200", prix: null },
      { dimensions: "100 × 190", prix: null },
      { dimensions: "100 × 200", prix: null },
      { dimensions: "120 × 190", prix: 789 },
      { dimensions: "120 × 200", prix: null },
      { dimensions: "130 × 190", prix: 799 },
      { dimensions: "140 × 190", prix: 699 },
      { dimensions: "140 × 200", prix: null },
      { dimensions: "160 × 200", prix: 929 },
      { dimensions: "180 × 200", prix: 976 },
      { dimensions: "200 × 200", prix: null },
    ],
    photo: "/photos/matelas-premium-special-dos-nantes.webp",
  },
  {
    slug: "matelas-latex",
    francais: true,
    rayon: "matelas",
    nom: "Matelas latex et mémoire de forme",
    accroche: "Souple et vivant : il suit chacun de vos mouvements.",
    description: [
      "Trois matières dans un seul matelas : du latex percé de petits trous, de la mémoire de forme et une mousse haute densité. Le latex remonte tout de suite quand on se retourne, la mémoire de forme adoucit, la mousse tient l'ensemble.",
      "Sa housse se retire et se lave en machine. Si vous êtes allergique au latex, dites-le-nous : on vous oriente vers un autre modèle.",
      "Livré et installé gratuitement chez vous à 100 km autour de Nantes, avec reprise de votre ancien matelas.",
    ],
    caracteristiques: [
      "Épaisseur : 24 cm",
      "Latex perforé, mémoire de forme et mousse haute densité",
      "Mousses certifiées CertiPUR",
      "Tissu certifié Oeko-Tex",
      "Soutien souple",
      "Déhoussable, lavable en machine à 30 °C (pas de sèche-linge)",
      "Fabrication française",
      "Garantie 2 ans",
    ],
    garantieAns: 2,
    depart: "140 × 190",
    // William, soir du 27/12/2026
    tailles: [
      { dimensions: "70 × 190", prix: 969 },
      { dimensions: "90 × 190", prix: 749 },
      { dimensions: "120 × 190", prix: 989 },
      { dimensions: "130 × 190", prix: 999 },
      { dimensions: "140 × 190", prix: 899 },
      { dimensions: "160 × 200", prix: 1129 },
      { dimensions: "180 × 200", prix: 1176 },
    ],
    photo: "/photos/matelas-latex-entier.webp",
  },
  {
    slug: "matelas-grand-luxe-30-cm",
    depart: "140 × 190",
    francais: true,
    rayon: "matelas",
    nom: "Matelas Grand Luxe 30 cm",
    accroche: "Des ressorts ensachés, et un surmatelas déjà posé dessus.",
    description: [
      "Notre plus beau matelas. 30 cm d'épaisseur : des ressorts ensachés qui travaillent chacun de leur côté, et par-dessus un surmatelas à mémoire de forme assorti. C'est le confort d'une chambre d'hôtel, tous les soirs.",
      "Les ressorts laissent circuler l'air et limitent les mouvements quand on dort à deux. Le tissu brodé et le tour matelassé sont soignés jusque dans les coins.",
      "Livré et installé gratuitement chez vous à 100 km autour de Nantes, avec reprise de votre ancien matelas.",
    ],
    caracteristiques: [
      "Épaisseur : 30 cm",
      "Ressorts ensachés",
      "Surmatelas à mémoire de forme intégré",
      "Mousse haute densité",
      "Mousses certifiées CertiPUR, tissu certifié Oeko-Tex",
      "Accueil souple",
      "4 poignées",
      "Fabrication française",
      "Garantie 2 ans",
    ],
    garantieAns: 2,
    // William, soir du 27/12/2026
    tailles: [
      { dimensions: "70 × 190", prix: 1569 },
      { dimensions: "90 × 190", prix: 1349 },
      { dimensions: "120 × 190", prix: 1589 },
      { dimensions: "130 × 190", prix: 1599 },
      { dimensions: "140 × 190", prix: 1499 },
      { dimensions: "160 × 200", prix: 1729 },
      { dimensions: "180 × 200", prix: 1776 },
    ],
    photo: "/photos/matelas-grand-luxe-entier.webp",
  },
  {
    // la fiche du fabricant ne dit pas où il est fait : pas de drapeau tant que ce n'est pas confirmé
    slug: "matelas-terre-d-origine",
    rayon: "matelas",
    nom: "Matelas Terre d'Origine",
    accroche: "Fait à la main, en lin, en latex et en poils de chameau.",
    description: [
      "Le plus naturel de nos matelas, et le plus travaillé. Il est fait à la main : du lin sur le dessus, des poils de chameau qui régulent la chaleur, du latex naturel percé, puis des ressorts ensachés qui travaillent chacun de leur côté.",
      "Ses gros capitons donnent ce dessus bombé et moelleux. C'est un matelas pour ceux qui veulent ce qui se fait de mieux.",
      "Livré et installé gratuitement chez vous à 100 km autour de Nantes, avec reprise de votre ancien matelas.",
    ],
    caracteristiques: [
      "Fait à la main",
      "Lin naturel",
      "Poils de chameau naturels",
      "Latex naturel perforé",
      "Mousse haute densité, 7 zones de confort",
      "Ressorts ensachés",
      "Tissu brodé",
    ],
    garantieAns: 5,
    tailles: [
      { dimensions: "140 × 190", prix: 3990 },
      { dimensions: "160 × 200", prix: 4590 },
      { dimensions: "180 × 200", prix: 4990 },
    ],
    photo: "/photos/matelas-terre-d-origine-entier.webp",
  },
  {
    slug: "sommier-cadre-a-lattes",
    francais: true,
    rayon: "sommiers",
    gamme: "Premier prix",
    nom: "Sommier cadre à lattes",
    accroche: "Le sommier à petit prix, pieds inclus, monté chez vous.",
    description: [
      "Un cadre noir, des lattes en bois et une barre au milieu pour soutenir le matelas. Il est fabriqué en France, et les pieds sont inclus dans le prix.",
      "On le livre, on le monte dans votre chambre et on repart avec votre ancien sommier, gratuitement.",
    ],
    caracteristiques: ["Fabrication française", "Cadre métallique", "Pieds inclus", "Lattes en bois", "Barre centrale", "Montage compris", "Garantie 2 ans"],
    garantieAns: 2,
    // grille de William, 27/12/2026 au soir
    depart: "140 × 190",
    tailles: [
      { dimensions: "70 × 190", prix: 110 },
      { dimensions: "80 × 190", prix: 115 },
      { dimensions: "90 × 190", prix: 120 },
      { dimensions: "120 × 190", prix: 126 },
      { dimensions: "130 × 190", prix: 131 },
      { dimensions: "140 × 190", prix: 136 },
      { dimensions: "160 × 200", prix: 166 },
      { dimensions: "180 × 200", prix: 171 },
    ],
    photo: "/photos/sommier-cadre-a-lattes-entier.webp",
  },
  {
    slug: "sommier",
    francais: true,
    rayon: "sommiers",
    gamme: "Confort",
    nom: "Sommier tapissier à lattes",
    accroche: "Des lattes de soutien renforcé, dans un cadre en tissu.",
    description: [
      "Un cadre habillé de tissu gris foncé, avec des lattes de soutien renforcé à l'intérieur. Il va bien avec les matelas de soutien du dos, comme notre Confort Premium. Fabriqué en France, pieds inclus.",
      "On le livre, on le monte dans votre chambre et on repart avec votre ancien sommier, gratuitement.",
    ],
    caracteristiques: [
      "Fabrication française",
      "Lattes de soutien renforcé",
      "Adapté aux matelas de soutien du dos",
      "Cadre habillé de tissu gris foncé",
      "Pieds inclus",
      "Montage compris",
    ],
    garantieAns: 10,
    // grille de William, 27/12/2026 à 21 h 45 : elle remplace le « à partir de 227 € » du 26
    depart: "140 × 190",
    tailles: [
      { dimensions: "70 × 190", prix: 249 },
      { dimensions: "80 × 190", prix: 259 },
      { dimensions: "90 × 190", prix: 269 },
      { dimensions: "120 × 190", prix: 279 },
      { dimensions: "130 × 190", prix: 289 },
      { dimensions: "140 × 190", prix: 299 },
      { dimensions: "160 × 200", prix: 329 },
      { dimensions: "180 × 200", prix: 359 },
    ],
    photo: "/photos/sommier-confort-entier.webp",
  },
  {
    // la photo de William ne dit pas où il est fait : pas de drapeau tant que ce n'est pas confirmé. Taille du prix : 140 × 190, comme les autres.
    slug: "sommier-luxe",
    rayon: "sommiers",
    gamme: "Luxe",
    nom: "Sommier tapissier Luxe",
    accroche: "Un beau tissu, un dessus plat, des pieds en bois clair.",
    description: [
      "Le plus beau de nos sommiers. Il est entièrement habillé : un tissu gris foncé tout autour, un dessus plat et clair où le matelas se pose bien à plat, et des pieds ronds en bois clair.",
      "On le livre, on le monte dans votre chambre et on repart avec votre ancien sommier, gratuitement.",
    ],
    caracteristiques: ["Dessus plat, entièrement habillé", "Tissu gris foncé", "Pieds ronds en bois clair, inclus", "Montage compris"],
    garantieAns: 10,
    // grille de William, 27/12/2026 à 21 h 46
    depart: "140 × 190",
    tailles: [
      { dimensions: "70 × 190", prix: 539 },
      { dimensions: "80 × 190", prix: 549 },
      { dimensions: "90 × 190", prix: 559 },
      { dimensions: "120 × 190", prix: 569 },
      { dimensions: "130 × 190", prix: 579 },
      { dimensions: "140 × 190", prix: 589 },
      { dimensions: "160 × 200", prix: 619 },
      { dimensions: "180 × 200", prix: 649 },
    ],
    photo: "/photos/sommier-luxe-entier.webp",
  },
  {
    slug: "surmatelas-royal-palace",
    depart: "140 × 190",
    rayon: "accessoires-literie",
    nom: "Surmatelas Royal Palace grand confort",
    accroche: "7 cm de mémoire de forme pour transformer votre lit.",
    description: [
      "Le surmatelas Royal Palace ajoute 7 cm de mémoire de forme sur votre matelas : il épouse le corps, soulage les épaules et les hanches et redonne un grand confort à un matelas trop ferme.",
      "Sa housse se retire et se lave en machine. Il tient en place grâce à 4 attaches.",
    ],
    caracteristiques: [
      "Épaisseur : 7 cm",
      "Âme 100 % mémoire de forme certifiée CertiPUR",
      "Coutil certifié Oeko-Tex",
      "Aération naturelle",
      "Déhoussable, lavable en machine à 30 °C (pas de sèche-linge)",
      "4 attaches",
    ],
    // William, soir du 27/12/2026
    tailles: [
      { dimensions: "70 × 190", prix: 569 },
      { dimensions: "90 × 190", prix: 349 },
      { dimensions: "120 × 190", prix: 589 },
      { dimensions: "130 × 190", prix: 599 },
      { dimensions: "140 × 190", prix: 499 },
      { dimensions: "160 × 200", prix: 729 },
      { dimensions: "180 × 200", prix: 776 },
    ],
    photo: "/photos/surmatelas-royal-palace-entier.webp",
  },
  {
    slug: "oreiller-confort",
    rayon: "oreillers-couettes",
    nom: "Oreiller confort",
    accroche: "La nuque bien soutenue, la tête bien posée.",
    description: [
      "Un oreiller confortable qui garde la tête et la nuque dans l'axe du dos. À ajouter à votre commande de matelas. Pour des oreillers seuls, appelez-nous.",
    ],
    caracteristiques: ["Soutien de la nuque", "Confort moelleux"],
    tailles: [{ dimensions: "60 × 60", prix: null }],
    photo: "/photos/oreiller-confort-60x60.webp",
  },
  {
    slug: "fauteuil-relax-paris",
    rayon: "fauteuils-releveurs",
    nom: "Fauteuil relax releveur Paris",
    accroche: "Relax électrique, 1 moteur, encombrement réduit.",
    description: [
      "Le fauteuil Paris s'incline d'une simple pression sur la télécommande, avec repose-pieds intégré, pour se détendre ou faire la sieste. Son format compact trouve sa place même dans un petit salon.",
      "Tissu d'ameublement traité anti-taches (waterproof), assise en mousse et pochette de rangement sur le côté pour la télécommande ou les lunettes.",
      "Livré, installé et branché gratuitement chez vous, à 100 km autour de Nantes.",
    ],
    caracteristiques: [
      "1 moteur électrique, télécommande",
      "Dimensions : L 86 × P 95 × H 108 cm",
      "Encombrement réduit",
      "Assise en mousse",
      "Tissu d'ameublement waterproof, beige ou gris",
      "Pochette de rangement latérale",
      "Norme européenne",
      "Garantie 2 ans",
    ],
    tailles: [
      { dimensions: "Beige", prix: 1590 },
      { dimensions: "Gris", prix: 1590 },
    ],
    garantieAns: 2,
    photo: "/photos/fauteuil-releveur-electrique-paris-01.webp",
  },
  {
    slug: "fauteuil-relax-bordeaux",
    rayon: "fauteuils-releveurs",
    nom: "Fauteuil relax releveur Bordeaux",
    accroche: "2 moteurs : dossier et repose-pieds réglés séparément.",
    description: [
      "Le fauteuil Bordeaux a deux moteurs : on règle le dossier et le repose-pieds chacun de son côté, pour trouver exactement la bonne position. La fonction releveur aide à se lever et à s'asseoir sans effort.",
      "Tissu d'ameublement traité anti-taches (waterproof), assise en mousse, têtière confortable et pochette de rangement latérale.",
      "Livré, installé et branché gratuitement chez vous, à 100 km autour de Nantes.",
    ],
    caracteristiques: [
      "2 moteurs électriques, télécommande",
      "Dimensions : L 91 × P 94 × H 109 cm",
      "Encombrement réduit",
      "Assise en mousse",
      "Tissu d'ameublement waterproof, beige ou gris",
      "Pochette de rangement latérale",
      "Norme européenne",
      "Garantie 2 ans",
    ],
    tailles: [
      { dimensions: "Gris", prix: 1990 },
      { dimensions: "Beige", prix: 1990 },
    ],
    garantieAns: 2,
    photo: "/photos/fauteuil-releveur-electrique-bordeaux-01.webp",
  },
];

/** Les réglages de la boutique, posés sur un article. */
const regler = (p: Produit, avecEpuise = true): Produit => {
  const siens = REGLAGES.prix?.[p.slug],
    epuise = avecEpuise && !!REGLAGES.epuise?.[p.slug];
  return {
    ...p,
    epuise,
    stock: p.stock && !epuise,
    tailles: p.tailles.map((t) => ({ ...t, prix: epuise ? null : siens && t.dimensions in siens ? siens[t.dimensions] : t.prix })),
  };
};
/** Les articles et leurs prix, même épuisés : ce que la boutique voit dans /gestion. */
export const tarifs = () => [...LISTE.map((p) => regler(p, false)), regler(ENSEMBLE_BASE, false)];
/** À la place du prix, quand il n'y en a pas. */
export const sansPrix = (p?: Produit) => (p?.epuise ? "Épuisé pour le moment" : "Prix sur demande");
export const demander = (p?: Produit) => (p?.epuise ? "Nous demander" : "Demander le prix");
/** Un prix cité dans une phrase (pages des villes) : le prix du moment, ou le dernier connu si l'article n'en a plus. */
export const prixDit = (slug: string, dim: string) => {
  const p = LISTE.find((x) => x.slug === slug)!,
    lu = (x: Produit) => x.tailles.find((t) => t.dimensions === dim)?.prix;
  return euros(lu(regler(p, false)) ?? lu(p) ?? 0);
};

/** le prix qu'on met en avant : celui du 140 × 190 (William, 27/12/2026), sinon le plus bas connu */
export const vedette = (p: Produit): Taille | null => {
  const connus = p.tailles.filter((t) => t.prix !== null);
  return connus.find((t) => t.dimensions === "140 × 190") || (connus.length ? connus.reduce((a, b) => (b.prix! < a.prix! ? b : a)) : null);
};
/** rayon par rayon, du moins cher au plus cher (demande de William, 27/12/2026) ; sans prix : à la fin. Un prix change, l'ordre suit tout seul. */
const RANG = [...new Set(LISTE.map((p) => p.rayon))];
const parPrix = (a: Produit, b: Produit) => RANG.indexOf(a.rayon) - RANG.indexOf(b.rayon) || (vedette(a)?.prix ?? 1e9) - (vedette(b)?.prix ?? 1e9);
export const PRODUITS = LISTE.map((p) => regler(p)).sort(parPrix);
/** L'offre matelas + sommier : elle s'achète comme un article, mais elle n'a pas sa page et n'est pas dans les rayons.
 *  William laisse Ruben fixer ces prix (27/12/2026 au soir) : toujours un peu moins cher que les deux articles séparés.
 *  140 et 160 : ses prix à lui. Les autres : environ 5 % de moins que séparément. */
const ENSEMBLE_BASE: Produit = {
  slug: "ensemble-mousse-sommier",
  francais: true,
  rayon: "matelas",
  nom: "Ensemble matelas mousse 19 cm et sommier à lattes",
  accroche: "Le matelas et son sommier, un seul prix.",
  description: [],
  caracteristiques: [],
  garantieAns: 2,
  stock: true,
  depart: "140 × 190",
  tailles: [
    { dimensions: "70 × 190", prix: 399 },
    { dimensions: "90 × 190", prix: 199 },
    { dimensions: "120 × 190", prix: 429 },
    { dimensions: "130 × 190", prix: 449 },
    { dimensions: "140 × 190", prix: 279 },
    { dimensions: "160 × 200", prix: 516 },
    { dimensions: "180 × 200", prix: 649 },
  ],
};
/** Si le matelas ou le sommier est épuisé, l'ensemble l'est aussi. */
const reglerEnsemble = (): Produit => {
  const e = regler(ENSEMBLE_BASE);
  return ["matelas-mousse-19-cm", "sommier-cadre-a-lattes"].some((s) => REGLAGES.epuise?.[s])
    ? { ...e, epuise: true, tailles: e.tailles.map((t) => ({ ...t, prix: null })) }
    : e;
};
export const ENSEMBLE: Produit = reglerEnsemble();
/** tout ce qui peut aller dans un panier */
export const A_VENDRE = [...PRODUITS, ENSEMBLE];
/** Repose les réglages du moment, sans changer les objets : tout ce qui les tient déjà voit les nouveaux prix (lib/direct.ts). */
export function rafraichir() {
  for (const p of PRODUITS) Object.assign(p, regler(LISTE.find((x) => x.slug === p.slug)!));
  Object.assign(ENSEMBLE, reglerEnsemble());
  PRODUITS.sort(parPrix);
}
export function euros(n: number) {
  return n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
}
