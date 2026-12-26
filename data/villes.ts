// Pages villes : une page par commune livrée (adresse /literie-<slug>).
// Chaque page a ses propres textes : les logements, une anecdote, un conseil, les quartiers et ses questions. Rien n'est recopié d'une ville à l'autre.
// Les chiffres viennent de l'Insee (logements 2021) et l'histoire locale de Wikipédia : voir docs/villes.md.
// « npm run controle » compte les phrases répétées entre deux villes. Mots-clés : docs/mots-cles.md.

export type Ville = {
  slug: string;
  nom: string;
  cp: string;
  dep: "35" | "44" | "49" | "85";
  zone: "metropole" | "estuaire" | "cote" | "vignoble" | "loire" | "vendee" | "anjou" | "nord";
  accroche: string;
  /** les logements de la ville et ce que ça change pour livrer un lit */ logement: { titre: string; texte: string[] };
  /** une histoire vraie et vérifiable */ anecdote: { titre: string; texte: string };
  conseil: { titre: string; texte: string; lien: string; url: string };
  /** quartiers et communes voisines */ autour: string;
  faq: { q: string; a: string }[];
};

export const ZONES: Record<Ville["zone"], string> = {
  metropole: "l'agglomération nantaise",
  estuaire: "l'estuaire de la Loire",
  cote: "la côte atlantique",
  vignoble: "le vignoble nantais",
  loire: "les bords de Loire",
  vendee: "la Vendée",
  anjou: "l'Anjou et le Choletais",
  nord: "le nord de la Loire-Atlantique",
};

// Villes affichées dans le pied de page (les plus recherchées, cf. docs/mots-cles.md).
export const VILLES_PIED = [
  "angers",
  "la-roche-sur-yon",
  "cholet",
  "challans",
  "reze",
  "saint-herblain",
  "saint-nazaire",
  "ancenis-saint-gereon",
  "basse-goulaine",
  "les-herbiers",
  "clisson",
  "la-baule-escoublac",
];

export const VILLES: Ville[] = [
  {
    slug: "reze",
    nom: "Rezé",
    cp: "44400",
    dep: "44",
    zone: "metropole",
    accroche: "De Trentemoult à Pont-Rousseau, votre lit arrive jusqu'à la chambre, même au dernier étage.",
    logement: {
      titre: "À Rezé, l'escalier compte autant que le matelas",
      texte: [
        "Rezé se partage presque à égalité entre maisons et appartements : 47 % de maisons, d'après l'Insee. À Trentemoult, les anciennes maisons de pêcheurs ont souvent trois niveaux, bâtis en hauteur à cause des crues de la Loire. La chambre est donc rarement au rez-de-chaussée.",
        "Dites-nous à quel étage dort la famille et si l'escalier tourne. On porte le matelas et le sommier, on les installe, et l'ancien lit redescend avec nous.",
      ],
    },
    anecdote: {
      titre: "Un immeuble où tous les appartements ont leur escalier",
      texte:
        "La Maison radieuse, dessinée par Le Corbusier, compte 294 logements sur dix-sept étages. Presque tous sont des duplex : on entre à un niveau et on dort à l'autre. Il y a même une école maternelle sur le toit.",
    },
    conseil: {
      titre: "Chambre étroite sous les combles ?",
      texte:
        "Dans une petite chambre de Trentemoult, un 140 × 190 laisse 20 cm de passage de plus qu'un 160 × 200. Gardez au moins 60 cm d'un côté pour vous lever sans vous cogner.",
      lien: "Voir le matelas 140 × 190",
      url: "/matelas-140x190",
    },
    autour: "On livre dans tous les quartiers : Pont-Rousseau, Trentemoult-Les Îles, l'Hôtel de ville, et du côté des Sorinières, de Bouguenais et de Vertou.",
    faq: [
      {
        q: "Pouvez-vous livrer un matelas dans une ruelle de Trentemoult ?",
        a: "Oui. On se gare au plus près et on finit à pied avec le matelas. Dites-nous seulement où se trouve votre porte et si une voiture passe devant.",
      },
      {
        q: "J'habite la Maison radieuse, la chambre est à l'étage du duplex : c'est possible ?",
        a: "Oui, on porte la literie jusqu'à la chambre. Mesurez la largeur de votre escalier intérieur avant de commander, surtout pour un sommier en 160 × 200.",
      },
      {
        q: "La livraison à Rezé coûte-t-elle quelque chose ?",
        a: "Non. Livraison, installation et reprise de l'ancien lit sont comprises pour le 44400, comme partout à 100 km autour de Nantes.",
      },
      {
        q: "Je n'ai pas de voiture pour jeter mon vieux matelas, comment faire ?",
        a: "Vous n'avez rien à transporter. On repart avec l'ancien matelas et l'ancien sommier le jour où on pose les nouveaux.",
      },
      {
        q: "Où voir vos matelas quand on habite Rezé ?",
        a: "On n'a pas de magasin, seulement un bureau à Nantes. On vous conseille au 06 37 25 11 92, et notre matelas mousse premier prix s'essaie 15 jours chez vous.",
      },
      {
        q: "Quel est le meilleur moment pour changer de lit à Rezé ?",
        a: "Juste avant de repeindre la chambre ou juste après, quand la pièce est vide. On monte le lit neuf et vous n'avez rien à protéger.",
      },
    ],
  },
  {
    slug: "saint-herblain",
    nom: "Saint-Herblain",
    cp: "44800",
    dep: "44",
    zone: "metropole",
    accroche: "Du Bourg à Bellevue, on vous livre votre literie sans passer par les magasins d'Atlantis.",
    logement: {
      titre: "Appartement à Bellevue ou pavillon près du Bourg",
      texte: [
        "À Saint-Herblain, près de deux logements sur trois sont des appartements. À Bellevue, on pense donc ascenseur, hall et couloir. Autour du Bourg, les lotissements arrivés après les années 1980 ont plutôt un étage et un jardin.",
        "Dans les deux cas, le prix ne bouge pas. Un ascenseur trop petit ou en panne ne change rien non plus : on prend l'escalier.",
      ],
    },
    anecdote: {
      titre: "Le Zénith a réveillé un voisin très ancien",
      texte:
        "En 2005, avant de construire le Zénith, des fouilles ont mis au jour un monument funéraire de l'âge du bronze, vieux de plus de 3 700 ans. La salle est aujourd'hui la deuxième de France parmi les Zénith, derrière celle de Paris.",
    },
    conseil: {
      titre: "Comparer sans courir les magasins",
      texte:
        "Avant de choisir, notez trois choses : votre position pour dormir, votre poids à chacun, et ce qui vous gêne dans le lit actuel. Avec ça, cinq minutes au téléphone en disent plus qu'un essai de trente secondes en chaussures.",
      lien: "Lire comment choisir son matelas",
      url: "/comment-choisir-son-matelas",
    },
    autour: "On passe au Bourg, à Bellevue, au Tillay, près du val de Chézine et du Moulin Hérel, ainsi qu'à Orvault, Couëron et Sautron.",
    faq: [
      {
        q: "Livrez-vous au dernier étage d'un immeuble de Bellevue ?",
        a: "Oui, avec ou sans ascenseur. Donnez-nous l'étage et le code du hall au moment où on fixe la date, et on monte jusqu'à la chambre.",
      },
      {
        q: "Pourquoi vous choisir plutôt qu'un magasin d'Atlantis ?",
        a: "Parce que tout est dans le prix : on livre, on monte le lit et on emporte l'ancien. Et vous parlez directement à la personne qui vous conseille.",
      },
      {
        q: "Faut-il réserver une place devant l'immeuble ?",
        a: "Ce n'est pas obligatoire. Si le stationnement est difficile dans votre rue, dites-le nous au téléphone et on choisit ensemble un jour plus calme.",
      },
      {
        q: "Je commande un lit pour une chambre d'enfant à Saint-Herblain, quelle taille prendre ?",
        a: "Le 90 × 190 est la taille d'une place la plus courante. Notre matelas mousse de 21 cm existe dans cette taille, à 149 €.",
      },
      {
        q: "Peut-on payer quand le lit arrive ?",
        a: "On vous appelle avant la livraison et le paiement se fait par carte à ce moment-là. Rien n'est débité quand vous touchez « Commander ».",
      },
      {
        q: "Mon canapé-lit du salon me sert de lit, que prendre à la place ?",
        a: "Un vrai matelas en 140 × 190 sur un sommier. Mesurez le mur le plus long et gardez de quoi ouvrir la fenêtre.",
      },
    ],
  },
  {
    slug: "orvault",
    nom: "Orvault",
    cp: "44700",
    dep: "44",
    zone: "metropole",
    accroche: "Au Petit-Chantilly, à la Bugallière ou au Bois-Raguenet, votre lit est monté chez vous.",
    logement: {
      titre: "Des pavillons des années 70 et leurs chambres à l'étage",
      texte: [
        "La Bugallière et le Bois-Raguenet ont été lotis dans les années 1970. Sur l'ensemble d'Orvault, 57 % des logements sont des maisons et deux foyers sur trois sont propriétaires. Beaucoup de chambres sont donc à l'étage, derrière un palier.",
        "Un matelas passe presque partout, un sommier demande un peu plus de place. Une photo de l'escalier, prise d'en bas, suffit pour qu'on prépare le passage.",
      ],
    },
    anecdote: {
      titre: "La vallée d'or et la chaussure du géant",
      texte:
        "Le nom d'Orvault voudrait dire « vallée d'or », pour ses terres fertiles. On y trouve aussi une borne romaine surmontée d'une croix, que tout le monde appelle la « Galoche de Gargantua ».",
    },
    conseil: {
      titre: "Vous refaites la chambre après vingt ans ?",
      texte:
        "Changez le sommier en même temps que le matelas s'il grince ou s'il plie au milieu. Un matelas neuf sur un sommier fatigué prend vite la même forme.",
      lien: "Voir les sommiers",
      url: "/sommiers",
    },
    autour:
      "On livre au bourg, au Petit-Chantilly, à Plaisance, au Bois-Saint-Louis, à la Bugallière et au Bois-Raguenet, puis vers Sautron, Treillières et La Chapelle-sur-Erdre.",
    faq: [
      {
        q: "Mon escalier fait un angle droit, un 160 × 200 passera-t-il ?",
        a: "Le plus souvent, oui pour le matelas. Pour le sommier, mesurez la largeur des marches et la hauteur sous plafond au tournant, et on vous répond avant la commande.",
      },
      {
        q: "Reprenez-vous un matelas très lourd, à ressorts ?",
        a: "Oui, quel que soit le modèle. On le descend et on l'emporte, sommier compris, sans supplément.",
      },
      {
        q: "Est-ce que vous livrez du côté de la route de Vannes ?",
        a: "Oui, toute la commune d'Orvault, code postal 44700, est livrée gratuitement, des limites de Nantes jusqu'au Bois-Raguenet.",
      },
      {
        q: "On est deux et on n'a pas les mêmes besoins, que faire ?",
        a: "Appelez-nous à deux. On cherche le matelas qui convient aux deux, en partant de celui qui a le plus mal au dos.",
      },
      {
        q: "Combien de temps restez-vous dans la maison ?",
        a: "En général moins d'une demi-heure pour un matelas et un sommier, cartons ramassés.",
      },
      {
        q: "Un matelas ferme est-il toujours meilleur pour le dos ?",
        a: "Non. Trop dur, il appuie sur les épaules et les hanches. Il doit porter le bas du dos sans vous donner l'impression d'être sur une planche.",
      },
    ],
  },
  {
    slug: "saint-sebastien-sur-loire",
    nom: "Saint-Sébastien-sur-Loire",
    cp: "44230",
    dep: "44",
    zone: "metropole",
    accroche: "Entre les îles de Loire et la Martellière, votre nouveau lit est installé sans que vous portiez rien.",
    logement: {
      titre: "Une cité-jardin où l'on dort au calme",
      texte: [
        "On appelle Saint-Sébastien la « cité-jardin », pour ses pavillons bâtis à la place des maraîchers. Un peu plus de la moitié des logements sont des maisons, et 41 % ont été construits depuis 1991.",
        "On passe par le garage, le jardin ou l'entrée : à vous de nous dire le chemin le plus simple. Si vous avez un sol fragile, prévenez-nous, on fait attention où l'on pose.",
      ],
    },
    anecdote: {
      titre: "On venait y prier contre la peste",
      texte:
        "Au Moyen Âge, les pèlerins venaient ici demander à saint Sébastien de les protéger de la peste. Le pèlerinage était si connu que Rabelais en parle dans Gargantua.",
    },
    conseil: {
      titre: "La chambre d'amis qui sert de bureau",
      texte:
        "Un lit une place le long du mur laisse la place pour une table et dépanne très bien. En mousse, il se déplace facilement pour faire le ménage dessous.",
      lien: "Voir le matelas 90 × 190",
      url: "/matelas-90x190",
    },
    autour: "On livre au Bourg, à Portechaise, à la Métairie, au Douet, au Portereau et aux Savarières, et chez les voisins de Basse-Goulaine, Rezé et Vertou.",
    faq: [
      {
        q: "Vous passez aussi dans les hameaux après le périphérique ?",
        a: "Oui, aux Savarières comme à la Patouillère. Si le GPS se trompe chez vous, donnez-nous un repère au téléphone.",
      },
      {
        q: "Peut-on passer par le jardin pour livrer ?",
        a: "Oui, si le passage est dégagé. Un portillon de 80 cm suffit en général pour un matelas tenu debout.",
      },
      {
        q: "Je veux seulement un matelas, sans sommier, c'est gratuit aussi ?",
        a: "Oui. Un matelas seul est livré et posé gratuitement, et l'ancien repart avec nous.",
      },
      {
        q: "Vos matelas sont-ils fabriqués en France ?",
        a: "Oui, les matelas mousse et latex que l'on vend sont de fabrication française, garantis de 2 à 5 ans selon le modèle.",
      },
      {
        q: "Je travaille en semaine à Nantes, comment fixer la livraison ?",
        a: "Vous cochez vos jours habituels en commandant, puis on vous appelle pour choisir la date ensemble. On répond du lundi au samedi, de 7 h à 23 h.",
      },
      {
        q: "Peut-on changer de taille après avoir commandé ?",
        a: "Oui, tant que le lit n'est pas parti. Appelez-nous dès que vous avez un doute, c'est plus simple avant qu'après.",
      },
    ],
  },
  {
    slug: "vertou",
    nom: "Vertou",
    cp: "44120",
    dep: "44",
    zone: "vignoble",
    accroche: "Au bourg, à Beautour ou au milieu des vignes, on livre votre literie dans la chambre.",
    logement: {
      titre: "Trois logements sur quatre sont des maisons",
      texte: [
        "À Vertou, les maisons dominent largement, et presque la moitié des logements date d'après 1991. À l'est, les villages de vignerons ont des bâtisses plus anciennes, avec des portes basses et des murs épais.",
        "Une vieille porte étroite ne nous arrête pas, mais on préfère le savoir. Donnez-nous sa largeur et on vous dit tout de suite ce qui passe.",
      ],
    },
    anecdote: {
      titre: "Le bâton qui a pris racine",
      texte:
        "La légende raconte que saint Martin de Vertou a planté son bâton de pèlerin dans la cour de l'abbaye. Le bâton aurait pris racine et serait devenu l'if que l'on voit encore.",
    },
    conseil: {
      titre: "Mal au dos après les vendanges ou le jardin ?",
      texte:
        "Un soutien trop mou laisse le bassin s'enfoncer. Le latex garde le dos aligné tout en restant souple aux épaules. Si la douleur dure, parlez-en d'abord à votre médecin.",
      lien: "Voir le matelas latex",
      url: "/produit/matelas-latex-mal-de-dos",
    },
    autour:
      "On livre le bourg, Beautour, le quartier du Chêne et les villages du vignoble, ainsi que Saint-Fiacre-sur-Maine, La Haie-Fouassière et Les Sorinières.",
    faq: [
      {
        q: "Livrez-vous dans les villages viticoles à l'est de Vertou ?",
        a: "Oui, au même tarif : zéro euro. Dites-nous juste si le chemin est étroit ou si l'on peut faire demi-tour dans la cour.",
      },
      {
        q: "Ma porte d'entrée fait 70 cm, le lit va-t-il passer ?",
        a: "Un matelas se tourne sur la tranche et passe. Pour un sommier en deux places, on vérifie avec vous la porte, le couloir et le tournant avant de valider.",
      },
      {
        q: "Que faites-vous des vieux matelas repris à Vertou ?",
        a: "Ils partent dans la filière de collecte des meubles usagés, pour être recyclés ou valorisés.",
      },
      {
        q: "Le latex tient-il chaud l'été ?",
        a: "Il est naturellement aéré, donc l'air circule bien dedans. Aérez aussi la chambre le matin, drap ouvert, une vingtaine de minutes.",
      },
      {
        q: "Peut-on commander par téléphone sans remplir de formulaire ?",
        a: "Oui. Appelez le 06 37 25 11 92, on note tout avec vous.",
      },
      {
        q: "Un vieux lit en bois massif peut-il accueillir un matelas neuf ?",
        a: "Souvent, oui. Mesurez l'intérieur du cadre : les lits anciens ont parfois des tailles à eux, comme 130 ou 185.",
      },
    ],
  },
  {
    slug: "carquefou",
    nom: "Carquefou",
    cp: "44470",
    dep: "44",
    zone: "metropole",
    accroche: "À Carquefou, du centre à la Fleuriaye, on livre et on monte votre lit gratuitement.",
    logement: {
      titre: "Des logements plutôt récents, des chambres bien pensées",
      texte: [
        "Plus de la moitié des logements de Carquefou ont été construits depuis 1991. Les couloirs sont droits, les chambres souvent carrées : c'est l'endroit idéal pour passer du 140 au 160 si vous vous gênez la nuit.",
        "Avant de changer de taille, regardez aussi les draps et la couette que vous avez déjà. On vous aide à tout remettre d'aplomb d'un seul coup.",
      ],
    },
    anecdote: {
      titre: "Une ville qui porte le nom d'un arbre",
      texte:
        "Dans Carquefou, « fou » est sans doute l'ancien nom du hêtre. Et au château de Maubreuil vivait le marquis de Dion, l'un des pères de l'automobile De Dion-Bouton.",
    },
    conseil: {
      titre: "Passer de 140 à 160, ça change quoi ?",
      texte: "Vous gagnez 10 cm chacun, et 10 cm en longueur. À deux, c'est souvent ce qui manque pour ne plus se réveiller l'un l'autre.",
      lien: "Voir le matelas 160 × 200",
      url: "/matelas-160x200",
    },
    autour: "On livre au centre, à la Fleuriaye, à la Madeleine, le long de l'Erdre, et chez vos voisins de Thouaré, Sainte-Luce et Mauves-sur-Loire.",
    faq: [
      {
        q: "Peut-on être livré dans une résidence sécurisée à Carquefou ?",
        a: "Oui. Donnez-nous le code ou le nom sur l'interphone quand on vous appelle, et on vous prévient avant d'arriver.",
      },
      {
        q: "Mes draps en 140 iront-ils sur un matelas en 160 ?",
        a: "Non, il faudra des draps-housses en 160 × 200. Une grande couette en 240 × 260 convient aux deux tailles.",
      },
      {
        q: "Livrez-vous une entreprise ou un logement de fonction ?",
        a: "Appelez-nous avant de commander, on regarde ensemble l'adresse, les horaires d'accès et la facture dont vous avez besoin.",
      },
      {
        q: "Et si le matelas mousse ne me plaît pas une fois à Carquefou ?",
        a: "Notre matelas premier prix s'essaie 15 jours chez vous. S'il ne vous convient pas, on vous rembourse.",
      },
      {
        q: "Est-ce qu'il faut démonter l'ancien lit avant votre arrivée ?",
        a: "Retirez seulement les draps et ce qui est rangé dessous. On s'occupe du matelas et du sommier.",
      },
      {
        q: "Quelle place faut-il autour d'un lit en 160 × 200 ?",
        a: "Comptez une chambre d'au moins 2 m 80 de large, pour garder 60 cm de chaque côté.",
      },
    ],
  },
  {
    slug: "la-chapelle-sur-erdre",
    nom: "La Chapelle-sur-Erdre",
    cp: "44240",
    dep: "44",
    zone: "metropole",
    accroche: "Au bord de l'Erdre, on installe votre literie et on repart avec l'ancienne.",
    logement: {
      titre: "Une ville de maisons, à deux pas de Nantes",
      texte: [
        "Sept logements sur dix sont des maisons à La Chapelle-sur-Erdre, et sept foyers sur dix sont propriétaires. On y reste longtemps, et le lit suit parfois depuis le premier appartement.",
        "Si votre matelas a plus de dix ans, regardez-le sans drap, à la lumière du jour. Un creux qui reste visible quand personne n'est couché, c'est le signe qu'il ne soutient plus.",
      ],
    },
    anecdote: {
      titre: "Le capitaine au bras de fer",
      texte:
        "François de La Noue est né ici, au château de la Gascherie, en 1531. Il perdit un bras à la guerre, le fit remplacer par une prothèse en métal, et l'histoire a retenu son surnom : Bras de Fer.",
    },
    conseil: {
      titre: "Un lit pour lire tard",
      texte: "Deux oreillers empilés cassent la nuque. Prenez-en un seul bien garni pour dormir, et gardez le second pour lire, calé dans le dos.",
      lien: "Voir l'oreiller",
      url: "/oreillers-couettes",
    },
    autour: "On livre le centre, la Babinière, l'Aulnay et les bords de l'Erdre, puis Sucé-sur-Erdre, Treillières et Grandchamp-des-Fontaines.",
    faq: [
      {
        q: "Est-ce que La Chapelle-sur-Erdre est dans la zone gratuite ?",
        a: "Oui, largement : la commune est à une dizaine de kilomètres de Nantes, et on livre gratuitement jusqu'à 100 km.",
      },
      {
        q: "Mon matelas a douze ans mais il a l'air bien, faut-il le changer ?",
        a: "Fiez-vous à vos réveils. Si vous dormez mieux à l'hôtel ou chez des amis que chez vous, c'est sans doute qu'il a fait son temps.",
      },
      {
        q: "Peut-on livrer un lit pendant des travaux ?",
        a: "Mieux vaut attendre que la poussière soit retombée. Commandez quand vous voulez, et on choisit ensemble une date après la fin du chantier.",
      },
      {
        q: "Livrez-vous l'oreiller en même temps que le matelas ?",
        a: "Oui, l'oreiller 60 × 60 arrive avec le reste, dans la même livraison.",
      },
      {
        q: "Comment être sûr de l'heure de votre arrivée ?",
        a: "On fixe la date ensemble au téléphone, et on vous prévient le jour même avant d'arriver chez vous.",
      },
      {
        q: "Un oreiller 60 × 60 convient-il si je dors sur le côté ?",
        a: "Oui, s'il remplit bien l'espace entre l'oreille et le matelas. Votre tête doit rester dans l'alignement du dos.",
      },
    ],
  },
  {
    slug: "bouguenais",
    nom: "Bouguenais",
    cp: "44340",
    dep: "44",
    zone: "metropole",
    accroche: "Au Bourg comme aux Couëts, votre matelas neuf est posé dans la chambre.",
    logement: {
      titre: "Deux centres et beaucoup de maisons",
      texte: [
        "Bouguenais a la particularité d'avoir deux centres, le Bourg et les Couëts, à plus de 2 km l'un de l'autre. Autour, d'anciens villages au bord de l'eau comme Port-Lavigne. En tout, 72 % des logements sont des maisons.",
        "Précisez-nous simplement de quel côté vous êtes. Certaines rues ont des noms qui se ressemblent, et un repère nous fait gagner du temps.",
      ],
    },
    anecdote: {
      titre: "Un comte à l'origine de l'aéroport",
      texte:
        "Le nom de Bouguenais vient de Bégon, un comte du neuvième siècle. C'est lui aussi que l'on retrouve dans Château-Bougon, l'ancien nom de l'aéroport de Nantes.",
    },
    conseil: {
      titre: "Vous dormez le jour ou en horaires décalés ?",
      texte:
        "Une chambre bien noire compte autant que le lit. Et à deux avec des rythmes différents, un lit plus large limite les réveils quand l'autre se lève.",
      lien: "Voir les matelas",
      url: "/matelas",
    },
    autour: "On livre au Bourg, aux Couëts, à la Matrasserie, à la Ville-au-Denis et à Port-Lavigne, ainsi qu'à Bouaye, La Montagne et Saint-Aignan-Grandlieu.",
    faq: [
      {
        q: "Vous livrez aux Couëts et au Bourg au même prix ?",
        a: "Oui, partout en 44340 : le prix affiché sur le site est celui que vous payez, livraison et installation comprises.",
      },
      {
        q: "Je travaille en horaires décalés à l'aéroport, peut-on s'arranger ?",
        a: "Oui. On répond au téléphone du lundi au samedi, de 7 h à 23 h, et la date se choisit avec vous.",
      },
      {
        q: "Qui doit être là le jour de la livraison ?",
        a: "Vous, ou une personne de confiance. Il faut quelqu'un pour nous ouvrir et nous montrer la chambre.",
      },
      {
        q: "Le vieux canapé-lit, vous l'emportez aussi ?",
        a: "La reprise gratuite concerne le matelas et le sommier que l'on remplace. Pour un autre meuble, demandez-nous avant.",
      },
      {
        q: "Un matelas de 21 cm d'épaisseur va-t-il sur mon cadre de lit ?",
        a: "Oui dans la plupart des cas. Vérifiez que la tête de lit reste assez haute une fois le matelas posé.",
      },
      {
        q: "L'ancien matelas doit-il être vidé ou plié ?",
        a: "Non, laissez-le tel quel sur le lit. On s'en charge en arrivant.",
      },
    ],
  },
  {
    slug: "sainte-luce-sur-loire",
    nom: "Sainte-Luce-sur-Loire",
    cp: "44980",
    dep: "44",
    zone: "metropole",
    accroche: "À Sainte-Luce, on monte votre lit neuf et on descend l'ancien, le même jour.",
    logement: {
      titre: "Six logements sur dix datent d'après 1991",
      texte: [
        "Sainte-Luce a grandi vite : jusque dans les années 1970, c'était encore la campagne. Aujourd'hui 63 % des logements sont des maisons, et la plupart sont récentes.",
        "Dans ces pavillons, la chambre des parents est parfois au rez-de-chaussée. C'est pratique pour nous, et surtout pour vous dans vingt ans.",
      ],
    },
    anecdote: {
      titre: "Un toit provisoire depuis plus d'un siècle",
      texte:
        "Le clocher de l'église Sainte-Lucie devait recevoir une flèche. Faute d'argent, on a posé un petit toit de tuiles en attendant. Il est toujours là.",
    },
    conseil: {
      titre: "Le provisoire qui dure, version chambre",
      texte:
        "Le matelas prêté par un cousin, la planche glissée sous le creux : on s'habitue à tout, sauf à mal dormir. Un matelas mousse neuf commence à 149 € en une place.",
      lien: "Voir le matelas mousse",
      url: "/produit/matelas-mousse-21-cm",
    },
    autour: "On livre toute la commune, du bourg aux lotissements de l'ouest, puis Thouaré-sur-Loire, Carquefou et l'autre rive à Basse-Goulaine.",
    faq: [
      {
        q: "Une planche sous un matelas creusé, est-ce une bonne idée ?",
        a: "Ça dépanne quelques nuits, pas plus. La planche raidit le dessous mais le creux reste, et le matelas respire moins.",
      },
      {
        q: "Livrez-vous à Sainte-Luce depuis Nantes sans frais ?",
        a: "Oui. Sainte-Luce, 44980, touche Nantes : livraison, montage et reprise sont offerts.",
      },
      {
        q: "J'emménage dans un logement neuf, quand commander le lit ?",
        a: "Dès que vous connaissez votre date de remise des clés. On cale la livraison après, pour ne pas vous faire dormir par terre.",
      },
      {
        q: "Peut-on mettre un sommier dans un coffre de lit déjà installé ?",
        a: "Mesurez l'intérieur du coffre, longueur et largeur. Avec ces deux chiffres, on vous dit si le nôtre convient.",
      },
      {
        q: "Comment se passe le changement d'avis ?",
        a: "Vous avez 14 jours après la livraison pour changer d'avis. Il suffit de nous l'écrire ou de nous appeler.",
      },
      {
        q: "Faut-il aérer un matelas neuf ?",
        a: "Oui, une heure ou deux fenêtre ouverte. L'odeur de neuf disparaît vite.",
      },
    ],
  },
  {
    slug: "coueron",
    nom: "Couëron",
    cp: "44220",
    dep: "44",
    zone: "estuaire",
    accroche: "Du bourg à la Chabossière, on livre votre literie et on la monte dans la chambre.",
    logement: {
      titre: "Un bourg de Loire et des quartiers de maisons",
      texte: [
        "Couëron garde un vrai bourg au bord de la Loire et une partie plus récente à la Chabossière. Près de trois logements sur quatre sont des maisons, et environ un sur huit date d'avant 1945.",
        "Dans les vieilles maisons près du quai, les escaliers sont raides et les plafonds bas. On s'occupe de porter, vous restez en bas avec votre café.",
      ],
    },
    anecdote: {
      titre: "Le peintre des oiseaux a grandi ici",
      texte:
        "Jean-Jacques Audubon, célèbre dans le monde entier pour ses planches d'oiseaux d'Amérique, a passé une partie de son enfance à Couëron, dans une maison du Port-Launay.",
    },
    conseil: {
      titre: "Maison près de l'eau, chambre un peu humide ?",
      texte: "Laissez quelques centimètres entre le lit et le mur, et préférez un sommier sur pieds à un matelas posé au sol. L'air doit passer dessous.",
      lien: "Voir les sommiers",
      url: "/sommiers",
    },
    autour: "On livre le bourg, la Chabossière, Port-Launay et les abords du lac de Beaulieu, puis Saint-Étienne-de-Montluc, Sautron et Indre.",
    faq: [
      {
        q: "Peut-on poser un matelas directement au sol ?",
        a: "On le déconseille : l'humidité reste dessous et peut faire moisir la housse. Un sommier simple règle le problème.",
      },
      {
        q: "Vous livrez à Port-Launay, au bord de la Loire ?",
        a: "Oui, comme dans tout Couëron. Si la rue est étroite ou inondée ce jour-là, on décale avec vous.",
      },
      {
        q: "Ma mère vit seule à Couëron, pouvez-vous l'aider à choisir ?",
        a: "Oui. Passez-nous un coup de fil avec elle, on prend le temps. Le jour venu, elle n'a rien à porter ni à démonter.",
      },
      {
        q: "Le montage du sommier est-il en plus ?",
        a: "Non. On fixe les pieds, on pose le matelas et on vérifie que tout est stable avant de partir.",
      },
      {
        q: "Quel matelas prendre pour moins de 200 € ?",
        a: "Le matelas mousse de 21 cm, à 149 € en 90 × 190. Pour un lit deux places, demandez-nous le prix.",
      },
      {
        q: "Pouvez-vous descendre l'ancien lit d'un escalier très raide ?",
        a: "Oui, en prenant notre temps. Enlevez les cadres au mur et les petits objets sur les marches avant notre arrivée.",
      },
    ],
  },
  {
    slug: "saint-nazaire",
    nom: "Saint-Nazaire",
    cp: "44600",
    dep: "44",
    zone: "estuaire",
    accroche: "De Penhoët à Saint-Marc-sur-Mer, votre literie est livrée et montée, sans supplément pour la distance.",
    logement: {
      titre: "Six logements sur dix sont des appartements",
      texte: [
        "Le centre de Saint-Nazaire a été rebâti après la guerre, autour de l'avenue de la République : des immeubles de quelques étages, avec cage d'escalier. Vers Saint-Marc et l'Immaculée, on retrouve les maisons.",
        "Pas d'ascenseur ? On monte à pied. Un simple mot sur l'étage au moment de commander nous permet de prévoir.",
      ],
    },
    anecdote: {
      titre: "Tintin est passé par là",
      texte:
        "Dans Les Sept Boules de cristal, Tintin et le capitaine Haddock viennent à Saint-Nazaire. Six grandes vignettes de l'album sont installées dans la ville et sur les docks.",
    },
    conseil: {
      titre: "Un sommeil de marin, chambre de passage",
      texte: "Pour un logement que l'on occupe quelques mois, pour un contrat ou un stage, un bon matelas mousse et un sommier simple suffisent largement.",
      lien: "Voir le matelas mousse",
      url: "/produit/matelas-mousse-21-cm",
    },
    autour: "On livre le centre, Ville-Port, Penhoët, Méan, l'Immaculée et Saint-Marc-sur-Mer, puis Trignac, Montoir-de-Bretagne et Saint-André-des-Eaux.",
    faq: [
      {
        q: "La livraison reste-t-elle gratuite à 50 km de Nantes ?",
        a: "Oui. Saint-Nazaire est à un peu plus de 50 km à vol d'oiseau, et la gratuité va jusqu'à 100 km.",
      },
      {
        q: "Mon immeuble du centre n'a pas d'ascenseur, au quatrième, vous montez ?",
        a: "Oui, et on redescend l'ancien lit par le même chemin. Laissez la cage d'escalier libre si vous pouvez.",
      },
      {
        q: "Je loue un meublé à Saint-Nazaire, quel lit choisir ?",
        a: "Du simple et du solide : un matelas mousse ferme sur un sommier à la même taille. Demandez-nous une facture au nom du propriétaire si besoin.",
      },
      {
        q: "Peut-on être livré un jour de grand vent ?",
        a: "En général oui. En cas d'alerte météo, on vous appelle et on déplace la date sans frais.",
      },
      {
        q: "Je n'ai pas de reprise à faire, est-ce moins cher ?",
        a: "Non, le prix est le même. La reprise est offerte, à vous de voir si vous en avez besoin.",
      },
      {
        q: "Je travaille en trois-huit au chantier, à quelle heure vous joindre ?",
        a: "Du lundi au samedi, de 7 h à 23 h. Dites-nous quand vous dormez, on n'appellera pas à ce moment-là.",
      },
    ],
  },
  {
    slug: "la-baule-escoublac",
    nom: "La Baule",
    cp: "44500",
    dep: "44",
    zone: "cote",
    accroche: "Maison à l'année ou appartement de vacances à La Baule, on installe votre lit pendant que vous rangez les valises.",
    logement: {
      titre: "Plus d'un logement sur deux est une maison ou un appartement de vacances",
      texte: [
        "À La Baule, 58 % des logements sont des résidences secondaires. Les villas de La Baule-les-Pins ont de beaux escaliers, les immeubles du front de mer ont des ascenseurs souvent petits.",
        "Si vous n'êtes là que certains week-ends, dites-le à la commande. Quelqu'un doit nous ouvrir : vous, un voisin ou la personne qui garde les clés.",
      ],
    },
    anecdote: {
      titre: "Un village déplacé par le sable",
      texte:
        "Le vrai village d'Escoublac a été presque englouti par la dune. Il a été rebâti plus loin dans les terres, deux fois. La dune montait alors à 52 mètres, la deuxième de France après celle du Pilat.",
    },
    conseil: {
      titre: "Un lit qui reste fermé tout l'hiver",
      texte:
        "Dans une maison peu chauffée, retirez les draps en partant et relevez la couette. À votre retour, aérez le matelas une matinée avant de refaire le lit.",
      lien: "Voir les matelas 140 × 190",
      url: "/matelas-140x190",
    },
    autour: "On livre La Baule-les-Pins, le centre, le quartier Benoît et le bourg d'Escoublac, puis Pornichet, Le Pouliguen, Guérande et Batz-sur-Mer.",
    faq: [
      {
        q: "Je ne viens à La Baule que pour les vacances, comment être livré ?",
        a: "On choisit une date où vous êtes sur place. Sinon, un proche ou votre gardien peut nous ouvrir, avec votre accord au téléphone.",
      },
      {
        q: "L'ascenseur de ma résidence est minuscule, est-ce grave ?",
        a: "Non. Quand le matelas n'entre pas, on passe par l'escalier. Dites-nous l'étage quand on fixe la date.",
      },
      {
        q: "Comment éviter l'odeur d'humidité dans une maison fermée ?",
        a: "Décollez le lit du mur, laissez le matelas sans drap et ouvrez les portes des placards. En arrivant, aérez en grand avant de chauffer.",
      },
      {
        q: "Pouvez-vous équiper plusieurs chambres d'une location ?",
        a: "Oui. Listez les tailles par chambre et appelez-nous, on prépare le tout en une seule livraison.",
      },
      {
        q: "Quelle taille de lit pour une chambre de location ?",
        a: "Le 140 × 190 va presque partout. Si la chambre le permet, le 160 × 200 plaît davantage aux couples.",
      },
      {
        q: "Un matelas qui sert deux mois par an dure-t-il plus longtemps ?",
        a: "Il s'use moins, mais l'humidité l'abîme autrement. Ce sont l'odeur et les taches qui vous diront quand le changer.",
      },
    ],
  },
  {
    slug: "pornic",
    nom: "Pornic",
    cp: "44210",
    dep: "44",
    zone: "cote",
    accroche: "Du vieux port au Clion et à Sainte-Marie, on livre votre lit à Pornic, maison principale ou de vacances.",
    logement: {
      titre: "Un tiers de résidences secondaires, beaucoup de maisons",
      texte: [
        "Pornic regroupe aussi Le Clion-sur-Mer et Sainte-Marie-sur-Mer. 78 % des logements y sont des maisons, et 34 % ne servent que pour les vacances.",
        "Près du port, les rues étroites montent vers le bourg. Si l'on ne peut pas s'arrêter devant chez vous, on finit à pied, matelas sur l'épaule.",
      ],
    },
    anecdote: {
      titre: "L'un des tout premiers casinos de France",
      texte: "Pornic a ouvert son casino en 1853. Seules Dieppe, Boulogne-sur-Mer, Saint-Malo et Trouville l'avaient fait avant elle.",
    },
    conseil: {
      titre: "Des petits-enfants tout l'été ?",
      texte: "Deux lits de 90 côte à côte servent aux enfants en juillet et aux amis en septembre. Le matelas mousse une place est à 149 €.",
      lien: "Voir le matelas 90 × 190",
      url: "/matelas-90x190",
    },
    autour:
      "On livre le port, Gourmalon, la Noëveillard, la Birochère, Le Clion et Sainte-Marie, puis La Bernerie-en-Retz, Saint-Michel-Chef-Chef et La Plaine-sur-Mer.",
    faq: [
      {
        q: "Livrez-vous au Clion et à Sainte-Marie comme à Pornic ?",
        a: "Oui, les trois font une seule commune, au 44210. Le prix et le service sont identiques.",
      },
      {
        q: "Peut-on mettre deux lits d'une place côte à côte pour un couple ?",
        a: "Oui, deux 90 × 190 font un grand lit de 180 de large. Il restera juste une petite jonction au milieu.",
      },
      {
        q: "Ma rue est interdite aux camions, comment faites-vous ?",
        a: "On se gare plus loin et on porte. Dites-nous où commence l'interdiction, on repère avant de venir.",
      },
      {
        q: "Livrez-vous en plein été sur la côte ?",
        a: "Oui, toute l'année. En juillet et août, pensez seulement à commander un peu avant l'arrivée de vos invités.",
      },
      {
        q: "Puis-je faire livrer à Pornic et recevoir la facture ailleurs ?",
        a: "Oui. Indiquez l'adresse de livraison à Pornic et l'adresse de facturation de votre domicile.",
      },
      {
        q: "Quel lit choisir quand la chambre sert aux enfants et aux adultes ?",
        a: "Deux 90 × 190 séparés. Vous les rapprochez pour un couple et vous les écartez pour des cousins.",
      },
    ],
  },
  {
    slug: "clisson",
    nom: "Clisson",
    cp: "44190",
    dep: "44",
    zone: "vignoble",
    accroche: "À Clisson et dans toute la vallée de la Sèvre, on livre et on monte votre literie.",
    logement: {
      titre: "Des rues en pente et de belles vieilles maisons",
      texte: [
        "À Clisson, 78 % des logements sont des maisons et environ un sur six date d'avant 1945. Entre le château, la Trinité et les ponts, ça monte, ça descend, et on ne se gare pas toujours devant sa porte.",
        "On prévoit le temps qu'il faut. Dites-nous si l'accès le plus simple est par la rue du haut ou par celle du bas.",
      ],
    },
    anecdote: {
      titre: "Clisson l'Italienne",
      texte:
        "Au début du dix-neuvième siècle, le sculpteur Lemot est revenu d'Italie avec des envies de Toscane. Tuiles rondes et briques ont donné à la ville son surnom de « Clisson l'Italienne ».",
    },
    conseil: {
      titre: "Vous hébergez des amis en juin ?",
      texte:
        "Le Hellfest attire environ 200 000 personnes chaque année, et les canapés de Clisson le savent. Un matelas une place supplémentaire se garde debout dans un placard.",
      lien: "Voir le matelas 90 × 190",
      url: "/matelas-90x190",
    },
    autour: "On livre le centre, la Trinité et les abords de la Garenne Lemot, ainsi que Gorges, Gétigné, Mouzillon et Saint-Lumine-de-Clisson.",
    faq: [
      {
        q: "Livrez-vous à Clisson pendant le Hellfest ?",
        a: "On évite ces quatre jours, les routes sont trop chargées. On choisit avec vous une date avant ou après.",
      },
      {
        q: "Peut-on stocker un matelas mousse debout ?",
        a: "Quelques semaines, oui, dans une pièce sèche et bien appuyé. Pour plus longtemps, gardez-le à plat.",
      },
      {
        q: "J'habite une vieille maison en pierre avec un escalier étroit, que faut-il mesurer ?",
        a: "La porte d'entrée, l'escalier au plus étroit et la porte de la chambre. Trois chiffres, et on vous répond oui ou non.",
      },
      {
        q: "Clisson est dans le 44, mais ma maison est juste après la limite, en Vendée : vous venez ?",
        a: "Oui, les départements ne comptent pas. Seule la distance compte : moins de 100 km de Nantes.",
      },
      {
        q: "Les fauteuils releveurs sont-ils aussi livrés à Clisson ?",
        a: "Oui, avec la mise en place et le branchement. Le modèle Paris a un moteur, le modèle Bordeaux en a deux.",
      },
      {
        q: "Y a-t-il un supplément pour monter au deuxième étage ?",
        a: "Non. On porte jusqu'à la chambre, au rez-de-chaussée comme sous les toits.",
      },
    ],
  },
  {
    slug: "ancenis-saint-gereon",
    nom: "Ancenis-Saint-Géréon",
    cp: "44150",
    dep: "44",
    zone: "loire",
    accroche: "Entre Nantes et Angers, on livre votre literie à Ancenis-Saint-Géréon et on l'installe.",
    logement: {
      titre: "Un centre ancien au bord de la Loire",
      texte: [
        "À Ancenis-Saint-Géréon, 62 % des logements sont des maisons et un sur six a été construit avant 1945. Dans le centre, les rues sont étroites ; vers Saint-Géréon, on trouve plutôt des pavillons.",
        "Beaucoup de foyers sont locataires ici, 44 % ne possèdent pas leur logement. Bonne nouvelle : un lit, ça se démonte et ça vous suit.",
      ],
    },
    anecdote: {
      titre: "L'enfance de Sim",
      texte:
        "Avant d'être l'humoriste que l'on connaît, Sim a passé une partie de sa jeunesse à Ancenis, de 1942 à 1946. Ses parents y tenaient le cinéma, l'Eden.",
    },
    conseil: {
      titre: "Locataire et bientôt sur le départ ?",
      texte:
        "Prenez une taille courante. Le 140 × 190 entre dans presque tous les logements, et vous n'aurez pas à racheter vos draps au prochain déménagement.",
      lien: "Voir le matelas 140 × 190",
      url: "/matelas-140x190",
    },
    autour: "On livre Ancenis et Saint-Géréon, puis Mésanger, Oudon, Couffé, Vair-sur-Loire et Orée-d'Anjou de l'autre côté du pont.",
    faq: [
      {
        q: "Je déménage dans six mois, dois-je attendre pour acheter un lit ?",
        a: "Non, si vous dormez mal. Choisissez une taille standard et gardez les vis et les pieds dans un sachet pour le remontage.",
      },
      {
        q: "Livrez-vous aussi de l'autre côté du pont, vers Liré ?",
        a: "Oui. Le passage dans le Maine-et-Loire ne change ni le prix ni le service.",
      },
      {
        q: "Ancenis est à combien de Nantes pour vos livraisons ?",
        a: "À environ 35 km à vol d'oiseau, bien à l'intérieur des 100 km livrés gratuitement.",
      },
      {
        q: "Mon propriétaire fournit un vieux lit, pouvez-vous l'emporter ?",
        a: "Demandez-lui d'abord son accord par écrit, puisque le lit lui appartient. Ensuite, on le reprend le jour de la livraison.",
      },
      {
        q: "Vous livrez en centre-ville les jours de marché ?",
        a: "On évite. Dites-nous quel jour votre rue est prise et on en choisit un autre avec vous.",
      },
      {
        q: "Peut-on démonter votre sommier pour un déménagement ?",
        a: "Oui, au moins les pieds. Gardez-les ensemble dans un sac accroché au sommier, vous les retrouverez à l'arrivée.",
      },
    ],
  },
  {
    slug: "cholet",
    nom: "Cholet",
    cp: "49300",
    dep: "49",
    zone: "anjou",
    accroche: "Dans la capitale du mouchoir, on livre votre literie gratuitement, installation comprise.",
    logement: {
      titre: "Six maisons pour quatre appartements",
      texte: [
        "Cholet compte environ 27 800 logements, dont 59 % de maisons. Seul un sur cinq a été construit depuis 1991 : beaucoup de chambres ont donc été pensées pour un lit en 140, avec l'armoire juste en face.",
        "Avant de passer en 160, ouvrez les portes de l'armoire et mesurez ce qu'il reste. Il faut environ 60 cm pour circuler sans se tourner de côté.",
      ],
    },
    anecdote: {
      titre: "Le mouchoir rouge",
      texte:
        "Le mouchoir rouge de Cholet est né d'un souvenir des guerres de Vendée : un chef vendéen portait trois mouchoirs blancs pour être reconnu des siens, et des tireurs d'en face. Une chanson de Théodore Botrel l'a rendu célèbre.",
    },
    conseil: {
      titre: "Une ville de tissu sait reconnaître une bonne housse",
      texte:
        "Regardez les coutures, passez la main à plat, tirez un peu : une housse de qualité ne gondole pas. Et prenez un drap-housse à la bonne hauteur, au moins 25 cm de bonnet pour un matelas de 21 cm.",
      lien: "Voir le matelas mousse 21 cm",
      url: "/produit/matelas-mousse-21-cm",
    },
    autour:
      "On livre tous les quartiers de Cholet, du centre au Val de Moine, puis La Séguinière, Le May-sur-Èvre, La Tessoualle, Maulévrier et Mortagne-sur-Sèvre.",
    faq: [
      {
        q: "Livrez-vous vraiment gratuitement jusqu'à Cholet ?",
        a: "Oui. Cholet, 49300, est à environ 56 km de Nantes à vol d'oiseau. Livraison, montage et reprise de l'ancien lit sont compris.",
      },
      {
        q: "Quel drap-housse pour un matelas de 21 cm ?",
        a: "Un bonnet d'au moins 25 cm. Avec un surmatelas de 7 cm par-dessus, prenez plutôt 30 à 35 cm.",
      },
      {
        q: "Ma chambre fait 9 m², puis-je mettre un lit en 160 ?",
        a: "C'est possible si l'armoire a des portes coulissantes. Sinon, un 140 vous laissera respirer. Donnez-nous les mesures, on regarde ça avec vous au téléphone.",
      },
      {
        q: "Peut-on acheter un fauteuil releveur à Cholet sans se déplacer ?",
        a: "Oui. On vous décrit les deux modèles, on livre celui que vous choisissez et on vous montre comment il marche.",
      },
      {
        q: "Avez-vous un magasin de literie à Cholet ?",
        a: "Non. On vend en ligne et par téléphone, et on vient chez vous. C'est aussi pour cela que la livraison est soignée.",
      },
      {
        q: "Un matelas français, qu'est-ce que ça change ?",
        a: "On sait où et comment il est fait, et on a un fabricant qui répond en cas de souci. Le certificat de garantie est remis à la livraison.",
      },
    ],
  },
  {
    slug: "angers",
    nom: "Angers",
    cp: "49000",
    dep: "49",
    zone: "anjou",
    accroche: "À Angers, de la Doutre à Belle-Beille, on livre et on monte votre lit jusqu'au dernier étage.",
    logement: {
      titre: "Huit logements sur dix sont des appartements",
      texte: [
        "Angers est une ville d'immeubles : 22 % seulement de maisons, et deux foyers sur trois sont locataires. Entre les vieilles maisons du centre et les grands ensembles, les accès n'ont rien à voir.",
        "On vous pose trois questions : quel étage, quel ascenseur, où s'arrêter. Avec ça, on arrive préparé, même depuis Nantes.",
      ],
    },
    anecdote: {
      titre: "Angers la Noire devenue Angers la Blanche",
      texte:
        "On l'appelait « la Noire » pour ses maisons de schiste et ses toits d'ardoise. Au dix-neuvième siècle, le tuffeau clair a pris le dessus, et elle est devenue « la Blanche ». Les fleurs, elles, lui ont donné un troisième surnom : la Ville des fleurs.",
    },
    conseil: {
      titre: "Étudiant à Angers, un vrai lit pour l'année",
      texte:
        "Avec environ 47 000 étudiants, la ville a son lot de canapés-lits. Un matelas une place à 149 €, livré et installé, coûte moins cher qu'un dos en vrac au moment des partiels.",
      lien: "Voir le matelas 90 × 190",
      url: "/matelas-90x190",
    },
    autour:
      "On livre le centre, la Doutre, Saint-Serge, Monplaisir, Belle-Beille et le Lac de Maine, puis Avrillé, Beaucouzé, Trélazé et Saint-Barthélemy-d'Anjou.",
    faq: [
      {
        q: "Livrez-vous partout à Angers, au 49000 comme au 49100 ?",
        a: "Oui, les deux codes postaux sont dans la zone gratuite. Angers est à environ 80 km de Nantes à vol d'oiseau.",
      },
      {
        q: "Je suis étudiant, puis-je commander et faire payer mes parents ?",
        a: "Oui. Indiquez votre adresse pour la livraison et leur numéro pour l'appel de paiement.",
      },
      {
        q: "Mon studio est au cinquième sans ascenseur dans le centre, vous montez ?",
        a: "Oui, c'est compris. Donnez-nous le code de l'immeuble et la largeur de l'escalier s'il est très ancien.",
      },
      {
        q: "Où vous garez-vous dans la Doutre ?",
        a: "Au plus près, sur une place de livraison si elle est libre. Si votre rue est piétonne, dites-nous les heures où l'on peut entrer.",
      },
      {
        q: "Après Angers, vers Saumur, vous livrez encore ?",
        a: "Cela dépend de la distance : au-delà de 100 km de Nantes, on sort de la zone gratuite. Tapez votre code postal sur le site, la réponse est immédiate.",
      },
      {
        q: "Un lit une place suffit-il pour un étudiant ?",
        a: "Pour dormir seul dans un petit studio, oui. Si la pièce fait plus de 18 m², un 140 × 190 change la vie.",
      },
    ],
  },
  {
    slug: "la-roche-sur-yon",
    nom: "La Roche-sur-Yon",
    cp: "85000",
    dep: "85",
    zone: "vendee",
    accroche: "En plein cœur de la Vendée, on livre La Roche-sur-Yon gratuitement, lit monté et ancien emporté.",
    logement: {
      titre: "Moitié maisons, moitié appartements",
      texte: [
        "La Roche-sur-Yon est partagée en deux : 50 % de maisons et presque autant d'appartements. Dans le Pentagone, les rues droites facilitent le stationnement ; dans les quartiers autour, on trouve des pavillons avec allée.",
        "Un peu plus de la moitié des foyers louent leur logement. Si vous changez bientôt d'adresse, dites-le nous, on vous conseille une taille facile à recaser.",
      ],
    },
    anecdote: {
      titre: "« Une ville de boue »",
      texte:
        "Napoléon a voulu une ville neuve en forme de pentagone. En la visitant en 1808, il découvre des murs en terre et s'emporte : « vous avez construit une ville de boue ». La Roche a aussi changé huit fois de nom en moins de 70 ans.",
    },
    conseil: {
      titre: "Ce qui se voit, et ce qui porte",
      texte:
        "Comme pour une maison, la base compte plus que la façade. Un beau matelas sur un sommier affaissé ne tient pas ses promesses. Regardez dessous avant de choisir dessus.",
      lien: "Voir les sommiers",
      url: "/sommiers",
    },
    autour: "On livre le Pentagone, les Forges et tous les quartiers, puis Mouilleron-le-Captif, La Ferrière, Venansault, Nesmy et Aubigny-Les Clouzeaux.",
    faq: [
      {
        q: "La Roche-sur-Yon est-elle dans votre zone gratuite ?",
        a: "Oui, la ville est à un peu plus de 60 km de Nantes à vol d'oiseau. Tout le 85000 est livré sans frais.",
      },
      {
        q: "Peut-on se garer place Napoléon pour livrer un lit ?",
        a: "On cherche la place de livraison la plus proche et on finit à pied. Dites-nous si votre entrée donne sur une autre rue.",
      },
      {
        q: "Comment savoir si mon sommier est encore bon ?",
        a: "Posez une planche bien droite dessus, sans le matelas. Si vous voyez le jour au milieu, ou si une latte est cassée, il faut le changer.",
      },
      {
        q: "Livrez-vous une maison dans un lotissement tout neuf que le GPS ne connaît pas ?",
        a: "Oui. Donnez-nous le numéro du lot et la rue la plus proche, on vous appelle en arrivant dans le quartier.",
      },
      {
        q: "Matelas et sommier : faut-il les prendre ensemble ?",
        a: "C'est plus simple et ils s'useront en même temps. Mais si votre sommier est plat et solide, gardez-le, on vous le dira.",
      },
      {
        q: "Vous reprenez l'ancien lit même à cette distance ?",
        a: "Oui, la reprise est offerte partout où l'on livre, à La Roche comme à Nantes.",
      },
    ],
  },
  {
    slug: "challans",
    nom: "Challans",
    cp: "85300",
    dep: "85",
    zone: "vendee",
    accroche: "À Challans, votre matelas arrive à la maison, posé sur son sommier, sans passer par un magasin.",
    logement: {
      titre: "Des maisons, souvent de plain-pied",
      texte: [
        "78 % des logements de Challans sont des maisons, et plus de la moitié ont été construits depuis 1991. En bordure de marais, on bâtit volontiers sans étage : parfait pour livrer, et pour vieillir chez soi.",
        "Si vous préparez une chambre pour vos vieux jours, pensez à la hauteur du lit. Assis au bord, vos pieds doivent toucher le sol, genoux à angle droit.",
      ],
    },
    anecdote: {
      titre: "Un canard à la Tour d'Argent, une église sans clocher",
      texte:
        "Le canard de Challans est servi à la Tour d'Argent, à Paris. L'église, elle, attend toujours son clocher : on voit encore sur la façade les pierres prévues pour l'accrocher.",
    },
    conseil: {
      titre: "La bonne hauteur de lit après 65 ans",
      texte:
        "Un lit trop bas oblige à pousser fort sur les genoux. Entre 50 et 60 cm du sol au dessus du matelas, se lever devient plus facile. Mesurez votre chaise préférée, c'est un bon repère.",
      lien: "Voir les fauteuils releveurs",
      url: "/fauteuils-releveurs",
    },
    autour: "On livre Challans et le marais : Sallertaine, Soullans, La Garnache, Commequiers, Le Perrier et Froidfond.",
    faq: [
      {
        q: "Livrez-vous à Challans les mardis de marché ?",
        a: "On préfère un autre jour si vous habitez le centre. Ailleurs dans la commune, le marché ne gêne pas.",
      },
      {
        q: "Quelle hauteur de lit pour une personne qui a mal aux genoux ?",
        a: "Autour de 55 cm, matelas compris. On additionne la hauteur du sommier, des pieds et les 21 cm du matelas mousse avec vous.",
      },
      {
        q: "Vous livrez les maisons du marais breton autour de Challans ?",
        a: "Oui, jusqu'à Sallertaine et Le Perrier. Dites-nous si un pont étroit ou un chemin limite le passage.",
      },
      {
        q: "Challans est à quelle distance de votre bureau ?",
        a: "À environ 47 km de Nantes à vol d'oiseau. Le 85300 est donc livré gratuitement.",
      },
      {
        q: "Fauteuil releveur et matelas : peut-on tout recevoir ensemble ?",
        a: "Oui, dans la même livraison. On monte le lit, on branche le fauteuil, et on repart avec les cartons.",
      },
      {
        q: "Peut-on essayer le fauteuil avant ?",
        a: "On n'a pas de salle d'exposition. On prend vos mesures au téléphone, et vous avez 14 jours pour changer d'avis après la livraison.",
      },
    ],
  },
  {
    slug: "basse-goulaine",
    nom: "Basse-Goulaine",
    cp: "44115",
    dep: "44",
    zone: "vignoble",
    accroche: "À Basse-Goulaine, votre lit vient à vous : pas de zone commerciale, pas de matelas sur le toit de la voiture.",
    logement: {
      titre: "Huit logements sur dix sont des maisons",
      texte: [
        "Basse-Goulaine est une commune de propriétaires, trois foyers sur quatre, avec beaucoup de maisons à étage. Le lit se choisit rarement dans l'urgence, et c'est tant mieux.",
        "Prenez le temps de comparer. Le prix est le même au téléphone et sur le site.",
      ],
    },
    anecdote: {
      titre: "La commune d'en bas, tout simplement",
      texte:
        "Haute-Goulaine est en amont, Basse-Goulaine en aval : les deux tiennent leur nom de la rivière la Goulaine. Et on y dort depuis longtemps, puisqu'un menhir, la Pierre Frite, y tient debout depuis le Néolithique.",
    },
    conseil: {
      titre: "Un fauteuil pour papa ou maman",
      texte: "Le fauteuil releveur soulève doucement l'assise pour aider à se remettre debout. Placez-le à 20 ou 30 cm du mur, et près d'une prise.",
      lien: "Voir les fauteuils releveurs",
      url: "/fauteuils-releveurs",
    },
    autour: "On livre tout Basse-Goulaine, ainsi que Haute-Goulaine, Saint-Sébastien-sur-Loire, Saint-Julien-de-Concelles et Vertou.",
    faq: [
      {
        q: "Pourquoi acheter en ligne quand on a des magasins de literie à Basse-Goulaine ?",
        a: "Pour ne pas avoir à transporter, monter et jeter vous-même. Chez nous, ces trois choses sont dans le prix affiché.",
      },
      {
        q: "Le fauteuil releveur est-il installé aussi ?",
        a: "Oui. On le met en place, on le branche, on vous montre la télécommande et on emporte les cartons.",
      },
      {
        q: "Je peux charger un matelas dans ma voiture, y a-t-il une remise ?",
        a: "Non, le prix est le même. Autant nous laisser porter : la livraison et l'installation sont gratuites.",
      },
      {
        q: "Vos prix changent-ils selon la commune ?",
        a: "Non. Un habitant de Basse-Goulaine, 44115, paie exactement le même prix qu'un Nantais.",
      },
      {
        q: "Faut-il retourner son matelas de temps en temps ?",
        a: "Tournez-le tête-pied tous les trois mois la première année, puis deux fois par an. Il s'use ainsi de façon plus régulière.",
      },
      {
        q: "Un fauteuil releveur prend-il beaucoup de place ?",
        a: "Comptez de quoi allonger les jambes devant et un peu de recul derrière. Donnez-nous la place dont vous disposez, on vous dit si ça passe.",
      },
    ],
  },
  {
    slug: "thouare-sur-loire",
    nom: "Thouaré-sur-Loire",
    cp: "44470",
    dep: "44",
    zone: "metropole",
    accroche: "À Thouaré, on dépose le lit neuf dans la chambre et vous gardez votre samedi.",
    logement: {
      titre: "Une commune qui s'est beaucoup construite",
      texte: [
        "À Thouaré-sur-Loire, 62 % des logements sont sortis de terre depuis 1991. Beaucoup de jeunes familles, donc beaucoup de chambres d'enfants à équiper l'une après l'autre.",
        "Vous pouvez grouper : deux lits d'enfants et celui des parents, tout arrive et se monte en une seule fois.",
      ],
    },
    anecdote: {
      titre: "Des ponts dynamités trois fois",
      texte:
        "Les ponts de Thouaré, ouverts vers 1880, ont été dynamités à trois reprises, notamment en 1940. Et c'est ici qu'est né Yvon Fauconnier, vainqueur de la Transat anglaise en 1984.",
    },
    conseil: {
      titre: "Quand passer du petit lit au grand lit ?",
      texte: "Vers 3 ou 4 ans, quand l'enfant enjambe ses barreaux. Un 90 × 190 le suit jusqu'à l'adolescence, à condition de ne pas le prendre trop mou.",
      lien: "Voir le matelas une place",
      url: "/matelas-90x190",
    },
    autour: "On livre toute la commune, puis Mauves-sur-Loire, Carquefou, Sainte-Luce, et Saint-Julien-de-Concelles de l'autre côté du pont.",
    faq: [
      {
        q: "Peut-on commander plusieurs lits pour les enfants en une fois ?",
        a: "Oui, et on les monte tous dans la même visite. Dites-nous quelle chambre reçoit quel lit.",
      },
      {
        q: "Un matelas mousse convient-il à un enfant ?",
        a: "Oui, s'il est assez ferme pour bien le porter. Le nôtre fait 21 cm d'épaisseur, avec un soutien ferme et régulier.",
      },
      {
        q: "Thouaré partage son code postal avec Carquefou, ça pose problème ?",
        a: "Non, écrivez bien « Thouaré-sur-Loire » à côté du 44470 et on arrive au bon endroit.",
      },
      {
        q: "On emménage et on n'a pas encore de lit du tout, que prévoir ?",
        a: "Le matelas, le sommier et l'oreiller suffisent pour la première nuit. « Composez votre lit » vous guide en quelques touches.",
      },
      {
        q: "Vos livreurs enlèvent-ils les plastiques et les cartons ?",
        a: "Oui, tous. On repart avec les emballages et avec l'ancien lit s'il y en a un.",
      },
      {
        q: "Peut-on protéger le matelas d'un enfant qui fait encore pipi au lit ?",
        a: "Oui, avec une alèse imperméable sous le drap. Prenez-en deux, pour en avoir toujours une sèche.",
      },
    ],
  },
  {
    slug: "treillieres",
    nom: "Treillières",
    cp: "44119",
    dep: "44",
    zone: "metropole",
    accroche: "À Treillières, neuf chambres sur dix sont dans une maison : on monte la literie à l'étage pour vous.",
    logement: {
      titre: "Le pays des maisons et des propriétaires",
      texte: [
        "Treillières compte 87 % de maisons et 80 % de propriétaires, l'une des plus fortes parts autour de Nantes. Des lotissements récents, mais aussi des villages en granit comme Garambeau ou la Ménardais.",
        "Dans une longère, les portes sont parfois plus basses que dans un pavillon. Une mesure rapide avec un mètre évite toute surprise.",
      ],
    },
    anecdote: {
      titre: "Un clocher en forme de poire",
      texte: "L'église Saint-Symphorien porte un clocher « en poire », une forme rare. Et à Garambeau, on voit encore les anciens fours à pain du village.",
    },
    conseil: {
      titre: "Une suite parentale au calme",
      texte: "Si vous aménagez les combles, pensez au lit avant de poser la trappe ou l'escalier. Un matelas en 160 a besoin d'un passage dégagé.",
      lien: "Composer votre lit",
      url: "/composer-mon-lit",
    },
    autour: "On livre le bourg, Garambeau, la Ménardais et les hameaux, ainsi que Grandchamp-des-Fontaines, Vigneux-de-Bretagne et Notre-Dame-des-Landes.",
    faq: [
      {
        q: "Ma chambre est dans des combles avec un escalier escamotable, est-ce faisable ?",
        a: "Pour un matelas, parfois. Pour un sommier, rarement. Envoyez-nous une photo de l'ouverture avec ses mesures avant de commander.",
      },
      {
        q: "Vous livrez aussi dans les villages en granit autour de Treillières ?",
        a: "Oui, à Garambeau comme à la Ménardais. Indiquez-nous le nom du village en plus de la rue.",
      },
      {
        q: "Faut-il un sommier de la même marque que le matelas ?",
        a: "Non. Il doit surtout avoir la même taille, être plat et bien porter au milieu.",
      },
      {
        q: "Peut-on garder l'ancien matelas pour la chambre d'amis ?",
        a: "Bien sûr. Dites-le au moment de commander, et on ne l'emporte pas. Vous ne payez ni plus ni moins.",
      },
      {
        q: "Quelle garantie sur la literie livrée à Treillières ?",
        a: "De 2 à 5 ans selon le modèle, écrite sur le certificat que l'on vous remet à la livraison.",
      },
      {
        q: "À quelle distance du radiateur placer le lit ?",
        a: "Laissez au moins 30 cm. Trop près, la chaleur dessèche l'air et vous réveille la nuit.",
      },
    ],
  },
  {
    slug: "sautron",
    nom: "Sautron",
    cp: "44880",
    dep: "44",
    zone: "metropole",
    accroche: "À Sautron, votre matelas est livré, posé et prêt pour la nuit même.",
    logement: {
      titre: "Des maisons calmes de part et d'autre de la route de Vannes",
      texte: [
        "Sautron s'est développé le long de l'ancienne nationale Nantes-Vannes. Sept logements sur dix sont des maisons, et la moitié date d'après 1991.",
        "Si vous habitez sur l'axe principal, indiquez-nous une rue voisine où l'on peut s'arrêter quelques minutes sans gêner.",
      ],
    },
    anecdote: {
      titre: "La chapelle d'un duc de Bretagne",
      texte:
        "François II, duc de Bretagne et père de la duchesse Anne, fit construire la chapelle de Bongarant au quinzième siècle. Le footballeur Maxime Bossis fait lui aussi partie des figures de la commune.",
    },
    conseil: {
      titre: "Bruit de la route la nuit ?",
      texte:
        "Éloignez la tête de lit de la fenêtre et du mur côté rue. Des rideaux épais jusqu'au sol aident aussi. Le lit, lui, ne doit pas grincer : un sommier fatigué, ça s'entend.",
      lien: "Voir les sommiers",
      url: "/sommiers",
    },
    autour: "On livre tout Sautron, de la Linière à Bongarant, puis Vigneux-de-Bretagne, Orvault, Couëron et Saint-Étienne-de-Montluc.",
    faq: [
      {
        q: "Pourquoi mon lit grince-t-il ?",
        a: "Neuf fois sur dix, c'est le sommier ou une vis du cadre. Posez le matelas au sol une nuit : si le bruit disparaît, le matelas n'y est pour rien.",
      },
      {
        q: "Livrez-vous à Sautron en 44880 sans minimum d'achat ?",
        a: "Oui, même pour un seul matelas une place. Il n'y a pas de montant minimum pour un matelas ou un sommier.",
      },
      {
        q: "Peut-on dormir dessus dès le premier soir ?",
        a: "Oui. Ouvrez la fenêtre une heure ou deux pour chasser l'odeur du neuf, faites le lit, et c'est prêt.",
      },
      {
        q: "Je préfère régler autrement que par carte, est-ce possible ?",
        a: "Le paiement se fait par carte, quand on vous appelle avant la livraison. Si cela vous bloque, dites-le nous à ce moment-là.",
      },
      {
        q: "Un surmatelas peut-il sauver un matelas trop dur ?",
        a: "Oui, si le matelas est encore plat. Notre surmatelas ajoute 7 cm de mousse à mémoire de forme et tient avec 4 attaches.",
      },
      {
        q: "Le matelas neuf paraît plus dur que l'ancien, est-ce normal ?",
        a: "Oui, votre corps avait pris l'habitude du creux. Donnez-vous deux ou trois semaines avant de juger.",
      },
    ],
  },
  {
    slug: "les-sorinieres",
    nom: "Les Sorinières",
    cp: "44840",
    dep: "44",
    zone: "metropole",
    accroche: "Aux Sorinières, le lit neuf arrive, l'ancien repart, et vous n'avez rien soulevé.",
    logement: {
      titre: "Une petite ville récente au sud de Nantes",
      texte: [
        "Près de six logements sur dix aux Sorinières ont été construits depuis 1991, et les trois quarts sont des maisons. Peu de vieux escaliers à vis, donc des livraisons plutôt simples.",
        "Le point à surveiller ici, c'est plutôt le demi-tour : dites-nous si vous êtes au fond d'une impasse ou dans une allée privée.",
      ],
    },
    anecdote: {
      titre: "Dormir dans une abbaye",
      texte:
        "L'abbaye de Villeneuve, fondée en 1201 à la demande de la duchesse Constance de Bretagne, a été en partie détruite à la Révolution. Restaurée en 1977, elle est devenue un hôtel : on peut vraiment y passer la nuit.",
    },
    conseil: {
      titre: "Le confort de l'hôtel à la maison",
      texte:
        "Ce que l'on aime à l'hôtel, c'est un lit haut, un matelas épais et une couche moelleuse dessus. Un sommier, un matelas ferme et un surmatelas donnent le même effet.",
      lien: "Voir le surmatelas",
      url: "/surmatelas",
    },
    autour: "On livre toute la commune et ses voisines : Pont-Saint-Martin, Le Bignon, Vertou, Rezé et Château-Thébaud.",
    faq: [
      {
        q: "Comment avoir un lit moelleux qui soutient quand même ?",
        a: "Gardez un matelas ferme dessous et ajoutez l'accueil au-dessus, avec un surmatelas. Vous réglez le confort sans perdre le maintien.",
      },
      {
        q: "Livrez-vous au fond d'une allée privée aux Sorinières ?",
        a: "Oui. Prévenez-nous s'il y a un portail, une borne ou peu de place pour manœuvrer.",
      },
      {
        q: "Le surmatelas se lave-t-il ?",
        a: "Sa housse se retire et passe en machine à 30 °C. Pas de sèche-linge.",
      },
      {
        q: "Quel jour livrez-vous aux Sorinières ?",
        a: "Il n'y a pas de jour imposé. Vous indiquez les vôtres, on vous appelle, et on choisit ensemble.",
      },
      {
        q: "Puis-je commander pour mes parents qui habitent la commune ?",
        a: "Oui. Mettez leur adresse en livraison et votre numéro pour l'appel, on s'arrange avec vous.",
      },
      {
        q: "Peut-on poser un surmatelas sur un canapé-lit ?",
        a: "Oui, si on le retire pour replier. Vérifiez la largeur : le nôtre existe en 140 × 190 et en 160 × 200.",
      },
    ],
  },
  {
    slug: "bouaye",
    nom: "Bouaye",
    cp: "44830",
    dep: "44",
    zone: "estuaire",
    accroche: "À Bouaye, entre lac et vignes, on livre et on installe votre literie gratuitement.",
    logement: {
      titre: "Huit maisons sur dix logements, souvent avec un jardin",
      texte: [
        "Bouaye compte 79 % de maisons. Une bonne part a été construite depuis 1991, mais le bourg garde ses maisons de ville serrées les unes contre les autres.",
        "Si l'entrée donne directement sur la rue, on décharge vite et on finit l'installation porte fermée, surtout en hiver.",
      ],
    },
    anecdote: {
      titre: "Une commune littorale sans la mer",
      texte: "Grâce au lac de Grand-Lieu, Bouaye est considérée par la loi comme une commune littorale. Ses habitants, eux, s'appellent les Boscéens.",
    },
    conseil: {
      titre: "Allergies au printemps ?",
      texte: "Aérez la chambre tôt le matin, lavez les draps à 60 °C et passez l'aspirateur sur le matelas à chaque changement de saison.",
      lien: "Voir le matelas latex",
      url: "/matelas-latex",
    },
    autour: "On livre Bouaye et ses voisins du lac : Saint-Aignan-Grandlieu, Saint-Léger-les-Vignes, Brains et La Montagne.",
    faq: [
      {
        q: "Comment nettoyer un matelas sans l'abîmer ?",
        a: "Aspirateur, puis une éponge à peine humide sur la tache, jamais trempée. Laissez sécher plusieurs heures, fenêtre ouverte, avant de refaire le lit.",
      },
      {
        q: "Bouaye est-elle assez près pour la livraison gratuite ?",
        a: "Oui, la commune est à une douzaine de kilomètres de Nantes. On livre bien plus loin que ça sans frais.",
      },
      {
        q: "Vous reprenez un matelas taché ou abîmé ?",
        a: "Oui, son état n'a pas d'importance. S'il est mouillé, prévenez-nous avant pour qu'on le protège au transport.",
      },
      {
        q: "Le latex a-t-il une odeur ?",
        a: "Une légère odeur de neuf les premiers jours, qui part en aérant.",
      },
      {
        q: "Faut-il quelqu'un pour vous aider à porter ?",
        a: "Non, c'est notre travail. Dégagez seulement le couloir et le tour du lit.",
      },
      {
        q: "À quelle fréquence changer un matelas quand on a des allergies ?",
        a: "Dès qu'il est creusé ou qu'il a plus de dix ans. Entre-temps, une housse lavable et des draps passés à 60 °C font la plus grosse part du travail.",
      },
      {
        q: "Vos matelas arrivent-ils avec une garantie écrite ?",
        a: "Oui, un certificat vous est remis à la livraison. Il indique la durée, de 2 à 5 ans, et ce qui est couvert.",
      },
    ],
  },
  {
    slug: "saint-philbert-de-grand-lieu",
    nom: "Saint-Philbert-de-Grand-Lieu",
    cp: "44310",
    dep: "44",
    zone: "vignoble",
    accroche: "À Saint-Philbert-de-Grand-Lieu, on livre votre lit dans le bourg et dans tous les hameaux.",
    logement: {
      titre: "Neuf logements sur dix sont des maisons",
      texte: [
        "C'est l'une des plus fortes parts de maisons autour de Nantes : 92 %. On y trouve de grandes chambres, parfois une dépendance transformée pour les parents ou pour un ado.",
        "Une chambre au fond de la cour ou au-dessus du garage ? On y va aussi, tant qu'il y a un accès pour porter.",
      ],
    },
    anecdote: {
      titre: "Une église de plus de mille ans",
      texte:
        "L'abbatiale du bourg date du neuvième siècle, au temps des descendants de Charlemagne. On peut encore descendre dans sa crypte. Les habitants, eux, s'appellent les Philibertins.",
    },
    conseil: {
      titre: "Équiper une dépendance ou un studio",
      texte:
        "Commencez par le lit, le reste suit. Pour une pièce qui sert de temps en temps, un 140 × 190 en mousse fait le confort sans prendre toute la place.",
      lien: "Composer votre lit",
      url: "/composer-mon-lit",
    },
    autour: "On livre le bourg et les hameaux jusqu'aux bords du lac, puis La Chevrolière, Geneston, Saint-Lumine-de-Coutais et Pont-Saint-Martin.",
    faq: [
      {
        q: "Livrez-vous dans une dépendance au fond du jardin ?",
        a: "Oui. Dites-nous s'il y a de l'herbe ou un chemin en dur, surtout l'hiver, pour qu'on prenne de quoi rester propres.",
      },
      {
        q: "Vous passez dans les hameaux autour du lac de Grand-Lieu ?",
        a: "Oui, tout le 44310 est livré, même les maisons isolées.",
      },
      {
        q: "Quel matelas pour un adolescent qui grandit ?",
        a: "Un matelas ferme en 90 × 190, ou en 140 × 190 si la chambre est assez grande. Il servira longtemps.",
      },
      {
        q: "Peut-on commander aujourd'hui et être livré dans un mois ?",
        a: "Oui. Dites-nous à partir de quand vous êtes prêt, et on fixe la date avec vous à ce moment-là.",
      },
      {
        q: "Vous reprenez l'ancien lit même s'il est à l'étage de la grange ?",
        a: "On reprend l'ancien matelas et son sommier s'ils sont accessibles sans danger. Descendez-les si l'échelle est la seule solution.",
      },
      {
        q: "Un lit peut-il se monter sur un sol en terre cuite inégal ?",
        a: "Oui. On regarde où il bouge et on place une cale sous le bon pied.",
      },
    ],
  },
  {
    slug: "guerande",
    nom: "Guérande",
    cp: "44350",
    dep: "44",
    zone: "cote",
    accroche: "Dans les remparts ou côté marais salants, on livre votre lit à Guérande jusqu'à la chambre.",
    logement: {
      titre: "Une cité close et ses quartiers de maisons",
      texte: [
        "Derrière les remparts, les rues sont étroites et les maisons se touchent. Autour, ce sont surtout des pavillons : 74 % des logements de Guérande sont des maisons, et 15 % servent aux vacances.",
        "En ville close, on vient de préférence en dehors des jours de marché. Côté Saillé ou Clis, on arrive jusqu'à la porte.",
      ],
    },
    anecdote: {
      titre: "Un tour de ville de 1 434 mètres",
      texte: "Guérande a gardé ses remparts en entier, ce qui est rare. Ils font 1 434 mètres et sont classés depuis 1877.",
    },
    conseil: {
      titre: "Murs en pierre, chambre fraîche",
      texte:
        "Dans une maison ancienne, évitez de coller la tête de lit contre un mur de pierre froid. Cinq centimètres d'air suffisent pour que le matelas reste sec.",
      lien: "Voir les sommiers",
      url: "/sommiers",
    },
    autour: "On livre la cité, Saillé et les villages du marais, puis La Turballe, Saint-Molf, Le Pouliguen, Batz-sur-Mer et Saint-Lyphard.",
    faq: [
      {
        q: "Pouvez-vous entrer dans la ville close pour livrer ?",
        a: "On s'approche autant que la circulation le permet, puis on termine à pied. Dites-nous la porte la plus proche de chez vous.",
      },
      {
        q: "Vous évitez les jours de marché ?",
        a: "Oui, si vous habitez dans les remparts, on choisit avec vous un autre jour, c'est plus simple pour tout le monde.",
      },
      {
        q: "Guérande est à plus de 60 km de Nantes, y a-t-il un supplément ?",
        a: "Aucun. Tant qu'on est à moins de 100 km, la livraison, le montage et la reprise sont offerts.",
      },
      {
        q: "Mon escalier est en colimaçon, que me conseillez-vous ?",
        a: "Mesurez la largeur utile des marches. Un matelas mousse se courbe un peu pour passer ; un sommier large, non. On regarde ensemble avant.",
      },
      {
        q: "J'ouvre une chambre d'hôtes, vendez-vous aux professionnels ?",
        a: "Appelez-nous avec le nombre de chambres et les tailles, on en parle avec vous.",
      },
      {
        q: "Un mur en pierre humide peut-il abîmer un matelas ?",
        a: "Oui, s'il le touche. Reculez le lit de quelques centimètres et regardez derrière une ou deux fois par an.",
      },
    ],
  },
  {
    slug: "pornichet",
    nom: "Pornichet",
    cp: "44380",
    dep: "44",
    zone: "cote",
    accroche: "Face à la baie ou à Sainte-Marguerite, votre literie est livrée à Pornichet et montée sur place.",
    logement: {
      titre: "Autant de résidences de vacances que de maisons habitées à l'année",
      texte: [
        "À Pornichet, 49 % des logements sont des résidences secondaires. Un peu plus de la moitié sont des appartements, beaucoup en bord de mer, avec un code d'entrée et un ascenseur.",
        "Notez le code, l'étage et le numéro de la porte. Ce sont trois détails, mais un samedi d'été, ils évitent dix minutes de téléphone.",
      ],
    },
    anecdote: {
      titre: "La plage des libraires",
      texte:
        "À la fin du dix-neuvième siècle, des éditeurs parisiens ont fait la mode de Pornichet : on les appelait « les libraires ». L'astronome Camille Flammarion était de la bande. La commune, elle, n'existe que depuis 1900.",
    },
    conseil: {
      titre: "Studio à la mer : gagner de la place",
      texte:
        "Dans un petit studio, un vrai lit en 140 contre le mur est plus confortable qu'un canapé que l'on déplie. Rangez dessous si le sommier est sur pieds.",
      lien: "Voir le matelas 140 × 190",
      url: "/matelas-140x190",
    },
    autour: "On livre le centre, Sainte-Marguerite, Bonne-Source et la pointe du Bé, ainsi que La Baule, Saint-Nazaire et Saint-André-des-Eaux.",
    faq: [
      {
        q: "Peut-on ranger des affaires sous le lit ?",
        a: "Oui, avec un sommier sur pieds. Des boîtes basses glissent facilement dessous, et l'air continue de circuler.",
      },
      {
        q: "Je remplace un clic-clac par un vrai lit, vous reprenez le clic-clac ?",
        a: "La reprise gratuite vise un matelas et un sommier. Pour un clic-clac, demandez-nous avant, on vous répond franchement.",
      },
      {
        q: "Le syndic interdit les livraisons le dimanche, est-ce un souci ?",
        a: "Non, on ne vous proposera pas ce jour-là. Dites-nous aussi s'il y a des horaires à respecter en semaine.",
      },
      {
        q: "Un matelas supporte-t-il l'air marin ?",
        a: "Oui, si la chambre est aérée. Ne laissez pas le matelas contre un mur extérieur, et changez les draps à chaque séjour.",
      },
      {
        q: "Comment commander depuis Paris pour mon appartement de Pornichet ?",
        a: "Passez commande avec l'adresse de Pornichet, puis on convient par téléphone d'un jour où quelqu'un sera là pour ouvrir.",
      },
      {
        q: "Un matelas mousse est-il facile à déplacer pour le ménage ?",
        a: "Oui, la mousse est légère à manier. Une personne seule peut soulever un 90 × 190.",
      },
    ],
  },
  {
    slug: "saint-brevin-les-pins",
    nom: "Saint-Brevin-les-Pins",
    cp: "44250",
    dep: "44",
    zone: "cote",
    accroche: "Aux Pins comme à l'Océan, on traverse l'estuaire pour installer votre lit à Saint-Brevin.",
    logement: {
      titre: "Deux centres, des villas et des hameaux",
      texte: [
        "Saint-Brevin a deux cœurs, les Pins et l'Océan. Côté mer, des villas et quelques immeubles ; à l'est, des hameaux dispersés. 72 % des logements sont des maisons et un sur trois sert aux vacances.",
        "Le sable s'invite partout : on pose le matelas sur son sommier sans le traîner par terre.",
      ],
    },
    anecdote: {
      titre: "Les Fesses du Diable",
      texte:
        "Saint-Brevin compte neuf sites de mégalithes. L'un d'eux s'appelle officiellement la Pierre des Fesses du Diable, et un autre la pierre de Gargantua.",
    },
    conseil: {
      titre: "Du sable dans le lit ?",
      texte: "Secouez les draps dehors, puis aspirez le matelas avec l'embout à tissu. Évitez de frotter : le sable use la housse.",
      lien: "Voir les matelas",
      url: "/matelas",
    },
    autour: "On livre les Pins, l'Océan et les hameaux de l'est, puis Corsept, Saint-Père-en-Retz, Paimbœuf et Saint-Michel-Chef-Chef.",
    faq: [
      {
        q: "Le pont de Saint-Nazaire rallonge-t-il la livraison ?",
        a: "Non, depuis Nantes on arrive par le sud de la Loire. Et le prix reste le même des deux côtés.",
      },
      {
        q: "Vous livrez dans un camping ou un mobil-home ?",
        a: "Appelez-nous d'abord : les lits de mobil-home ont souvent des tailles à part, et les nôtres font 90 × 190, 140 × 190 et 160 × 200.",
      },
      {
        q: "Peut-on livrer pendant que je suis à la plage ?",
        a: "Il faut quelqu'un dans la maison. On vous prévient avant d'arriver, vous avez le temps de remonter.",
      },
      {
        q: "Quel lit pour recevoir des amis à Saint-Brevin ?",
        a: "Un 140 × 190 en mousse ferme convient à presque tout le monde. Ajoutez un surmatelas si vos amis aiment le moelleux.",
      },
      {
        q: "Vous reprenez les vieux matelas entassés dans le garage ?",
        a: "On reprend celui que l'on remplace, avec son sommier. S'il y en a d'autres, parlez-nous-en avant la livraison.",
      },
      {
        q: "Peut-on laisser un matelas dans une maison sans chauffage l'hiver ?",
        a: "Oui, debout ou relevé d'un côté, sans drap ni plastique, pour que l'air passe dessous.",
      },
    ],
  },
  {
    slug: "savenay",
    nom: "Savenay",
    cp: "44260",
    dep: "44",
    zone: "estuaire",
    accroche: "Sur le coteau de Savenay, on monte votre lit jusqu'à la chambre et on emporte l'ancien.",
    logement: {
      titre: "Des maisons à flanc de coteau",
      texte: [
        "Le bourg de Savenay est bâti sur le Sillon de Bretagne, au-dessus des marais de Loire. Plus des trois quarts des logements sont des maisons, et certaines ont l'entrée d'un côté et la chambre un étage plus bas.",
        "Dites-nous par où l'on entre et où l'on dort : monter ou descendre, pour nous, c'est pareil.",
      ],
    },
    anecdote: {
      titre: "L'entrepreneur avait filé",
      texte:
        "L'église Saint-Martin, construite vers 1841, a été livrée inachevée parce que l'entrepreneur avait pris la fuite. Nous, on ne part qu'une fois le lit monté.",
    },
    conseil: {
      titre: "Le bon sens pour un lit en pente douce",
      texte:
        "Dans une vieille maison, le sol n'est pas toujours droit. Mettez la tête du lit du côté le plus haut, et calez les pieds du sommier plutôt que le matelas.",
      lien: "Voir les sommiers",
      url: "/sommiers",
    },
    autour: "On livre Savenay, La Chapelle-Launay, Malville, Bouée, Lavau-sur-Loire et Campbon.",
    faq: [
      {
        q: "Le plancher de ma chambre penche, comment installer le lit ?",
        a: "On pose le sommier, on regarde s'il est stable et on vous dit s'il faut une cale sous un pied.",
      },
      {
        q: "Je prends le train à Savenay tous les matins, quand appelez-vous ?",
        a: "Quand ça vous arrange. On joint les clients du lundi au samedi, entre 7 h et 23 h, donc aussi le soir.",
      },
      {
        q: "Livrez-vous les hameaux du côté des marais ?",
        a: "Oui. L'hiver, si votre route est inondée, on attend simplement qu'elle rouvre et on reprend date avec vous.",
      },
      {
        q: "Savenay est à mi-chemin de Nantes et Saint-Nazaire : qui livre ?",
        a: "C'est nous. Vous gardez le même numéro du premier appel jusqu'à l'installation.",
      },
      {
        q: "Peut-on ajouter un oreiller après avoir commandé ?",
        a: "Oui, tant que la livraison n'est pas faite. Appelez-nous et on voit ça avec vous.",
      },
      {
        q: "Un matelas peut-il glisser sur son sommier ?",
        a: "Oui, si le sommier est très lisse. Une fine nappe antidérapante, vendue au mètre, suffit à le caler.",
      },
    ],
  },
  {
    slug: "pontchateau",
    nom: "Pontchâteau",
    cp: "44160",
    dep: "44",
    zone: "nord",
    accroche: "Près de la Brière, on livre votre literie à Pontchâteau et dans tous ses villages.",
    logement: {
      titre: "Un bourg et beaucoup de villages autour",
      texte: [
        "À Pontchâteau, huit logements sur dix sont des maisons, et la commune compte plusieurs villages avec leur propre église, comme Saint-Guillaume et Saint-Roch. Une adresse peut donc être à plusieurs kilomètres du centre.",
        "Donnez-nous le nom du village avec celui de la rue. Et si votre maison est en retrait, dites-nous ce que l'on voit depuis la route.",
      ],
    },
    anecdote: {
      titre: "Le réalisateur des Demoiselles est né rue Nantaise",
      texte: "Jacques Demy, à qui l'on doit Les Parapluies de Cherbourg et Les Demoiselles de Rochefort, est né à Pontchâteau le 5 juin 1931, rue Nantaise.",
    },
    conseil: {
      titre: "Vous êtes sportif ?",
      texte:
        "Après l'effort, le corps récupère surtout la nuit. Un matelas ni trop dur ni creusé, et une chambre fraîche, autour de 18 °C, font déjà beaucoup.",
      lien: "Lire comment choisir son matelas",
      url: "/comment-choisir-son-matelas",
    },
    autour: "On livre le centre, Saint-Guillaume, Saint-Roch et le côté de Coët-Roz, ainsi que Drefféac, Crossac, Besné et Sainte-Anne-sur-Brivet.",
    faq: [
      {
        q: "Vous livrez à Saint-Guillaume ou à Saint-Roch ?",
        a: "Oui, dans tous les villages de Pontchâteau, code postal 44160, sans rien ajouter au prix.",
      },
      {
        q: "Quelle température pour bien dormir ?",
        a: "Autour de 18 °C dans la chambre. S'il fait plus chaud, commencez par alléger la couette.",
      },
      {
        q: "Mon ancien sommier est en fer et très lourd, vous le reprenez ?",
        a: "Oui. S'il est vissé au mur ou à la tête de lit, prévenez-nous pour qu'on vienne avec les bons outils.",
      },
      {
        q: "Peut-on voir les matelas quelque part près de Pontchâteau ?",
        a: "Non, on n'a pas de magasin. On vous décrit la fermeté au téléphone, et le matelas mousse premier prix s'essaie 15 jours chez vous.",
      },
      {
        q: "Vous donnez un délai pour la livraison ?",
        a: "On fixe la date avec vous après la commande. Sauf accord entre nous, c'est au plus tard 30 jours après.",
      },
      {
        q: "Je fais beaucoup de vélo et je dors mal après, est-ce le lit ?",
        a: "Pas forcément. Laissez deux heures entre la sortie et le coucher. Si vous avez mal aux hanches au réveil, là, regardez le matelas.",
      },
    ],
  },
  {
    slug: "blain",
    nom: "Blain",
    cp: "44130",
    dep: "44",
    zone: "nord",
    accroche: "À Blain, près de la forêt du Gâvre, votre literie est livrée et installée gratuitement.",
    logement: {
      titre: "Beaucoup de maisons anciennes, à la ville comme à la campagne",
      texte: [
        "84 % des logements de Blain sont des maisons, et plus d'un sur cinq a été bâti avant 1945. On trouve des plafonds bas, des portes étroites et des planchers en bois qui craquent.",
        "Pour un plancher ancien, un sommier avec plusieurs appuis répartit mieux le poids qu'un vieux cadre en fer sur quatre pieds.",
      ],
    },
    anecdote: {
      titre: "Un musée pour les fèves",
      texte:
        "Blain a un musée de la fève et des crèches, installé dans l'ancien présidial des ducs de Rohan. La ville touche aussi la forêt du Gâvre, la plus grande de Loire-Atlantique.",
    },
    conseil: {
      titre: "Couette d'hiver, couette d'été",
      texte:
        "Dans une maison ancienne, la température change beaucoup d'une saison à l'autre. Deux couettes légères que l'on superpose l'hiver font mieux qu'une seule très épaisse.",
      lien: "Voir oreillers et couettes",
      url: "/oreillers-couettes",
    },
    autour: "On livre le bourg, Saint-Émilien, Saint-Omer et les hameaux, puis Bouvron, Fay-de-Bretagne, Le Gâvre et La Chevallerais.",
    faq: [
      {
        q: "Mon parquet ancien risque-t-il d'être rayé ?",
        a: "On porte, on ne traîne pas. Vous pouvez ajouter des patins en feutre sous les pieds, ils coûtent trois fois rien.",
      },
      {
        q: "Livrez-vous à Saint-Émilien-de-Blain et à Saint-Omer-de-Blain ?",
        a: "Oui, ces villages font partie de Blain, 44130, et sont livrés comme le bourg.",
      },
      {
        q: "Le lit de ma grand-mère fait 120 de large, que faire ?",
        a: "Nos matelas existent en 90, 140 et 160. Souvent, on passe à un sommier et un matelas en 140 et on garde seulement la belle tête de lit.",
      },
      {
        q: "Peut-on fixer une ancienne tête de lit au nouveau sommier ?",
        a: "Cela dépend de ses attaches. Le plus simple est de la fixer au mur, juste derrière le lit.",
      },
      {
        q: "Un matelas neuf suffit-il si le lit fait un bruit de bois ?",
        a: "Non, le bruit vient du cadre ou du sommier. Resserrez les vis, et si rien ne change, on regarde pour un sommier neuf.",
      },
      {
        q: "Une chambre mansardée limite-t-elle la hauteur du lit ?",
        a: "Oui, pensez à votre tête quand vous vous asseyez. Mesurez la hauteur sous la pente à l'endroit de l'oreiller.",
      },
    ],
  },
  {
    slug: "nort-sur-erdre",
    nom: "Nort-sur-Erdre",
    cp: "44390",
    dep: "44",
    zone: "nord",
    accroche: "Le long du canal, on livre et on monte votre lit à Nort-sur-Erdre, sans frais.",
    logement: {
      titre: "Vieilles maisons du port et lotissements neufs",
      texte: [
        "Nort-sur-Erdre a deux visages : un logement sur cinq date d'avant 1945, et près d'un sur deux d'après 1991. Au total, 81 % de maisons.",
        "Près du bassin, on trouve des escaliers étroits ; plus loin, des chambres neuves de plain-pied. Dites-nous simplement dans laquelle vous habitez.",
      ],
    },
    anecdote: {
      titre: "Pour ne pas la confondre avec Niort",
      texte:
        "La ville s'appelait simplement Nort. En 1899, on lui a ajouté « sur-Erdre » par décret, parce que le courrier se trompait avec Niort. Les poupées et peluches Moulin Roty y ont leur maison.",
    },
    conseil: {
      titre: "Le premier vrai lit",
      texte: "Un enfant qui choisit ses draps accepte mieux de quitter son petit lit. Pour le matelas, choisissez ferme, avec un sommier bas au début.",
      lien: "Voir le matelas 90 × 190",
      url: "/matelas-90x190",
    },
    autour: "On livre le bourg, le port et les hameaux du canal, ainsi que Casson, Petit-Mars, Les Touches, Saffré et Héric.",
    faq: [
      {
        q: "Un lit trop haut est-il dangereux pour un petit ?",
        a: "Mieux vaut commencer bas, avec un tapis à côté. Dites-nous l'âge de l'enfant, on vous conseille pour les pieds du sommier.",
      },
      {
        q: "Vous livrez les hameaux près des écluses ?",
        a: "Oui. Sur le chemin de halage on ne roule pas, alors dites-nous par quelle route on accède à la maison.",
      },
      {
        q: "Quel code postal indiquer pour Nort-sur-Erdre ?",
        a: "Le 44390. La vérification sur le site vous confirme tout de suite que la livraison est gratuite.",
      },
      {
        q: "Peut-on choisir ses pieds de lit ?",
        a: "Demandez-nous au téléphone la hauteur que vous voulez, on vous dit ce qui est possible sur le sommier.",
      },
      {
        q: "Je n'ai pas internet chez moi, comment commander ?",
        a: "Par téléphone, au 06 37 25 11 92. On note votre commande avec vous, calmement.",
      },
      {
        q: "Comment empêcher un enfant de tomber du lit ?",
        a: "Poussez le lit contre un mur et mettez un tapis épais de l'autre côté. Une petite barrière amovible aide les premières semaines.",
      },
      {
        q: "Le train ne m'arrange pas et je n'ai pas de voiture : est-ce un problème ?",
        a: "Pas du tout. Vous n'avez nulle part où aller, tout se fait par téléphone ou sur le site, et c'est nous qui venons.",
      },
    ],
  },
  {
    slug: "chateaubriant",
    nom: "Châteaubriant",
    cp: "44110",
    dep: "44",
    zone: "nord",
    accroche: "Au nord du département, on livre Châteaubriant comme Nantes : gratuitement, jusqu'à la chambre.",
    logement: {
      titre: "Un centre historique et des quartiers de maisons",
      texte: [
        "Deux logements sur trois sont des maisons à Châteaubriant. Un sur cinq a été construit avant 1945, et la vieille ville garde des demeures du quinzième siècle, avec tout ce que cela suppose de marches usées.",
        "Seul un logement sur cinq date d'après 1991 : peu d'ascenseurs, donc. Ça ne change rien pour vous, c'est nous qui montons.",
      ],
    },
    anecdote: {
      titre: "Oui, comme le steak",
      texte:
        "Le châteaubriant, cette belle pièce de bœuf, viendrait d'une recette née dans la ville. Et la foire de Béré, créée en 1050, est l'une des plus vieilles de France.",
    },
    conseil: {
      titre: "Bien dormir quand on se lève tôt",
      texte:
        "Quand le réveil sonne à cinq heures, on dort peu mais on peut dormir mieux : chambre sombre, pas d'écran au lit, et un matelas qui ne vous réveille pas pour changer de côté.",
      lien: "Voir les matelas",
      url: "/matelas",
    },
    autour: "On livre le centre, Béré et les quartiers autour de la gare, puis Soudan, Erbray, Louisfert, Rougé et Saint-Aubin-des-Châteaux.",
    faq: [
      {
        q: "Châteaubriant n'est-il pas trop loin pour vous ?",
        a: "Non, la ville est à moins de 60 km de Nantes à vol d'oiseau. On livre gratuitement jusqu'à 100 km.",
      },
      {
        q: "Pendant la foire de Béré, vous livrez ?",
        a: "On choisit un autre moment, les rues sont prises. Dites-nous vos jours et on trouve une date avant ou après.",
      },
      {
        q: "Ma cage d'escalier est classée, avec une rampe en bois ancienne, est-ce risqué ?",
        a: "Prévenez-nous, et on regarde ensemble si le lit passe sans toucher la rampe. Dans le doute, on ne force jamais.",
      },
      {
        q: "Il n'y a pas grand choix de literie près de chez moi, vous conseillez par téléphone ?",
        a: "Oui, c'est même notre façon de travailler. Dites-nous comment vous dormez, on vous propose un ou deux modèles, pas vingt.",
      },
      {
        q: "Livrez-vous les communes d'Ille-et-Vilaine juste au nord ?",
        a: "Oui, tant qu'elles sont à moins de 100 km de Nantes. Tapez votre code postal sur la page « Zone de livraison » pour vérifier.",
      },
      {
        q: "Quand on se lève avant six heures, comment ne pas réveiller l'autre ?",
        a: "Prenez un lit plus large et un matelas qui absorbe les mouvements, comme la mousse ou le latex.",
      },
    ],
  },
  {
    slug: "redon",
    nom: "Redon",
    cp: "35600",
    dep: "35",
    zone: "nord",
    accroche: "Même en Bretagne administrative, Redon est livrée gratuitement : lit monté, ancien lit emporté.",
    logement: {
      titre: "Des maisons d'armateurs aux appartements du centre",
      texte: [
        "À Redon, un peu plus de la moitié des logements sont des maisons, et près d'un foyer sur deux est locataire. Sur les quais, d'anciennes demeures de négociants ont été découpées en appartements, avec de grands escaliers communs.",
        "C'est souvent plus facile qu'il n'y paraît. Demandez juste à vos voisins de dégager vélos et poussettes ce jour-là.",
      ],
    },
    anecdote: {
      titre: "Trois départements et une foire aux châtaignes",
      texte:
        "Redon est en Ille-et-Vilaine, mais ses voisines sont dans le Morbihan et en Loire-Atlantique. Chaque dernier week-end d'octobre, la foire Teillouse y fête la châtaigne.",
    },
    conseil: {
      titre: "Près de l'eau, surveillez la fraîcheur",
      texte:
        "Entre la Vilaine et le canal, l'air est humide une partie de l'année. Un sommier à bonne hauteur et une chambre aérée gardent le matelas sain plus longtemps.",
      lien: "Voir les sommiers",
      url: "/sommiers",
    },
    autour: "On livre Redon, Saint-Nicolas-de-Redon, Saint-Jean-la-Poterie, Rieux, Bains-sur-Oust et Sainte-Marie.",
    faq: [
      {
        q: "Redon est en Bretagne : la livraison est-elle vraiment gratuite ?",
        a: "Oui. La ville est à environ 63 km de Nantes à vol d'oiseau. Au-dessous de 100 km, tout est compris, quel que soit le département.",
      },
      {
        q: "Vous venez aussi à Saint-Nicolas-de-Redon et à Rieux ?",
        a: "Oui, la limite de département ne change rien pour nous.",
      },
      {
        q: "Les parties communes de mon immeuble sont étroites, qui prévient les voisins ?",
        a: "Un petit mot de votre part dans l'entrée suffit. De notre côté, on ne laisse ni carton ni plastique dans l'escalier.",
      },
      {
        q: "Quel lit prendre pour un premier appartement ?",
        a: "Un 140 × 190 en mousse ferme, avec un sommier. C'est la taille la plus facile à remettre dans le logement suivant.",
      },
      {
        q: "Peut-on être livré le week-end de la foire Teillouse ?",
        a: "Non, le centre est trop occupé. On prend une autre date avec vous.",
      },
      {
        q: "Peut-on être livré au troisième étage d'une vieille demeure des quais ?",
        a: "Oui. Comptez les marches et regardez si l'escalier tourne, puis dites-le nous au téléphone.",
      },
    ],
  },
  {
    slug: "vallet",
    nom: "Vallet",
    cp: "44330",
    dep: "44",
    zone: "vignoble",
    accroche: "À Vallet et dans ses villages de vignerons, votre lit neuf arrive jusqu'à la chambre.",
    logement: {
      titre: "Une ville entourée de villages",
      texte: [
        "Vallet compte une dizaine de villages, de Bonne-Fontaine aux Corbeillères. 87 % des logements sont des maisons, souvent avec une cour où l'on peut se garer.",
        "Pendant les vendanges, les chemins sont pris par les tracteurs. Dites-nous si c'est le moment de l'année à éviter chez vous.",
      ],
    },
    anecdote: {
      titre: "La capitale du muscadet",
      texte: "Vallet porte le titre de capitale du muscadet. Son salon des vins remet même un trophée qui ne s'invente pas : la Pipette d'Or.",
    },
    conseil: {
      titre: "Dos fatigué par le travail de la vigne",
      texte: "Couchez-vous sur le côté, un oreiller entre les genoux, et regardez si votre dos reste droit. S'il se creuse, le matelas est trop mou pour vous.",
      lien: "Lire notre page mal de dos",
      url: "/matelas-mal-de-dos",
    },
    autour:
      "On livre le bourg, les Chaboissières, la Chalousière, la Gobinière et les autres villages, puis Le Pallet, Mouzillon, La Regrippière et Le Landreau.",
    faq: [
      {
        q: "Pouvez-vous venir pendant les vendanges ?",
        a: "Oui, mais on choisit un jour où la cour est libre. Vous nous dites, on s'adapte.",
      },
      {
        q: "Quelle position pour soulager le dos la nuit ?",
        a: "Sur le côté, genoux légèrement pliés, avec un oreiller entre les jambes. Si le mal persiste, voyez votre médecin.",
      },
      {
        q: "Mon village n'apparaît pas sur le GPS, comment nous trouver ?",
        a: "Envoyez-nous votre position par message ou décrivez-nous la route depuis l'église de Vallet.",
      },
      {
        q: "Livrez-vous à Vallet un lit complet en une seule fois ?",
        a: "Oui, matelas, sommier et oreiller ensemble. On monte tout et on ramasse les cartons.",
      },
      {
        q: "Le matelas latex est-il ferme ou mou ?",
        a: "Entre les deux : il soutient le dos sur toute sa longueur et reste souple aux épaules et aux hanches.",
      },
      {
        q: "Le bruit du sommier peut-il venir des pieds ?",
        a: "Oui, c'est même fréquent. Resserrez-les à la main une fois par an, le lit redevient silencieux.",
      },
      {
        q: "Faut-il un matelas différent quand on est grand et costaud ?",
        a: "Il faut surtout qu'il porte bien au milieu. Donnez-nous votre taille et votre poids au téléphone, ça reste entre nous.",
      },
    ],
  },
  {
    slug: "le-loroux-bottereau",
    nom: "Le Loroux-Bottereau",
    cp: "44430",
    dep: "44",
    zone: "vignoble",
    accroche: "Au Loroux-Bottereau, votre literie est livrée, montée et l'ancienne enlevée, tout compris.",
    logement: {
      titre: "Des maisons, anciennes ou toutes neuves",
      texte: [
        "Le Loroux-Bottereau mélange les âges : 58 % des logements datent d'après 1991, et un sur sept d'avant 1945. Au total, huit sur dix sont des maisons.",
        "Autour de la place, on trouve des façades serrées. Dans les lotissements, une allée et un garage. Le matelas passe des deux côtés, on adapte juste le chemin.",
      ],
    },
    anecdote: {
      titre: "Onze tonnes de cloches",
      texte:
        "Le clocher de l'église Saint-Jean-Baptiste monte à 75 mètres et abrite huit cloches, onze tonnes en tout. Le nom de la ville est plus discret : « Loroux » vient d'oratorium, un petit lieu de prière.",
    },
    conseil: {
      titre: "Réveillé trop tôt ?",
      texte:
        "Avant de changer de lit, changez de lumière : des rideaux qui ferment bien font gagner du sommeil dès la première nuit. Si le dos tire encore, là, c'est le matelas.",
      lien: "Lire comment choisir son matelas",
      url: "/comment-choisir-son-matelas",
    },
    autour: "On livre le bourg et les villages, puis Divatte-sur-Loire, Le Landreau, La Chapelle-Heulin, La Remaudière et Saint-Julien-de-Concelles.",
    faq: [
      {
        q: "Comment savoir si c'est le matelas ou l'oreiller qui me fait mal ?",
        a: "Douleur dans la nuque : regardez l'oreiller. Douleur en bas du dos qui passe dans la matinée : regardez le matelas.",
      },
      {
        q: "Le Loroux-Bottereau est-il livré aussi facilement que Nantes ?",
        a: "Oui. La commune est à une vingtaine de kilomètres, en 44430, avec les mêmes services offerts.",
      },
      {
        q: "Peut-on faire livrer dans une maison pas encore habitée ?",
        a: "Oui, si quelqu'un vient ouvrir et que la chambre est finie : sol posé, peinture sèche.",
      },
      {
        q: "Faut-il attendre avant de poser le drap sur un matelas neuf ?",
        a: "Laissez-le respirer une heure ou deux, puis faites le lit normalement.",
      },
      {
        q: "Je veux une réponse d'une vraie personne, qui appeler ?",
        a: "Le 06 37 25 11 92, du lundi au samedi. C'est nous qui décrochons, pas un standard.",
      },
      {
        q: "Combien d'heures faut-il pour s'habituer à un matelas en latex ?",
        a: "Plutôt des nuits que des heures. La plupart des gens trouvent leurs marques en deux semaines environ.",
      },
    ],
  },
  {
    slug: "machecoul",
    nom: "Machecoul-Saint-Même",
    cp: "44270",
    dep: "44",
    zone: "vendee",
    accroche: "Aux portes du marais breton, on livre à Machecoul un lit complet, monté dans la chambre.",
    logement: {
      titre: "Des maisons de bourg et des fermes du marais",
      texte: [
        "À Machecoul-Saint-Même, 86 % des logements sont des maisons, dont une bonne part bâtie avant 1945. Dans le bourg, les entrées donnent sur la rue ; côté marais, les cours sont larges mais les chemins parfois mous.",
        "Après de fortes pluies, on préfère vous rappeler pour savoir si l'on peut rouler jusqu'à la maison.",
      ],
    },
    anecdote: {
      titre: "Le château de Barbe-Bleue et le vélo de Hinault",
      texte:
        "Le vieux château est surnommé « château de Barbe-Bleue », car Gilles de Rais y a vécu. Machecoul a aussi fabriqué les cycles Gitane, ceux de Jacques Anquetil et de Bernard Hinault.",
    },
    conseil: {
      titre: "Chambre humide en bord de marais",
      texte:
        "Un sommier surélevé, un matelas aéré chaque matin et une fenêtre ouverte dix minutes, même en hiver. Le latex, naturellement aéré, s'y plaît bien.",
      lien: "Voir le matelas latex",
      url: "/matelas-latex",
    },
    autour: "On livre Machecoul, Saint-Même-le-Tenu et les fermes du marais, puis Paulx, La Marne, Bois-de-Céné et Villeneuve-en-Retz.",
    faq: [
      {
        q: "Saint-Même-le-Tenu est-il compris dans la livraison ?",
        a: "Oui, c'est la même commune depuis 2016. On y livre exactement comme au bourg de Machecoul.",
      },
      {
        q: "Le chemin de ma ferme est boueux, pouvez-vous venir quand même ?",
        a: "On s'arrête sur le dur le plus proche et on évalue sur place. S'il a trop plu, on décale sans frais.",
      },
      {
        q: "Que faire contre la condensation dans une chambre ?",
        a: "Aérez dix minutes matin et soir, ne séchez pas le linge dans la pièce et laissez un vide derrière le lit.",
      },
      {
        q: "Livrez-vous un matelas à une personne âgée seule à Machecoul ?",
        a: "Oui, et on prend le temps. On monte tout, on fait le tour avec elle, et on laisse la chambre propre.",
      },
      {
        q: "Avez-vous des matelas plus fermes que d'autres ?",
        a: "Oui : la mousse de 21 cm est la plus ferme, le latex est plus souple aux épaules. On vous aide à trancher au téléphone.",
      },
      {
        q: "Faut-il ouvrir la fenêtre même quand il y a du brouillard ?",
        a: "Oui, quelques minutes suffisent. L'air du dehors, même gris, est souvent moins humide que celui d'une chambre où l'on a dormi.",
      },
    ],
  },
  {
    slug: "montaigu-vendee",
    nom: "Montaigu-Vendée",
    cp: "85600",
    dep: "85",
    zone: "vendee",
    accroche: "De Boufféré à Saint-Hilaire-de-Loulay, on livre votre literie dans tout Montaigu-Vendée.",
    logement: {
      titre: "Cinq bourgs, une seule commune",
      texte: [
        "Depuis 2019, Montaigu-Vendée réunit Montaigu, Boufféré, La Guyonnière, Saint-Georges et Saint-Hilaire-de-Loulay. 84 % des logements sont des maisons, et presque la moitié a été bâtie depuis 1991.",
        "Dans la vieille ville, entre les restes de remparts, on se gare un peu plus loin. Dans les quatre autres bourgs, on arrive en général devant la porte.",
      ],
    },
    anecdote: {
      titre: "Ils ont joué ici avant d'être célèbres",
      texte:
        "Chaque week-end de Pâques depuis 1972, Montaigu accueille un grand tournoi mondial de jeunes footballeurs. Didier Deschamps, Marcel Desailly et Cristiano Ronaldo y sont passés.",
    },
    conseil: {
      titre: "Un ado qui a pris 15 cm",
      texte:
        "S'il dort en diagonale, son lit est trop court ou trop étroit. En 140 × 190, il gagne surtout en largeur. S'il dépasse 1 m 80, regardez plutôt le 160 × 200.",
      lien: "Voir le matelas 160 × 200",
      url: "/matelas-160x200",
    },
    autour: "On livre les cinq bourgs, puis L'Herbergement, Treize-Septiers, La Bruffière, La Boissière-de-Montaigu et Vieillevigne.",
    faq: [
      {
        q: "Mon fils fait 1 m 88, quelle longueur de matelas ?",
        a: "Comptez sa taille plus 15 à 20 cm. À 1 m 88, un matelas de 200 cm est le minimum confortable.",
      },
      {
        q: "Livrez-vous à La Guyonnière et à Boufféré ?",
        a: "Oui, partout dans la commune, au 85600, avec le même prix et la même installation.",
      },
      {
        q: "On reçoit des joueurs pour le tournoi de Pâques, avez-vous des lits simples ?",
        a: "Oui, le matelas mousse en 90 × 190 est à 149 €. Appelez-nous plusieurs semaines avant pour qu'on puisse fixer une date.",
      },
      {
        q: "Montaigu est en Vendée, livrez-vous depuis Nantes sans frais ?",
        a: "Oui, il n'y a que 34 km environ à vol d'oiseau. La limite du département n'entre pas en compte.",
      },
      {
        q: "Le matelas est-il garanti si c'est un ado qui dort dessus ?",
        a: "Oui, la garantie couvre les défauts de fabrication, quel que soit le dormeur. Elle ne couvre pas les taches ni les sauts dessus.",
      },
      {
        q: "Peut-on livrer un lit dans la vieille ville de Montaigu ?",
        a: "Oui. Si la rue est trop étroite pour le camion, on s'arrête avant et on finit à pied.",
      },
    ],
  },
  {
    slug: "les-herbiers",
    nom: "Les Herbiers",
    cp: "85500",
    dep: "85",
    zone: "vendee",
    accroche: "Aux Herbiers, dans le bocage vendéen, on livre et on installe votre lit sans frais.",
    logement: {
      titre: "Une ville qui travaille et des maisons bien tenues",
      texte: [
        "Plus de 11 000 emplois pour environ 16 500 habitants : aux Herbiers, on se lève tôt. Huit logements sur dix sont des maisons, et deux foyers sur trois sont propriétaires.",
        "Pas besoin de poser une journée. On vous appelle avant d'arriver, et l'installation dure en général moins d'une demi-heure.",
      ],
    },
    anecdote: {
      titre: "Le petit club qui a fait trembler Paris",
      texte:
        "En 2018, le club des Herbiers, alors en troisième division, a joué la finale de la Coupe de France contre le Paris Saint-Germain. Le nom de la ville, lui, vient d'un certain Herbert, pas des herbes.",
    },
    conseil: {
      titre: "Travail physique : reposer les épaules",
      texte:
        "Si vous portez toute la journée, vos épaules ont besoin de s'enfoncer un peu la nuit. Le latex ou un surmatelas à mémoire de forme leur laisse cette place, sans lâcher le bas du dos.",
      lien: "Voir le surmatelas",
      url: "/surmatelas",
    },
    autour: "On livre Les Herbiers, Ardelay et le Petit-Bourg, puis Beaurepaire, Mouchamps, Vendrennes, Mesnard-la-Barotière et Saint-Paul-en-Pareds.",
    faq: [
      {
        q: "Je travaille en équipe, de nuit une semaine sur deux, quand pouvez-vous venir ?",
        a: "On choisit la date avec vous, sur une semaine qui vous convient. Dites-nous vos heures de repos, on n'appellera pas à ce moment-là.",
      },
      {
        q: "Livrez-vous à Ardelay ?",
        a: "Oui, comme dans toute la commune des Herbiers, code postal 85500.",
      },
      {
        q: "Surmatelas ou matelas en latex pour des épaules sensibles ?",
        a: "Si votre matelas est encore plat, le surmatelas de 7 cm suffit. S'il est creusé, passez directement au latex.",
      },
      {
        q: "Combien de kilomètres faites-vous gratuitement vers la Vendée ?",
        a: "Jusqu'à 100 km de Nantes. Les Herbiers sont à environ 56 km à vol d'oiseau, il reste de la marge.",
      },
      {
        q: "Que se passe-t-il si une couture lâche au bout d'un an ?",
        a: "C'est un défaut couvert par la garantie. Appelez-nous avec votre certificat, on vient voir le matelas et on trouve une solution.",
      },
      {
        q: "Mes jambes sont lourdes le soir, le fauteuil peut-il aider ?",
        a: "Il permet de les surélever pour se reposer. Si le problème dure, parlez-en à votre médecin.",
      },
    ],
  },
  {
    slug: "saint-jean-de-monts",
    nom: "Saint-Jean-de-Monts",
    cp: "85160",
    dep: "85",
    zone: "vendee",
    accroche: "Villa, appartement ou maison du marais : on installe votre literie à Saint-Jean-de-Monts.",
    logement: {
      titre: "Deux logements sur trois ne servent que pour les vacances",
      texte: [
        "À Saint-Jean-de-Monts, 67 % des logements sont des résidences secondaires, le chiffre le plus élevé de toute notre zone. Des appartements près de l'esplanade, des villas sous les pins, des maisons basses côté marais.",
        "Le printemps est le bon moment pour changer les lits : la maison est aérée, et tout est prêt avant les premières vacances.",
      ],
    },
    anecdote: {
      titre: "Grands-Monts, le nom oublié",
      texte:
        "Pendant la Révolution, la commune s'est appelée Grands-Monts. La forêt de pins, 700 hectares, a été plantée sous Napoléon III, et l'estacade s'avance de 400 mètres au-dessus de l'eau.",
    },
    conseil: {
      titre: "Équiper une location saisonnière",
      texte:
        "Les voyageurs parlent d'abord du lit dans leurs avis. Choisissez un matelas ferme, protégez-le avec une alèse et prévoyez un surmatelas pour ceux qui aiment le moelleux.",
      lien: "Voir le surmatelas",
      url: "/surmatelas",
    },
    autour: "On livre le bourg, le bord de mer et le marais, puis Notre-Dame-de-Monts, Le Perrier, Saint-Hilaire-de-Riez et La Barre-de-Monts.",
    faq: [
      {
        q: "Qui doit ouvrir la maison si j'habite loin de Saint-Jean-de-Monts ?",
        a: "Un voisin, une agence ou la personne qui fait le ménage. Prévenez-la, et donnez-nous son numéro.",
      },
      {
        q: "Faut-il une alèse dans une location ?",
        a: "Oui, c'est le geste le plus rentable. Une tache part à la machine avec l'alèse, pas avec le matelas.",
      },
      {
        q: "Combien de temps garder un matelas de résidence secondaire ?",
        a: "Il s'use moins qu'à la maison, mais il vieillit quand même. Au bout de dix à douze ans, vérifiez le creux et l'odeur.",
      },
      {
        q: "Livrez-vous les bungalows et les chalets ?",
        a: "Mesurez d'abord l'emplacement du lit. S'il accepte du 90, du 140 ou du 160 standard, on peut livrer.",
      },
      {
        q: "Peut-on tout changer avant l'été, matelas et sommiers ?",
        a: "Oui. Appelez-nous dès le mois de mars ou d'avril avec la liste, et on organise une seule venue.",
      },
      {
        q: "Peut-on équiper une maison du marais avec un escalier d'échelle ?",
        a: "Le matelas passe parfois, le sommier rarement. Envoyez-nous les mesures de la trappe avant de commander.",
      },
    ],
  },
  {
    slug: "saint-gilles-croix-de-vie",
    nom: "Saint-Gilles-Croix-de-Vie",
    cp: "85800",
    dep: "85",
    zone: "vendee",
    accroche: "Des deux côtés du port, à Saint-Gilles comme à Croix-de-Vie, on livre et on monte votre lit.",
    logement: {
      titre: "Une ville en deux rives, une maison sur deux pour l'été",
      texte: [
        "À Saint-Gilles-Croix-de-Vie, 48 % des logements sont des résidences secondaires. Côté port, des maisons de pêcheurs aux petites pièces ; côté plage, des villas et des résidences.",
        "Dans une chambre de pêcheur, chaque centimètre compte. Mesurez entre les plinthes, pas entre les murs, vous serez sûr de votre coup.",
      ],
    },
    anecdote: {
      titre: "Les Gillocruciens",
      texte:
        "Jusqu'en 1967, Saint-Gilles-sur-Vie et Croix-de-Vie étaient deux communes face à face. Depuis, leurs habitants portent un nom que personne n'invente : les Gillocruciens. La petite tour Joséphine, sur le port, fut leur premier phare.",
    },
    conseil: {
      titre: "Petite chambre : le lit dans un angle",
      texte:
        "Mettre le lit contre deux murs libère le sol, mais complique le ménage et le lever de celui du fond. Pour une personne, un 90 suffit. Pour deux, gardez un passage de chaque côté.",
      lien: "Voir les matelas",
      url: "/matelas",
    },
    autour: "On livre les deux rives, puis Saint-Hilaire-de-Riez, Givrand, Le Fenouiller, L'Aiguillon-sur-Vie et Bretignolles-sur-Mer.",
    faq: [
      {
        q: "Côté Saint-Gilles ou côté Croix-de-Vie, est-ce le même tarif ?",
        a: "Oui, même commune, même code postal 85800, même service offert.",
      },
      {
        q: "Comment mesurer une petite chambre avant d'acheter un lit ?",
        a: "Longueur et largeur au niveau des plinthes, puis l'ouverture de la porte et des placards. Dessinez le lit au sol avec du ruban adhésif, vous verrez tout de suite.",
      },
      {
        q: "Le port est encombré en saison, comment livrez-vous ?",
        a: "On fixe la date avec vous en évitant les week-ends de grands départs, et on se gare là où c'est autorisé, même un peu plus loin.",
      },
      {
        q: "Peut-on recevoir le lit la veille de l'arrivée des vacanciers ?",
        a: "C'est risqué, gardez plutôt une semaine de marge. On cale la date ensemble en tenant compte de vos réservations.",
      },
      {
        q: "Livrez-vous aussi Saint-Hilaire-de-Riez ?",
        a: "Oui, et toutes les communes voisines qui sont à moins de 100 km de Nantes.",
      },
      {
        q: "Une chambre de moins de 8 m² peut-elle recevoir un lit deux places ?",
        a: "Oui, en 140 × 190, si la porte s'ouvre vers le couloir ou coulisse. Sinon, restez sur un 90.",
      },
    ],
  },
  {
    slug: "les-sables-d-olonne",
    nom: "Les Sables-d'Olonne",
    cp: "85100",
    dep: "85",
    zone: "vendee",
    accroche: "Aux Sables, à la Chaume ou à Olonne, votre literie est livrée et montée, sans frais.",
    logement: {
      titre: "Trois anciennes communes, trois sortes de logements",
      texte: [
        "Depuis 2019, Les Sables-d'Olonne réunissent Les Sables, Olonne-sur-Mer et Château-d'Olonne. Sur le Remblai, des immeubles ; à la Chaume, des petites maisons de pêcheurs ; à Olonne, des pavillons. 37 % des logements servent aux vacances.",
        "Précisez toujours le quartier. Livrer au dixième étage face à la mer ou dans une ruelle de la Chaume, ça ne se prépare pas pareil.",
      ],
    },
    anecdote: {
      titre: "Un phare au sommet d'un donjon",
      texte:
        "À la Chaume, le phare de la tour d'Arundel est posé tout en haut du donjon d'un château. C'est aussi des Sables que partent, tous les quatre ans, les marins du Vendée Globe, qui dorment par petites siestes. Nous, on vous conseille des nuits entières.",
    },
    conseil: {
      titre: "Vivre toute l'année face à la mer",
      texte:
        "Beaucoup de Sablais sont arrivés à la retraite. Profitez du changement de maison pour changer le lit : c'est plus simple quand la chambre est encore vide.",
      lien: "Composer votre lit",
      url: "/composer-mon-lit",
    },
    autour: "On livre Les Sables, la Chaume, Olonne et Château-d'Olonne, puis L'Île-d'Olonne, Sainte-Foy, Vairé et Saint-Mathurin.",
    faq: [
      {
        q: "Les Sables-d'Olonne, ce n'est pas trop loin pour la livraison gratuite ?",
        a: "Non, la ville est à moins de 80 km de Nantes à vol d'oiseau. On reste dans les 100 km offerts.",
      },
      {
        q: "J'emménage aux Sables pour ma retraite, pouvez-vous livrer avant les meubles ?",
        a: "Oui, si vous avez les clés et que quelqu'un est là. Vous dormirez dans un vrai lit dès la première nuit.",
      },
      {
        q: "Livrez-vous dans les ruelles de la Chaume ?",
        a: "Oui, à pied sur la fin s'il le faut. Dites-nous la rue la plus large près de chez vous.",
      },
      {
        q: "La résidence du Remblai exige une protection dans l'ascenseur, comment faire ?",
        a: "Demandez au gardien de la poser et donnez-nous le créneau autorisé. On en tient compte en fixant la date.",
      },
      {
        q: "Et si je suis plus au sud, vers Talmont ?",
        a: "Tapez votre code postal sur la page « Zone de livraison ». En dessous de 100 km de Nantes, c'est gratuit.",
      },
      {
        q: "Avez-vous des lits électriques pour une chambre de retraite ?",
        a: "Non, on ne vend pas de lit électrique. En revanche, nos deux fauteuils releveurs sont électriques, à un ou deux moteurs.",
      },
    ],
  },
  {
    slug: "beaupreau-en-mauges",
    nom: "Beaupréau-en-Mauges",
    cp: "49600",
    dep: "49",
    zone: "anjou",
    accroche: "Dans les dix communes de Beaupréau-en-Mauges, on livre votre lit et on le monte.",
    logement: {
      titre: "Neuf logements sur dix sont des maisons",
      texte: [
        "Beaupréau-en-Mauges réunit dix anciennes communes depuis 2015 : Andrezé, Gesté, Jallais, Villedieu-la-Blouère et les autres. 92 % des logements sont des maisons, et trois foyers sur quatre sont propriétaires.",
        "Plusieurs rues portent le même nom d'un bourg à l'autre. Ajoutez toujours l'ancienne commune à votre adresse, on ira droit chez vous.",
      ],
    },
    anecdote: {
      titre: "Les sandales de plage de votre enfance",
      texte:
        "Les Méduse, ces sandales en plastique que tout le monde a portées sur les rochers, sont l'une des marques d'une entreprise de chaussures de Beaupréau. La mer est pourtant loin.",
    },
    conseil: {
      titre: "Grande maison, plusieurs lits à changer",
      texte: "Commencez par le vôtre, celui qui sert toutes les nuits. Son matelas, s'il est encore correct, finira très bien sa vie dans la chambre d'amis.",
      lien: "Composer votre lit",
      url: "/composer-mon-lit",
    },
    autour:
      "On livre Beaupréau, Andrezé, La Chapelle-du-Genêt, Gesté, Jallais, La Jubaudière, Le Pin-en-Mauges, La Poitevinière, Saint-Philbert-en-Mauges et Villedieu-la-Blouère.",
    faq: [
      {
        q: "Vous livrez à Jallais et à Gesté comme à Beaupréau ?",
        a: "Oui, les dix anciennes communes sont livrées de la même façon, sans frais.",
      },
      {
        q: "Peut-on faire livrer deux lits dans deux chambres différentes ?",
        a: "Oui. Dites-nous lequel va où, on installe chacun à sa place le même jour.",
      },
      {
        q: "Que mettre dans l'adresse pour une commune nouvelle ?",
        a: "Votre rue, le nom de l'ancienne commune, puis 49600 Beaupréau-en-Mauges. Pour Gesté ou Villedieu, gardez le code postal que vous utilisez d'habitude.",
      },
      {
        q: "Mon matelas a cinq ans, puis-je l'utiliser dans la chambre d'amis ?",
        a: "Oui, s'il est plat et propre. Passez l'aspirateur dessus et laissez-le une journée fenêtre ouverte avant de le réinstaller.",
      },
      {
        q: "Vendez-vous des lits pour une famille nombreuse ?",
        a: "On a le matelas mousse en une et deux places, et les sommiers aux mêmes tailles. Appelez-nous avec la liste des chambres.",
      },
      {
        q: "Quel lit pour un couple avec un enfant qui vient dormir le matin ?",
        a: "Le 160 × 200. Les 20 cm de plus sont exactement la place qu'il finit par prendre.",
      },
    ],
  },
  {
    slug: "chemille-en-anjou",
    nom: "Chemillé-en-Anjou",
    cp: "49120",
    dep: "49",
    zone: "anjou",
    accroche: "Entre Cholet et Angers, on livre votre literie à Chemillé-en-Anjou, installation offerte.",
    logement: {
      titre: "De vraies maisons de campagne",
      texte: [
        "À Chemillé-en-Anjou, 91 % des logements sont des maisons, et presque un sur quatre a été construit avant 1945. C'est l'une des parts les plus élevées de notre zone.",
        "Dans ces maisons, la chambre est parfois au bout d'une enfilade de pièces. Dites-nous combien de portes il faut passer.",
      ],
    },
    anecdote: {
      titre: "La capitale des plantes qui aident à dormir",
      texte:
        "Chemillé est la capitale française des plantes médicinales, et son jardin Camifolia met la camomille à l'honneur. Drôle de coïncidence : le nom de la ville n'a, lui, aucun rapport avec la fleur.",
    },
    conseil: {
      titre: "Une tisane ne répare pas un matelas creusé",
      texte:
        "La camomille du soir est une bonne habitude. Mais si vous roulez vers le milieu du lit, c'est lui qu'il faut changer. Allongez-vous à deux : si vous vous touchez sans le vouloir, le creux est là.",
      lien: "Lire notre page mal de dos",
      url: "/matelas-mal-de-dos",
    },
    autour: "On livre Chemillé, Melay, La Jumellière, Chanzeaux, Valanjou, La Tourlandry, Saint-Georges-des-Gardes et les autres communes déléguées.",
    faq: [
      {
        q: "Comment savoir si mon matelas est creusé ?",
        a: "Retirez les draps et posez un manche à balai en travers. Si vous passez plus de deux doigts dessous, il est temps d'en changer.",
      },
      {
        q: "Livrez-vous à Valanjou, Melay ou La Jumellière ?",
        a: "Oui, les douze anciennes communes de Chemillé-en-Anjou sont livrées gratuitement.",
      },
      {
        q: "La maison est isolée et sans réseau mobile, comment vous joindre le jour même ?",
        a: "Donnez-nous un numéro fixe. On vous prévient avant de prendre la route.",
      },
      {
        q: "Vos matelas contiennent-ils des ressorts ?",
        a: "Pas les deux modèles que l'on vend aujourd'hui : l'un est en mousse, l'autre en latex.",
      },
      {
        q: "Un matelas en latex convient-il si l'on dort à deux ?",
        a: "Oui, il amortit bien les mouvements. Il existe en 140 × 190 et en 160 × 200.",
      },
      {
        q: "Quelles bonnes habitudes avant de dormir ?",
        a: "Écrans éteints une demi-heure avant, chambre aérée, et une heure de coucher qui bouge peu. La tisane, c'est en plus, pour le plaisir.",
      },
    ],
  },
];
