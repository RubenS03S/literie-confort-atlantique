// Catalogue : rayons et produits.
// ⚠️ PRODUITS D'EXEMPLE : en attente de la vraie liste de William (noms, tailles, prix, photos).
// Ils servent seulement à montrer la mise en page à Emergent. `exemple: true` = à remplacer.

export type Taille = { dimensions: string; prix: number | null }; // prix TTC en euros, null = prix à venir
export type Produit = {
  slug: string;
  rayon: string; // slug du rayon
  nom: string;
  accroche: string;
  description: string[];
  caracteristiques: string[];
  tailles: Taille[];
  photo?: string; // /photos/<fichier>.webp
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
      { q: "Livrez-vous les matelas à domicile ?", a: "Oui, la livraison est gratuite dans un rayon de 100 km autour de Nantes, et on installe le matelas chez vous." },
      { q: "Reprenez-vous mon ancien matelas ?", a: "Oui, on repart avec votre ancien matelas le jour de la livraison, sans frais." },
      { q: "Comment savoir si un matelas me convient ?", a: "Appelez-nous : selon votre poids, votre position de sommeil et vos habitudes, on vous conseille la fermeté et la matière adaptées." },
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
      { q: "Puis-je garder mon sommier et changer seulement le matelas ?", a: "Oui, si votre sommier est en bon état. On vous dit franchement s'il vaut mieux le changer." },
    ],
  },
  {
    slug: "oreillers-couettes",
    nom: "Oreillers et couettes",
    motCle: "oreiller couette nantes",
    metaTitle: "Oreillers et couettes à Nantes | Literie Confort Atlantique",
    metaDesc:
      "Oreillers ergonomiques, à mémoire de forme ou moelleux, couettes chaudes ou légères : livrés avec votre literie autour de Nantes.",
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
      { q: "Livrez-vous les oreillers et couettes seuls ?", a: "Ils sont livrés avec votre literie. Pour une commande d'oreillers ou de couettes seule, appelez-nous." },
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
      { q: "Le protège-matelas est-il indispensable ?", a: "On le conseille vivement : il protège le matelas des taches et de l'humidité, et se lave facilement." },
    ],
  },
];

export const PRODUITS: Produit[] = [
  {
    slug: "matelas-mousse-haute-densite",
    rayon: "matelas",
    nom: "Matelas mousse haute densité",
    accroche: "Soutien ferme, excellent rapport qualité-prix.",
    description: ["Exemple de fiche produit : la description réelle sera fournie par William."],
    caracteristiques: ["Âme mousse haute densité", "Soutien ferme", "Housse déhoussable"],
    tailles: [{ dimensions: "90 × 190", prix: null }, { dimensions: "140 × 190", prix: null }, { dimensions: "160 × 200", prix: null }],
    exemple: true,
  },
  {
    slug: "matelas-memoire-de-forme",
    rayon: "matelas",
    nom: "Matelas mémoire de forme",
    accroche: "Épouse le corps et soulage les points de pression.",
    description: ["Exemple de fiche produit : la description réelle sera fournie par William."],
    caracteristiques: ["Accueil mémoire de forme", "Soutien mi-ferme", "Idéal sommeil sur le côté"],
    tailles: [{ dimensions: "140 × 190", prix: null }, { dimensions: "160 × 200", prix: null }, { dimensions: "180 × 200", prix: null }],
    exemple: true,
  },
  {
    slug: "matelas-ressorts-ensaches",
    rayon: "matelas",
    nom: "Matelas ressorts ensachés",
    accroche: "Aéré, indépendance de couchage à deux.",
    description: ["Exemple de fiche produit : la description réelle sera fournie par William."],
    caracteristiques: ["Ressorts ensachés", "Bonne aération", "Indépendance de couchage"],
    tailles: [{ dimensions: "140 × 190", prix: null }, { dimensions: "160 × 200", prix: null }],
    exemple: true,
  },
  {
    slug: "sommier-tapissier",
    rayon: "sommiers",
    nom: "Sommier tapissier",
    accroche: "Une literie plus haute et plus ferme.",
    description: ["Exemple de fiche produit : la description réelle sera fournie par William."],
    caracteristiques: ["Lattes sous tissu", "Pieds fournis", "Montage compris"],
    tailles: [{ dimensions: "140 × 190", prix: null }, { dimensions: "160 × 200", prix: null }],
    exemple: true,
  },
  {
    slug: "oreiller-memoire-de-forme",
    rayon: "oreillers-couettes",
    nom: "Oreiller mémoire de forme",
    accroche: "Maintient la nuque dans l'axe.",
    description: ["Exemple de fiche produit : la description réelle sera fournie par William."],
    caracteristiques: ["Mémoire de forme", "Housse lavable"],
    tailles: [{ dimensions: "60 × 40", prix: null }],
    exemple: true,
  },
  {
    slug: "protege-matelas",
    rayon: "accessoires-literie",
    nom: "Protège-matelas imperméable",
    accroche: "Protège des taches et de l'humidité.",
    description: ["Exemple de fiche produit : la description réelle sera fournie par William."],
    caracteristiques: ["Imperméable et respirant", "Lavable en machine"],
    tailles: [{ dimensions: "140 × 190", prix: null }, { dimensions: "160 × 200", prix: null }],
    exemple: true,
  },
];

export const prixDepuis = (p: Produit) => {
  const prix = p.tailles.map((t) => t.prix).filter((x): x is number => x !== null);
  return prix.length ? Math.min(...prix) : null;
};
export const euros = (n: number) => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
