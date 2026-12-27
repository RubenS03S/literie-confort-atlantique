// L'image et les produits de chaque guide. Les images sont des images de synthèse faites d'après les vrais produits de William.
export type VisuelGuide = {
  sorte?: "tailles" | "dos" | "eclate" | "matieres";
  h?: number; // hauteur de l'image pour 1120 de large (840 sinon)
  img: string; // public/guides/<img>.webp
  alt: string;
  legende?: string; // sous l'image, quand on montre l'intérieur d'un matelas
  produits: string[];
  titre: string; // titre au-dessus des produits
  dim?: string[]; // tailles mises en avant
  outil?: "chambre" | "questions" | "composer"; // la section utile, sous les textes
};

export const VISUELS: Record<string, VisuelGuide> = {
  "matelas-memoire-de-forme": {
    img: "main",
    legende: "Un morceau de mousse coupé : la main s'enfonce, puis la mousse reprend sa forme.",
    alt: "Une main a laissé son empreinte dans un bloc de mousse à mémoire de forme",
    produits: ["matelas-premium-special-dos", "matelas-confort-25-cm", "surmatelas-royal-palace"],
    titre: "Pour un accueil enveloppant",
    outil: "questions",
  },
  "matelas-latex": {
    img: "latex",
    legende: "L'intérieur d'un matelas en latex, coupé et housse relevée. Les trous laissent passer l'air.",
    alt: "Un bloc de latex percé de petits canaux, sous sa housse relevée",
    produits: ["matelas-latex", "matelas-premium-special-dos"],
    titre: "Notre matelas en latex",
  },
  "matelas-ressorts-ensaches": {
    img: "ressorts",
    legende: "L'intérieur d'un matelas à ressorts : seuls les ressorts sous la boule s'enfoncent.",
    alt: "Une boule de bowling posée sur des ressorts ensachés : seuls les ressorts dessous s'enfoncent, le verre d'eau à côté ne bouge pas",
    produits: ["matelas-grand-luxe-30-cm", "matelas-terre-d-origine", "matelas-premium-special-dos"],
    titre: "Notre matelas à ressorts, et le spécial dos",
    outil: "questions",
  },
  "matelas-mal-de-dos": {
    sorte: "dos",
    img: "dos-colonne",
    alt: "Une femme allongée sur le côté, la ligne de son dos est dessinée en bleu",
    h: 652,
    legende: "Image d'illustration",
    produits: ["matelas-premium-special-dos", "matelas-confort-25-cm", "sommier", "oreiller-confort"],
    titre: "Pour bien soutenir le dos",
    outil: "questions",
  },
  surmatelas: { img: "surmatelas", alt: "Le surmatelas Royal Palace posé sur un lit", produits: ["surmatelas-royal-palace"], titre: "Notre surmatelas" },
  "matelas-140x190": {
    sorte: "tailles",
    img: "lit-140",
    alt: "",
    dim: ["140 × 190"],
    produits: [
      "matelas-mousse-19-cm",
      "matelas-confort-25-cm",
      "matelas-premium-special-dos",
      "matelas-latex",
      "matelas-grand-luxe-30-cm",
      "matelas-terre-d-origine",
      "sommier",
    ],
    titre: "En 140 × 190",
    outil: "chambre",
  },
  "matelas-160x200": {
    sorte: "tailles",
    img: "lit-160",
    alt: "",
    dim: ["160 × 200", "180 × 200"],
    produits: [
      "matelas-mousse-19-cm",
      "matelas-confort-25-cm",
      "matelas-premium-special-dos",
      "matelas-latex",
      "matelas-grand-luxe-30-cm",
      "matelas-terre-d-origine",
      "sommier",
    ],
    titre: "En 160 × 200",
    outil: "chambre",
  },
  "matelas-90x190": {
    sorte: "tailles",
    img: "lit-90",
    alt: "",
    dim: ["90 × 190"],
    produits: ["matelas-mousse-19-cm", "matelas-premium-special-dos", "matelas-latex", "sommier"],
    titre: "En 90 × 190",
    outil: "chambre",
  },
  "sommier-tapissier": {
    img: "lattes",
    alt: "Un sommier tapissier ouvert sur le dessus : on voit les lattes en bois",
    produits: ["sommier", "sommier-luxe"],
    titre: "Nos sommiers tapissiers",
  },
  "sommier-coffre": {
    img: "coffre",
    alt: "Un sommier coffre ouvert, avec des couettes et des plaids rangés dedans",
    produits: ["sommier"],
    titre: "Notre sommier",
  },
  "ensemble-matelas-sommier": {
    sorte: "eclate",
    img: "eclate",
    alt: "",
    produits: ["matelas-mousse-19-cm", "matelas-premium-special-dos", "sommier-cadre-a-lattes", "sommier"],
    titre: "Choisissez les deux",
    outil: "composer",
  },
  "comment-choisir-son-matelas": {
    img: "lit-neuf",
    alt: "Un lit complet : le matelas blanc posé sur son sommier gris, entre deux tables de nuit",
    produits: [
      "matelas-mousse-19-cm",
      "matelas-confort-25-cm",
      "matelas-premium-special-dos",
      "matelas-latex",
      "matelas-grand-luxe-30-cm",
      "matelas-terre-d-origine",
    ],
    titre: "Nos matelas",
    outil: "questions",
  },
  "destockage-literie-nantes": {
    img: "pile",
    alt: "Une pile de matelas neufs",
    produits: ["matelas-mousse-19-cm", "matelas-premium-special-dos", "sommier"],
    titre: "Et toute l'année dans la boutique",
  },
};
