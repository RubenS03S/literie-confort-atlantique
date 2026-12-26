// Pages « types de produits » et guides (mots-clés : docs/mots-cles.md, partie 3).
// Chaque page vise un mot-clé national + sa version locale (« … nantes »).
// `horsMenu: true` = page indexée mais sans lien depuis l'accueil ni le menu (déstockage).

export type Guide = {
  slug: string;
  nom: string; // nom court pour les liens
  rayon: "matelas" | "sommiers" | "accessoires-literie" | "guide";
  motCle: string;
  metaTitle: string;
  metaDesc: string;
  h1: string;
  intro: string;
  sections: { h2: string; p: string[] }[];
  faq: { q: string; a: string }[];
  horsMenu?: boolean;
};

const LIVRAISON = "Livré et installé gratuitement chez vous, partout à 100 km autour de Nantes, avec reprise de votre ancienne literie.";

export const GUIDES: Guide[] = [
  {
    slug: "matelas-memoire-de-forme",
    nom: "Matelas mémoire de forme",
    rayon: "matelas",
    motCle: "matelas mémoire de forme",
    metaTitle: "Matelas mémoire de forme à Nantes, livré et installé | Literie Confort Atlantique",
    metaDesc: "Matelas à mémoire de forme : soulage les points de pression, idéal pour dormir sur le côté. " + LIVRAISON,
    h1: "Matelas mémoire de forme, livré et installé à Nantes",
    intro:
      "La mémoire de forme épouse votre corps et répartit votre poids. Les épaules et les hanches s'enfoncent juste ce qu'il faut, le dos reste droit. " +
      LIVRAISON,
    sections: [
      {
        h2: "Pour qui ?",
        p: [
          "Pour ceux qui dorment sur le côté, qui se réveillent avec des points de douleur aux épaules ou aux hanches, ou qui sentent trop les mouvements de l'autre dormeur. La mémoire de forme absorbe les mouvements : vous ne sentez presque pas votre conjoint se retourner.",
        ],
      },
      {
        h2: "Ce qu'il faut savoir avant d'acheter",
        p: [
          "La mémoire de forme réagit à la chaleur du corps : elle est un peu plus ferme dans une chambre froide et s'assouplit au contact. Certaines personnes ont un peu chaud dessus : dans ce cas, on vous conseille un modèle avec une couche aérée ou un matelas hybride, mémoire de forme et ressorts ensachés.",
          "Regardez l'épaisseur de la couche de mémoire de forme et la densité de la mousse de soutien en dessous : c'est elle qui fait la durée de vie du matelas. On vous donne ces chiffres pour chaque modèle.",
        ],
      },
      {
        h2: "Les tailles",
        p: ["Notre Confort Premium à mémoire de forme se fait en 14 tailles, de 70 × 190 à 200 × 200 cm."],
      },
    ],
    faq: [
      {
        q: "Un matelas mémoire de forme est-il bon pour le dos ?",
        a: "Il soulage bien les points de pression et garde la colonne alignée quand on dort sur le côté. Si vous dormez sur le ventre, un soutien plus ferme est souvent préférable : on vous conseille au téléphone.",
      },
      { q: "Combien de temps dure un matelas mémoire de forme ?", a: "Comptez 8 à 10 ans pour un bon modèle, selon la densité de la mousse." },
    ],
  },
  {
    slug: "matelas-latex",
    nom: "Matelas latex",
    rayon: "matelas",
    motCle: "matelas latex",
    metaTitle: "Matelas latex à Nantes, livré et installé gratuitement | Literie Confort Atlantique",
    metaDesc: "Matelas en latex : souple, aéré et durable. " + LIVRAISON,
    h1: "Matelas en latex, livré et installé à Nantes",
    intro: "Le latex est une matière souple et élastique : il reprend sa forme tout de suite, laisse passer l'air et dure longtemps. " + LIVRAISON,
    sections: [
      {
        h2: "Les points forts du latex",
        p: [
          "Un accueil moelleux mais tonique, une bonne aération grâce aux alvéoles, et une grande durée de vie. Le latex convient bien aux personnes qui ont chaud la nuit et à celles qui bougent beaucoup.",
          "Il existe du latex naturel, synthétique ou un mélange des deux. Plus la part de latex naturel est grande, plus le matelas est durable, et plus il est cher. On vous indique la composition de chaque modèle.",
        ],
      },
      {
        h2: "Sur quel sommier ?",
        p: [
          "Le latex est lourd : prenez un sommier à lattes bien serrées ou un sommier tapissier. Évitez les lattes trop espacées, qui marquent le matelas avec le temps.",
        ],
      },
    ],
    faq: [
      {
        q: "Le latex convient-il aux allergiques ?",
        a: "Le latex résiste bien aux acariens. Les personnes allergiques au latex doivent par contre l'éviter : dites-le-nous, on vous oriente vers un autre modèle.",
      },
    ],
  },
  {
    slug: "matelas-ressorts-ensaches",
    nom: "Matelas à ressorts ensachés",
    rayon: "matelas",
    motCle: "matelas ressorts ensachés",
    metaTitle: "Matelas à ressorts ensachés à Nantes, livré et installé | Literie Confort Atlantique",
    metaDesc: "Matelas à ressorts ensachés : soutien point par point, très aéré, idéal à deux. " + LIVRAISON,
    h1: "Matelas à ressorts ensachés, livré et installé à Nantes",
    intro:
      "Chaque ressort est dans sa propre poche et travaille seul. Le matelas soutient chaque partie du corps et limite les mouvements transmis quand on dort à deux. " +
      LIVRAISON,
    sections: [
      {
        h2: "Pourquoi choisir des ressorts ensachés ?",
        p: [
          "C'est le matelas le plus aéré : l'air circule entre les ressorts, idéal si vous avez chaud la nuit. Le soutien est précis et ferme, et le matelas garde sa tenue dans le temps.",
          "Plus il y a de ressorts, plus le soutien est fin. On vous donne le nombre de ressorts et l'épaisseur du garnissage de chaque modèle.",
        ],
      },
      {
        h2: "Ressorts ensachés ou mémoire de forme ?",
        p: [
          "Les ressorts donnent un accueil plus tonique et plus frais, la mémoire de forme un accueil plus enveloppant. Beaucoup de matelas associent les deux : ressorts ensachés dessous, mémoire de forme dessus.",
        ],
      },
    ],
    faq: [{ q: "Un matelas à ressorts est-il bruyant ?", a: "Non : avec des ressorts ensachés, chaque ressort est isolé dans sa poche, il ne grince pas." }],
  },
  {
    slug: "matelas-mal-de-dos",
    nom: "Matelas pour le mal de dos",
    rayon: "matelas",
    motCle: "matelas mal de dos",
    metaTitle: "Matelas pour le mal de dos à Nantes, livré et installé | Literie Confort Atlantique",
    metaDesc: "Mal au dos le matin ? Notre matelas Confort Premium spécial dos : mousse haute densité et mémoire de forme. " + LIVRAISON,
    h1: "Matelas pour le mal de dos, livré et installé à Nantes",
    intro:
      "Se réveiller avec mal au dos, c'est souvent le signe d'un matelas fatigué ou mal adapté. Notre matelas Confort Premium spécial dos garde la colonne droite et relâche la pression sur les épaules, les lombaires et les hanches. " +
      LIVRAISON,
    sections: [
      {
        h2: "Quel matelas quand on a mal au dos ?",
        p: [
          "Ni trop dur, ni trop mou. Un matelas trop ferme crée des points de pression aux épaules et aux hanches ; un matelas trop mou laisse le bassin s'enfoncer et cambre le bas du dos. Il faut un soutien ferme, avec un accueil qui épouse le corps.",
          "C'est ce que fait notre Confort Premium : une mousse haute densité tient le dos sur toute sa longueur, et 5 cm de mémoire de forme prennent la forme du corps. Il est mi-ferme et se fait en 14 tailles, de 70 à 200 cm de large.",
        ],
      },
      {
        h2: "Le matelas ne fait pas tout",
        p: [
          "Un sommier affaissé annule l'effet d'un bon matelas : s'il a plus de 10 ans, changez les deux. Un oreiller trop haut ou trop plat peut aussi donner mal à la nuque. Et si la douleur dure, parlez-en à votre médecin : un matelas aide, il ne soigne pas.",
        ],
      },
    ],
    faq: [
      {
        q: "Avez-vous un matelas orthopédique ?",
        a: "Si vous cherchez un matelas qui soutient bien le dos, regardez le Confort Premium spécial dos : un bon soutien sous les reins, un accueil doux aux épaules. Ce n'est pas un matelas médical. Si votre médecin vous en a prescrit un, dites-le-nous avant de commander.",
      },
      {
        q: "Mousse, latex ou ressorts pour le mal de dos ?",
        a: "Les trois peuvent convenir. La mousse haute densité tient le plus fermement, le latex est plus souple, les ressorts ensachés soutiennent point par point. Appelez-nous, on vous conseille selon votre poids et votre façon de dormir.",
      },
      {
        q: "Combien de temps pour s'habituer à un nouveau matelas ?",
        a: "Comptez deux à trois semaines : le corps doit perdre les habitudes prises sur l'ancien matelas.",
      },
    ],
  },
  {
    slug: "surmatelas",
    nom: "Surmatelas",
    rayon: "accessoires-literie",
    motCle: "surmatelas",
    metaTitle: "Surmatelas grand confort à Nantes, livré gratuitement | Literie Confort Atlantique",
    metaDesc: "Surmatelas grand confort pour redonner du moelleux à votre matelas, toutes tailles. Livré gratuitement autour de Nantes.",
    h1: "Surmatelas grand confort, livré à Nantes",
    intro:
      "Votre matelas est trop ferme ou commence à fatiguer ? Un surmatelas lui redonne du moelleux, pour bien moins cher qu'un matelas neuf. Livré gratuitement à 100 km autour de Nantes.",
    sections: [
      {
        h2: "À quoi sert un surmatelas ?",
        p: [
          "Il se pose sur le matelas et ajoute une couche de confort. Il rend un matelas ferme plus agréable, protège le matelas de l'usure et prolonge sa vie de quelques années.",
          "Attention : un surmatelas ne répare pas un matelas affaissé ou creusé. Dans ce cas, il vaut mieux changer le matelas : on reprend l'ancien gratuitement.",
        ],
      },
      {
        h2: "Les tailles",
        p: ["Prenez la même taille que votre matelas : 140 × 190, 160 × 200… Dites-nous la taille, on vous livre le bon."],
      },
    ],
    faq: [
      {
        q: "Surmatelas ou nouveau matelas ?",
        a: "Si votre matelas est en bon état mais trop ferme, le surmatelas suffit. S'il est creusé ou a plus de 10 ans, changez le matelas.",
      },
    ],
  },
  {
    slug: "matelas-140x190",
    nom: "Matelas 140 × 190",
    rayon: "matelas",
    motCle: "matelas 140x190",
    metaTitle: "Matelas 140x190 à Nantes, livré et installé gratuitement | Literie Confort Atlantique",
    metaDesc: "Matelas 140 × 190 cm, la taille deux places la plus courante. " + LIVRAISON,
    h1: "Matelas 140 × 190 cm, livré et installé à Nantes",
    intro: "Le 140 × 190 cm est la taille deux places la plus répandue en France : c'est souvent celle de votre lit actuel. " + LIVRAISON,
    sections: [
      {
        h2: "Le 140 × 190 est-il assez grand pour deux ?",
        p: [
          "Chaque dormeur a 70 cm de large : c'est juste, mais suffisant pour beaucoup de couples. Si vous êtes grands ou si vous bougez beaucoup, passez au 160 × 200 : 10 cm de plus en longueur et 20 cm en largeur.",
        ],
      },
      {
        h2: "Changer seulement le matelas ou aussi le sommier ?",
        p: [
          "Un sommier fatigué abîme un matelas neuf en quelques mois. Si votre sommier a plus de 10 ans, s'il grince ou si les lattes sont cassées, changez les deux. On livre et on installe l'ensemble, et on reprend l'ancien.",
        ],
      },
    ],
    faq: [
      {
        q: "Un matelas 140 × 190 va-t-il sur un lit 140 × 200 ?",
        a: "Non, il manquera 10 cm. Mesurez l'intérieur de votre cadre de lit avant de commander, ou demandez-nous.",
      },
    ],
  },
  {
    slug: "matelas-160x200",
    nom: "Matelas 160 × 200 et 180 × 200",
    rayon: "matelas",
    motCle: "matelas 160x200",
    metaTitle: "Matelas 160x200 et 180x200 à Nantes, livrés et installés | Literie Confort Atlantique",
    metaDesc: "Matelas 160 × 200 (queen size) et 180 × 200 (king size). " + LIVRAISON,
    h1: "Matelas 160 × 200 et 180 × 200 cm, livrés et installés à Nantes",
    intro: "Plus de place pour dormir à deux : le 160 × 200 (queen size) et le 180 × 200 (king size) sont de plus en plus choisis. " + LIVRAISON,
    sections: [
      {
        h2: "160 ou 180 de large ?",
        p: [
          "En 160 × 200, chaque dormeur a 80 cm, comme un lit une place. En 180 × 200, il a 90 cm : idéal si l'un des deux bouge beaucoup ou si un enfant vient souvent dans le lit. Vérifiez la place autour du lit : gardez au moins 60 cm de passage.",
        ],
      },
      {
        h2: "Un grand matelas, ça passe dans l'escalier ?",
        p: [
          "C'est notre travail : on monte le matelas et le sommier jusqu'à la chambre. Pour les escaliers très étroits, on vous propose un sommier en deux parties (2 × 80 ou 2 × 90).",
        ],
      },
    ],
    faq: [
      { q: "Faut-il un sommier spécial en 180 × 200 ?", a: "On utilise souvent deux sommiers de 90 × 200 côte à côte : plus facile à monter et à installer." },
    ],
  },
  {
    slug: "matelas-90x190",
    nom: "Matelas 90 × 190",
    rayon: "matelas",
    motCle: "matelas 90x190",
    metaTitle: "Matelas 90x190 une place à Nantes, livré et installé | Literie Confort Atlantique",
    metaDesc: "Matelas une place 90 × 190 cm pour chambre d'enfant, d'ado ou d'amis. " + LIVRAISON,
    h1: "Matelas une place 90 × 190 cm, livré et installé à Nantes",
    intro: "Le 90 × 190 cm est la taille une place standard : chambre d'enfant, d'ado, d'amis ou lit d'appoint. " + LIVRAISON,
    sections: [
      {
        h2: "Quel matelas pour un enfant ou un ado ?",
        p: [
          "Un enfant a besoin d'un soutien ferme et d'un matelas sain. Une mousse haute densité ou des ressorts ensachés sont de bons choix. Pour un ado qui grandit vite, pensez au 90 × 200.",
        ],
      },
      {
        h2: "Plusieurs chambres à équiper ?",
        p: ["On livre plusieurs matelas en une seule fois, installés dans chaque chambre, et on reprend les anciens."],
      },
    ],
    faq: [{ q: "Livrez-vous un seul matelas une place ?", a: "Oui, la livraison et l'installation sont gratuites, même pour un seul matelas." }],
  },
  {
    slug: "sommier-tapissier",
    nom: "Sommier tapissier",
    rayon: "sommiers",
    motCle: "sommier tapissier",
    metaTitle: "Sommier tapissier à Nantes, livré et installé gratuitement | Literie Confort Atlantique",
    metaDesc: "Sommier tapissier à lattes ou à ressorts, toutes tailles. " + LIVRAISON,
    h1: "Sommier tapissier, livré et installé à Nantes",
    intro:
      "Le sommier tapissier est un sommier recouvert de tissu, posé sur pieds : il remplace le cadre de lit et soutient le matelas sur toute sa surface. " +
      LIVRAISON,
    sections: [
      {
        h2: "À lattes ou à ressorts ?",
        p: [
          "Le tapissier à lattes est ferme et convient à tous les matelas. Le tapissier à ressorts ajoute de la souplesse et prolonge le confort d'un matelas à ressorts. On vous dit lequel va avec le matelas choisi.",
        ],
      },
      {
        h2: "Les tailles",
        p: ["90 × 190, 140 × 190, 160 × 200, et 2 × 80 × 200 ou 2 × 90 × 200 pour les grands lits."],
      },
    ],
    faq: [
      { q: "Les pieds sont-ils fournis ?", a: "On vous le précise pour chaque modèle ; on fixe les pieds et on installe le sommier lors de la livraison." },
    ],
  },
  {
    slug: "sommier-coffre",
    nom: "Sommier coffre",
    rayon: "sommiers",
    motCle: "sommier coffre",
    metaTitle: "Sommier coffre à Nantes, livré et installé gratuitement | Literie Confort Atlantique",
    metaDesc: "Sommier coffre avec rangement sous le lit, toutes tailles. " + LIVRAISON,
    h1: "Sommier coffre avec rangement, livré et installé à Nantes",
    intro: "Le sommier coffre se soulève pour ranger couettes, linge de lit et affaires de saison sous le lit. Parfait pour les petites chambres. " + LIVRAISON,
    sections: [
      {
        h2: "Comment ça marche ?",
        p: [
          "Le sommier à lattes se relève grâce à des vérins, sans effort. Dessous, un grand coffre remplace une commode. On le monte et on le règle chez vous.",
        ],
      },
    ],
    faq: [{ q: "Le montage est-il compliqué ?", a: "Pas pour vous : on monte le sommier coffre sur place et on vérifie l'ouverture avant de partir." }],
  },
  {
    slug: "ensemble-matelas-sommier",
    nom: "Ensemble matelas + sommier",
    rayon: "sommiers",
    motCle: "ensemble matelas sommier",
    metaTitle: "Ensemble matelas et sommier à Nantes, livré et installé | Literie Confort Atlantique",
    metaDesc: "Ensemble matelas + sommier assortis, toutes tailles, au meilleur prix. " + LIVRAISON,
    h1: "Ensemble matelas et sommier, livré et installé à Nantes",
    intro: "Changer le matelas et le sommier en même temps, c'est la garantie d'un lit qui va ensemble et d'un matelas qui dure. " + LIVRAISON,
    sections: [
      {
        h2: "Pourquoi changer les deux ?",
        p: [
          "Le sommier fait la moitié du confort. Un matelas neuf sur un vieux sommier s'affaisse plus vite et perd ses qualités. En prenant l'ensemble, vous êtes sûr que les deux sont faits l'un pour l'autre.",
        ],
      },
      {
        h2: "Livraison, installation, reprise",
        p: ["On livre l'ensemble, on monte le sommier, on pose le matelas et on repart avec l'ancien lit. Vous n'avez rien à faire."],
      },
    ],
    faq: [{ q: "Peut-on garder son cadre de lit ?", a: "Oui : dites-nous les dimensions intérieures du cadre, on vous propose un sommier qui s'y pose." }],
  },
  {
    slug: "comment-choisir-son-matelas",
    nom: "Comment choisir son matelas",
    rayon: "guide",
    motCle: "comment choisir son matelas",
    metaTitle: "Comment choisir son matelas : le guide simple | Literie Confort Atlantique",
    metaDesc: "Fermeté, matière, taille, quand changer de matelas ou de sommier : le guide simple pour bien choisir, par un vendeur de literie à Nantes.",
    h1: "Comment choisir son matelas : le guide simple",
    intro:
      "Il n'existe pas de meilleur matelas pour tout le monde : il y a celui qui convient à votre corps et à votre façon de dormir. Voici les questions à se poser, sans jargon.",
    sections: [
      {
        h2: "1. Dans quelle position dormez-vous ?",
        p: [
          "Sur le côté, l'épaule et la hanche doivent s'enfoncer un peu : prenez un accueil plutôt moelleux, comme le latex ou un surmatelas à mémoire de forme. Sur le dos, un soutien mi-ferme à ferme garde le bas du dos à sa place. Sur le ventre, choisissez plutôt ferme, sinon le bassin descend et les reins se creusent.",
          "Vous changez de position toute la nuit ? Partez sur un mi-ferme. Il pardonne le plus, et vous vous retournez sans effort.",
        ],
      },
      {
        h2: "2. Quel est votre poids ?",
        p: [
          "Plus on est lourd, plus il faut une matière dense, sinon elle se tasse vite. Une personne légère, au contraire, reste posée au-dessus d'un matelas très ferme et ne profite pas de son accueil.",
          "À deux avec une grande différence de poids, on part de la personne la plus lourde pour le soutien, puis on adoucit la surface pour l'autre. Un matelas plus large aide aussi, chacun garde sa place.",
        ],
      },
      {
        h2: "3. Mousse, latex, mémoire de forme ou ressorts ?",
        p: [
          "La mousse est simple, légère et la moins chère : c'est le bon choix pour une chambre d'enfant, un étudiant ou une chambre d'amis. Le latex est souple et aéré, il suit le corps et le remonte bien. La mémoire de forme épouse les épaules et les hanches, mais elle garde davantage la chaleur.",
          "Les ressorts ensachés, eux, travaillent chacun dans leur coin : les mouvements de l'un se sentent moins de l'autre côté. Aucune matière n'est la meilleure pour tout le monde, c'est votre façon de dormir qui décide.",
        ],
      },
      {
        h2: "4. Ferme et dense, ce n'est pas pareil",
        p: [
          "La fermeté, c'est ce que vous sentez en vous allongeant. La densité, c'est la quantité de matière dans un mètre cube de mousse, donc ce qui fait durer le matelas. On peut avoir un matelas moelleux et solide, ou un matelas dur qui s'écrase en peu de temps.",
          "Pour vérifier la fermeté, allongez-vous sur le dos et glissez la main sous vos reins. Si elle passe trop facilement, c'est trop dur. Si elle ne passe pas du tout, c'est trop mou.",
        ],
      },
      {
        h2: "5. Avez-vous chaud la nuit ?",
        p: [
          "Préférez le latex ou les ressorts, où l'air circule mieux que dans une mousse pleine. Regardez aussi la couette et la chambre : autour de 18 °C, on dort mieux, quel que soit le matelas.",
        ],
      },
      {
        h2: "6. Quelle taille prendre ?",
        p: [
          "Ajoutez 15 à 20 cm à la taille de la personne la plus grande : c'est la bonne longueur. À deux, un 140 laisse 70 cm à chacun, un 160 en laisse 80.",
          "Mesurez ensuite la chambre. Il faut environ 60 cm de passage de chaque côté pour se lever et faire le lit. En dessous, mieux vaut un 140 où l'on circule qu'un 160 coincé entre deux murs.",
        ],
      },
      {
        h2: "7. Le matelas seul, ou le sommier aussi ?",
        p: [
          "Enlevez le matelas et appuyez au milieu du sommier. S'il plie, s'il grince ou si une latte est cassée, changez les deux : un matelas neuf sur un sommier fatigué se creuse au même endroit. S'il est plat et silencieux, gardez-le.",
          "Prenez toujours la même taille pour les deux. Un matelas qui dépasse s'use sur les bords.",
        ],
      },
      {
        h2: "8. Quand faut-il changer ?",
        p: [
          "En général, au bout de huit à dix ans. Plus que l'âge, regardez les signes : un creux visible sans personne dessus, un réveil avec le dos raide, ou l'impression de mieux dormir ailleurs.",
          "Avant d'acheter, notez votre position, votre poids, ce qui vous gêne dans le lit actuel et la taille de la chambre. Avec ces quatre réponses, on vous conseille en quelques minutes au téléphone.",
        ],
      },
    ],
    faq: [
      {
        q: "Ferme ou moelleux, que choisir pour le dos ?",
        a: "Ni trop dur ni trop mou : le dos doit rester droit. Trop ferme, le matelas appuie sur les épaules et les hanches. Trop mou, il laisse le bassin s'enfoncer.",
      },
      {
        q: "Quelle épaisseur de matelas choisir ?",
        a: "Autour de 20 cm, un matelas soutient bien un adulte. L'épaisseur ne dit pas tout : un matelas fin et dense vaut mieux qu'un matelas épais et léger.",
      },
      {
        q: "Combien de temps faut-il pour s'habituer à un matelas neuf ?",
        a: "Souvent deux à trois semaines. Votre corps s'était habitué au creux de l'ancien, il lui faut un peu de temps pour retrouver un appui droit.",
      },
      {
        q: "Peut-on poser un matelas neuf sur un vieux sommier ?",
        a: "Oui, si le sommier est plat, silencieux et de la même taille. S'il plie au milieu, il abîmera le matelas neuf.",
      },
      {
        q: "Un surmatelas peut-il sauver un vieux matelas ?",
        a: "Non, s'il est creusé : le surmatelas suit le creux. Il sert à adoucir un matelas trop ferme mais encore bien plat.",
      },
      {
        q: "Pouvez-vous me conseiller par téléphone ?",
        a: "Oui, c'est ce qu'on fait tous les jours : quelques questions sur votre sommeil et on vous oriente vers le bon modèle, livré et installé gratuitement à 100 km autour de Nantes.",
      },
    ],
  },
  {
    slug: "destockage-literie-nantes",
    nom: "Déstockage literie",
    rayon: "guide",
    motCle: "déstockage literie nantes",
    horsMenu: true,
    metaTitle: "Déstockage literie et matelas à Nantes : petits prix | Literie Confort Atlantique",
    metaDesc:
      "Déstockage de matelas et sommiers à Nantes : fins de séries et petits prix, livrés et installés gratuitement à 100 km avec reprise de l'ancienne literie.",
    h1: "Déstockage literie à Nantes : matelas et sommiers à petits prix",
    intro:
      "Fins de séries, changements de collection, dernières pièces : quand on a des matelas et sommiers en déstockage, ils sont ici. Et même à petit prix, la livraison, l'installation et la reprise de votre ancienne literie restent gratuites.",
    sections: [
      {
        h2: "Comment ça marche ?",
        p: [
          "Les articles en déstockage sont en quantité limitée. Appelez-nous ou commandez en ligne : on vous confirme la disponibilité et on fixe la livraison.",
          "Un matelas en déstockage est un matelas neuf : seul le prix change.",
        ],
      },
      {
        h2: "Pourquoi c'est moins cher chez nous, même hors déstockage ?",
        p: [
          "Pas de grand magasin à payer route de Vannes ou à Atlantis : on vend en direct et on livre nous-mêmes. C'est ce qui nous permet de tenir le meilleur prix toute l'année.",
        ],
      },
    ],
    faq: [
      { q: "Les matelas en déstockage sont-ils neufs ?", a: "Oui, ce sont des articles neufs : fins de séries ou dernières pièces." },
      {
        q: "La livraison est-elle aussi gratuite en déstockage ?",
        a: "Oui, livraison, installation et reprise de l'ancienne literie sont gratuites, comme pour tout le reste.",
      },
    ],
  },
];
