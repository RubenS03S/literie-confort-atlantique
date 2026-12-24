// L'image et les produits de chaque guide. Les images sont des images de synthèse faites d'après les vrais produits de William.
export type VisuelGuide = {
  sorte?: "tailles" | "dos" | "eclate" | "matieres";
  img: string; // public/guides/<img>.webp
  alt: string;
  produits: string[];
  titre: string; // titre au-dessus des produits
  dim?: string[]; // tailles mises en avant
  outil?: "chambre" | "questions" | "composer"; // la section utile, sous les textes
};

export const VISUELS: Record<string, VisuelGuide> = {
  "matelas-memoire-de-forme": {
    img: "main",
    alt: "Une main a laissé son empreinte dans un bloc de mousse à mémoire de forme",
    produits: ["surmatelas-royal-palace", "matelas-latex-mal-de-dos"],
    titre: "Pour un accueil enveloppant",
    outil: "questions",
  },
  "matelas-latex": {
    img: "latex",
    alt: "Un bloc de latex percé de petits canaux, sous sa housse relevée",
    produits: ["matelas-latex-mal-de-dos"],
    titre: "Notre matelas en latex",
  },
  "matelas-ressorts-ensaches": {
    img: "ressorts",
    alt: "Une boule de bowling posée sur des ressorts ensachés : seuls les ressorts dessous s'enfoncent, le verre d'eau à côté ne bouge pas",
    produits: ["matelas-mousse-21-cm", "matelas-latex-mal-de-dos"],
    titre: "Nos matelas",
    outil: "questions",
  },
  "matelas-mal-de-dos": {
    sorte: "dos",
    img: "dos-juste",
    alt: "",
    produits: ["matelas-latex-mal-de-dos", "sommier", "oreiller-confort"],
    titre: "Pour bien soutenir le dos",
    outil: "questions",
  },
  surmatelas: { img: "surmatelas", alt: "Le surmatelas Royal Palace posé sur un lit", produits: ["surmatelas-royal-palace"], titre: "Notre surmatelas" },
  "matelas-140x190": {
    sorte: "tailles",
    img: "lit-140",
    alt: "",
    dim: ["140 × 190"],
    produits: ["matelas-mousse-21-cm", "matelas-latex-mal-de-dos", "sommier"],
    titre: "En 140 × 190",
    outil: "chambre",
  },
  "matelas-160x200": {
    sorte: "tailles",
    img: "lit-160",
    alt: "",
    dim: ["160 × 200", "180 × 200"],
    produits: ["matelas-mousse-21-cm", "matelas-latex-mal-de-dos", "sommier"],
    titre: "En 160 × 200",
    outil: "chambre",
  },
  "matelas-90x190": {
    sorte: "tailles",
    img: "lit-90",
    alt: "",
    dim: ["90 × 190"],
    produits: ["matelas-mousse-21-cm", "sommier", "oreiller-confort"],
    titre: "En 90 × 190",
    outil: "chambre",
  },
  "sommier-tapissier": {
    img: "lattes",
    alt: "Un sommier tapissier ouvert sur le dessus : on voit les lattes en bois",
    produits: ["sommier"],
    titre: "Notre sommier",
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
    produits: ["matelas-mousse-21-cm", "matelas-latex-mal-de-dos", "sommier"],
    titre: "Choisissez les deux",
    outil: "composer",
  },
  "comment-choisir-son-matelas": {
    sorte: "matieres",
    img: "matieres",
    alt: "",
    produits: ["matelas-mousse-21-cm", "matelas-latex-mal-de-dos", "surmatelas-royal-palace"],
    titre: "Nos matelas",
    outil: "questions",
  },
  "destockage-literie-nantes": {
    img: "pile",
    alt: "Une pile de matelas neufs",
    produits: ["matelas-mousse-21-cm", "matelas-latex-mal-de-dos", "sommier"],
    titre: "Et toute l'année dans la boutique",
  },
};
