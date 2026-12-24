// Catalogue : rayons et produits.
// Produits réels de William (liste du 21/12/2026). Tailles, prix et photos à compléter.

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
  court: string; // une ligne sous le nom, dans les cases de la boutique
  accroche: string;
  description: string[];
  caracteristiques: string[];
  tailles: Taille[];
  photo?: string; // /photos/<fichier>.webp
  galerie?: string[]; // photos supplémentaires
  garantieAns?: number; // 2 à 5 ans selon la gamme (certificat de garantie remis à la livraison)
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
          "Une place : 90 × 190 cm. Deux places : 140 × 190 cm, 160 × 200 cm (queen size) et 180 × 200 cm (king size). Pour une autre taille, demandez-nous : on vous dit ce qu'on peut trouver.",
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
      "Sommiers tapissiers, à lattes ou relevables, et ensembles matelas + sommier à Nantes. Livraison, montage et reprise de l'ancienne literie gratuits à 100 km.",
    h1: "Sommiers et ensembles literie à Nantes",
    intro:
      "Un bon matelas sur un sommier fatigué, c'est un matelas qui s'abîme deux fois plus vite. Sommier tapissier, à lattes ou relevable : on vous livre, on monte tout et on repart avec l'ancien.",
    sections: [
      {
        h2: "Tapissier, à lattes ou relevable ?",
        p: [
          "Le sommier tapissier donne une literie plus haute et plus ferme. Le sommier à lattes s'adapte au matelas et laisse bien respirer la literie. Le sommier relevable (manuel ou électrique) permet de lire ou de regarder la télévision au lit, et soulage certaines douleurs.",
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

export const PRODUITS: Produit[] = [
  // Liste donnée par William le 21/12/2026. Prix : seul « matelas mousse dès 149 € TTC » est connu.
  // ⚠️ À compléter avec William : tailles et prix de chaque produit, garantie de chaque modèle, photos.
  {
    slug: "matelas-mousse-21-cm",
    rayon: "matelas",
    nom: "Matelas mousse 21 cm",
    court: "Ferme. 15 jours pour l'essayer",
    accroche: "Un vrai matelas épais et confortable, au meilleur prix.",
    description: [
      "Notre matelas en mousse de 21 cm d'épaisseur : un soutien ferme et régulier, un bon accueil, et un prix qui reste accessible. Fabriqué en France.",
      "Livré et installé gratuitement chez vous à 100 km autour de Nantes, avec reprise de votre ancien matelas.",
    ],
    caracteristiques: ["Mousse", "Épaisseur 21 cm", "Fabrication française"],
    tailles: [
      { dimensions: "90 × 190", prix: 149 },
      { dimensions: "140 × 190", prix: null },
      { dimensions: "160 × 200", prix: null },
    ],
    photo: "/photos/matelas-mousse-21-cm-nantes.webp",
    essaiGratuit: true, // matelas premier prix : essai 15 jours
  },
  {
    slug: "matelas-latex-mal-de-dos",
    rayon: "matelas",
    nom: "Matelas latex spécial mal de dos",
    court: "Soutient bien le dos",
    accroche: "Pensé pour ceux qui se réveillent avec mal au dos.",
    description: [
      "Un matelas en latex qui soutient le dos sur toute sa longueur et garde la colonne bien droite, tout en restant souple aux épaules et aux hanches. Le latex est aéré et durable. Fabriqué en France.",
      "Livré et installé gratuitement chez vous à 100 km autour de Nantes, avec reprise de votre ancien matelas.",
    ],
    caracteristiques: ["Latex", "Soutien adapté au mal de dos", "Fabrication française"],
    tailles: [
      { dimensions: "140 × 190", prix: null },
      { dimensions: "160 × 200", prix: null },
    ],
    photo: "/photos/matelas-latex-mal-de-dos-nantes.webp", // ⚠️ photo Dycaflex à confirmer avec William
  },
  {
    slug: "sommier",
    rayon: "sommiers",
    nom: "Sommier",
    court: "Livré monté, fabriqué en France",
    accroche: "La base d'un bon lit, livrée et montée chez vous.",
    description: [
      "Un sommier solide qui soutient votre matelas sur toute sa surface et prolonge sa durée de vie. Fabriqué en France.",
      "On le livre, on le monte et on repart avec votre ancien sommier, gratuitement.",
    ],
    caracteristiques: ["Fabrication française", "Montage compris"],
    tailles: [
      { dimensions: "90 × 190", prix: null },
      { dimensions: "140 × 190", prix: null },
      { dimensions: "160 × 200", prix: null },
    ],
  },
  {
    slug: "surmatelas-royal-palace",
    rayon: "accessoires-literie",
    nom: "Surmatelas Royal Palace grand confort",
    court: "7 cm de mémoire de forme",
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
    // ⚠️ Prix relevé sur la fiche envoyée par William (890 €) : taille correspondante à confirmer.
    tailles: [
      { dimensions: "140 × 190", prix: 890 },
      { dimensions: "160 × 200", prix: null },
    ],
    photo: "/photos/surmatelas-grand-confort-nantes.webp",
  },
  {
    slug: "oreiller-confort",
    rayon: "oreillers-couettes",
    nom: "Oreiller confort",
    court: "La nuque bien soutenue",
    accroche: "La nuque bien soutenue, la tête bien posée.",
    description: [
      "Un oreiller confortable qui garde la tête et la nuque dans l'axe du dos. À ajouter à votre commande de matelas. Pour des oreillers seuls, appelez-nous.",
    ],
    caracteristiques: ["Soutien de la nuque", "Confort moelleux"],
    tailles: [{ dimensions: "60 × 60", prix: null }],
  },
  {
    slug: "fauteuil-relax-paris",
    rayon: "fauteuils-releveurs",
    nom: "Fauteuil relax releveur Paris",
    court: "Vous aide à vous lever, 1 moteur",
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
    galerie: [
      "/photos/fauteuil-releveur-electrique-paris-02.webp",
      "/photos/fauteuil-releveur-electrique-paris-03.webp",
      "/photos/fauteuil-releveur-electrique-paris-04.webp",
      "/photos/fauteuil-releveur-electrique-paris-05.webp",
      "/photos/fauteuil-releveur-electrique-paris-06.webp",
      "/photos/fauteuil-releveur-electrique-paris-07.webp",
      "/photos/fauteuil-releveur-electrique-paris-08.webp",
      "/photos/fauteuil-releveur-electrique-paris-09.webp",
      "/photos/fauteuil-releveur-electrique-paris-10.webp",
    ],
  },
  {
    slug: "fauteuil-relax-bordeaux",
    rayon: "fauteuils-releveurs",
    nom: "Fauteuil relax releveur Bordeaux",
    court: "Vous aide à vous lever, 2 moteurs",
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
    galerie: [
      "/photos/fauteuil-releveur-electrique-bordeaux-02.webp",
      "/photos/fauteuil-releveur-electrique-bordeaux-03.webp",
      "/photos/fauteuil-releveur-electrique-bordeaux-04.webp",
      "/photos/fauteuil-releveur-electrique-bordeaux-05.webp",
      "/photos/fauteuil-releveur-electrique-bordeaux-06.webp",
      "/photos/fauteuil-releveur-electrique-bordeaux-07.webp",
      "/photos/fauteuil-releveur-electrique-bordeaux-08.webp",
      "/photos/fauteuil-releveur-electrique-bordeaux-09.webp",
      "/photos/fauteuil-releveur-electrique-bordeaux-10.webp",
    ],
  },
];

export const prixDepuis = (p: Produit) => {
  const prix = p.tailles.map((t) => t.prix).filter((x): x is number => x !== null);
  return prix.length ? Math.min(...prix) : null;
};
export const euros = (n: number) => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
