// Pages villes : une page par commune livrée (adresse /literie-<slug>).
// Chaque page a ses propres textes : les logements, une anecdote, un conseil, les quartiers et ses questions. Rien n'est recopié d'une ville à l'autre.
// Les chiffres viennent de l'Insee (logements 2021) et l'histoire locale de Wikipédia : voir docs/villes.md.
// « npm run controle » compte les phrases répétées entre deux villes. Mots-clés : docs/mots-cles.md.

import { prixDit } from "./catalogue";

// les prix cités dans les textes suivent le catalogue et les réglages de la boutique
const M90 = prixDit("matelas-mousse-19-cm", "90 × 190"),
  M140 = prixDit("matelas-mousse-19-cm", "140 × 190");

export type Ville = {
  slug: string;
  nom: string;
  cp: string;
  dep: "35" | "44" | "49" | "85";
  zone: "metropole" | "estuaire" | "cote" | "vignoble" | "loire" | "vendee" | "anjou" | "nord";
  accroche: string;
  /** les logements de la ville et ce que ça change pour livrer un lit */ logement: { titre: string; texte: string[] };
  /** le terrain : les quartiers, et comment on arrive chez vous */ secteur: { titre: string; texte: string[] };
  /** quel lit et quelle chambre pour les logements d'ici */ chambre: { titre: string; texte: string[] };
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
    secteur: {
      titre: "Livrer entre la Loire et la route des Sorinières",
      texte: [
        "Rezé change de visage tous les kilomètres. Le long du fleuve, Trentemoult et ses façades colorées se parcourent à pied, avec des passages où deux personnes se croisent à peine. Autour de Pont-Rousseau, on trouve des immeubles et des maisons de ville. Plus au sud, les rues s'élargissent et les pavillons reprennent le dessus.",
        "Pour nous, c'est la même tournée, mais pas le même matériel sorti du camion. Un diable sert sur un trottoir, des sangles dans un escalier. C'est pour cette raison qu'on vous demande une adresse précise et, si possible, le nom de la rue la plus proche où un fourgon peut attendre un quart d'heure.",
      ],
    },
    chambre: {
      titre: "Quel lit pour une maison toute en hauteur ?",
      texte: [
        "Dans une maison à trois niveaux, on change rarement de chambre. Autant choisir un lit que vous garderez : un sommier en deux parties se monte plus facilement qu'un grand cadre d'un seul tenant, et il se redescendra aussi bien le jour où vous déménagerez.",
        "Sous une toiture, la place manque surtout en hauteur. Asseyez-vous à l'endroit de l'oreiller et levez la tête : si vous touchez la pente, tournez le lit d'un quart. Un ensemble un peu plus bas, sommier fin et matelas de 19 cm, règle souvent le problème sans toucher aux murs.",
      ],
    },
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
      {
        q: "Mon logement donne sur les quais, faut-il craindre l'humidité pour le lit ?",
        a: "Un matelas craint surtout l'air qui ne circule pas. Laissez un espace sous le sommier, ouvrez dix minutes chaque matin et ne rangez pas de cartons dessous. Avec ces trois habitudes, être près de la Loire ne pose pas de problème.",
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
    secteur: {
      titre: "Des tours, un bourg et des zones d'activité",
      texte: [
        "Peu de communes sont aussi contrastées. À l'est, Bellevue touche Nantes et vit au rythme des halls d'immeuble. Au centre, le Bourg garde ses maisons et ses petites rues. À l'ouest, la zone commerciale attire du monde de tout le département, surtout le samedi.",
        "On tient compte de ces bouchons quand on choisit l'heure avec vous. Un passage en milieu de matinée, un mardi ou un jeudi, se fait bien plus tranquillement qu'une fin d'après-midi de soldes. Si votre résidence a un gardien, prévenez-le : il nous indiquera la bonne entrée.",
      ],
    },
    chambre: {
      titre: "Bien dormir quand on a des voisins au-dessus",
      texte: [
        "En appartement, le lit travaille aussi pour vos oreilles. Un sommier qui grince réveille la maison et parfois l'étage du dessous. Des pieds avec un feutre, un cadre bien serré et un matelas qui amortit suffisent en général à retrouver le silence.",
        "Pensez également à la lumière du couloir et au bruit de la cage d'escalier. Si la chambre partage un mur avec elle, placez la tête de lit de l'autre côté. Ce sont des gestes gratuits, à faire avant même de comparer les matelas.",
      ],
    },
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
        a: `Le 90 × 190 est la taille d'une place la plus courante. Notre matelas mousse de 19 cm existe dans cette taille, à ${M90}.`,
      },
      {
        q: "Peut-on payer quand le lit arrive ?",
        a: "On vous appelle avant la livraison et le paiement se fait par carte à ce moment-là. Rien n'est débité quand vous touchez « Commander ».",
      },
      {
        q: "Mon canapé-lit du salon me sert de lit, que prendre à la place ?",
        a: "Un vrai matelas en 140 × 190 sur un sommier. Mesurez le mur le plus long et gardez de quoi ouvrir la fenêtre.",
      },
      {
        q: "Ma résidence interdit les cartons dans les poubelles, que deviennent les emballages ?",
        a: "Ils repartent dans notre camion. On retire le plastique et les protections dans la chambre, on rassemble tout et vous n'avez aucun sac à descendre.",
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
    secteur: {
      titre: "Une commune étirée le long de ses vallons",
      texte: [
        "D'un bout à l'autre d'Orvault, on passe de la ville à la campagne. Le Petit-Chantilly prolonge les quartiers nord de Nantes, avec ses commerces et ses immeubles. Le bourg, lui, domine un vallon, et les lotissements s'étagent autour en impasses et en raquettes.",
        "Ces impasses sont agréables à vivre et un peu délicates pour un fourgon. Indiquez-nous si l'on peut faire demi-tour au bout, ou si les voitures des voisins occupent la placette en journée. On se placera alors à l'entrée de la rue, et le reste se fait à bras.",
      ],
    },
    chambre: {
      titre: "Refaire la chambre des parents quand les enfants sont partis",
      texte: [
        "Dans les maisons de cette génération, la pièce la plus grande est souvent celle où l'on a dormi trente ans sans rien changer. Le jour où une chambre se libère, on gagne enfin de quoi déplacer le lit, et même passer à une largeur supérieure.",
        "Mesurez d'abord le mur, puis retirez la place des tables de nuit et des prises. Avec 2 m 60 de mur, un lit de 160 et deux petits chevets tiennent sans se serrer. Au-dessous, restez en 140 : une chambre où l'on circule est toujours plus reposante.",
      ],
    },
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
      {
        q: "Gardez-vous mes mesures si je rappelle plus tard ?",
        a: "Quand vous appelez, on note ce que vous nous dites avec votre commande. Si vous n'avez pas encore commandé, gardez la largeur du passage sur un papier, elle resservira.",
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
    secteur: {
      titre: "Entre les deux ponts et les îles",
      texte: [
        "Saint-Sébastien occupe la rive sud, juste en face de Nantes. Les îles Forget et Pinette servent de jardin à toute la ville, tandis que les quartiers montent doucement vers la route de Clisson. On y trouve des petits collectifs près du Bourg et des rues de pavillons presque partout ailleurs.",
        "Aux heures de bureau, les ponts se chargent vite. On préfère donc convenir d'un créneau en dehors des départs et des retours de travail. Vous y gagnez aussi : le trottoir est plus libre, et l'on peut s'arrêter devant votre portail sans gêner personne.",
      ],
    },
    chambre: {
      titre: "Un lit pour deux, sans se réveiller",
      texte: [
        "Partager un lit, c'est partager les mouvements de l'autre. La première solution reste la largeur : à deux dans un 140, chacun dispose de 70 cm, à peine la largeur d'un lit de bébé. Passer à 160 donne 80 cm par personne, et beaucoup de coudes en moins.",
        "La seconde, c'est un matelas qui absorbe au lieu de renvoyer. Une mousse dense ou un latex transmet peu les secousses. Si l'un de vous se lève la nuit, vous le sentirez nettement moins que sur de vieux ressorts fatigués.",
      ],
    },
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
        a: "Oui, le petit drapeau français sur la fiche vous le dit pour chaque modèle. Ils sont garantis de 2 à 5 ans.",
      },
      {
        q: "Je travaille en semaine à Nantes, comment fixer la livraison ?",
        a: "Vous cochez vos jours habituels en commandant, puis on vous appelle pour choisir la date ensemble. On répond du lundi au samedi, de 7 h à 20 h.",
      },
      {
        q: "Peut-on changer de taille après avoir commandé ?",
        a: "Oui, tant que le lit n'est pas parti. Appelez-nous dès que vous avez un doute, c'est plus simple avant qu'après.",
      },
      {
        q: "Ma tête de lit est fixée au mur, pouvez-vous la garder ?",
        a: "Oui. On pose le nouveau sommier contre elle. Donnez-nous sa largeur et sa hauteur : une tête prévue pour 140 dépasse de peu derrière un lit de 160, mais il faut vérifier qu'elle ne tombe pas trop bas.",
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
        "Un soutien trop mou laisse le bassin s'enfoncer. Notre Confort Premium tient les reins et reste doux aux épaules. Si la douleur dure, parlez-en d'abord à votre médecin.",
      lien: "Voir le Confort Premium",
      url: "/produit/matelas-premium-special-dos",
    },
    autour:
      "On livre le bourg, Beautour, le quartier du Chêne et les villages du vignoble, ainsi que Saint-Fiacre-sur-Maine, La Haie-Fouassière et Les Sorinières.",
    secteur: {
      titre: "La Sèvre, les coteaux et les villages",
      texte: [
        "Vertou descend vers la Sèvre nantaise et sa chaussée aux Moines. Le centre se serre autour de l'église, Beautour regarde vers Nantes, et l'est de la commune se perd dans les vignes. Entre deux villages, la route est parfois si étroite que l'on attend l'autre véhicule avant de s'engager.",
        "Une fois arrivés, tout devient simple : beaucoup de cours permettent de se garer au plus près. Si un porche ferme l'entrée, dites-nous sa hauteur. Le fourgon restera dehors s'il le faut, mais le matelas, lui, passera dessous.",
      ],
    },
    chambre: {
      titre: "Murs épais, chambres fraîches : quoi mettre sur le lit",
      texte: [
        "Dans une bâtisse ancienne, la pierre garde la fraîcheur en juillet et le froid en janvier. Inutile de chercher un matelas « chaud » : c'est la couette et le surmatelas qui règlent la température. Un matelas doit d'abord soutenir.",
        "Dans un pavillon bien isolé, c'est l'inverse, on a vite trop chaud. Évitez alors d'empiler les épaisseurs et choisissez des draps en coton. Si vous transpirez malgré tout, parlez-nous en : une matière plus aérée peut faire la différence.",
      ],
    },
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
      {
        q: "Peut-on installer le lit dans une dépendance au fond du jardin ?",
        a: "Oui, du moment qu'un chemin praticable y mène. On vous demande seulement d'ouvrir la porte à l'avance et de vérifier qu'une lampe fonctionne.",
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
    secteur: {
      titre: "De la Fleuriaye aux bords de l'Erdre",
      texte: [
        "Carquefou se partage entre un centre de bourg, des quartiers neufs et une rive de l'Erdre beaucoup plus sauvage. Les entreprises sont nombreuses à l'ouest, ce qui veut dire de grands axes et des ronds-points, mais aussi des files de voitures matin et soir.",
        "Dans les résidences récentes, l'accès se fait souvent par un parking fermé ou une borne. Pensez à nous donner le code, ou à garder votre téléphone près de vous. Pour le reste, les paliers larges et les ascenseurs profonds rendent la manœuvre plutôt confortable.",
      ],
    },
    chambre: {
      titre: "Un logement bien isolé change votre façon de dormir",
      texte: [
        "Dans une maison récente, la chambre reste à la même température presque toute l'année. C'est confortable, à condition de ne pas dépasser 18 ou 19 °C. Au-delà, on dort plus légèrement, et l'on accuse le matelas à tort.",
        "Baissez le chauffage de la chambre une semaine avant de juger votre literie. Si les réveils continuent, notez l'endroit où vous avez mal : les épaules parlent d'un lit trop dur, le bas du dos d'un lit trop mou. Avec cette seule indication, on sait déjà vers quoi vous diriger.",
      ],
    },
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
        a: "Notre matelas premier prix s'essaie 15 jours chez vous. S'il ne vous convient pas, on vous rembourse et le retour est à vos frais.",
      },
      {
        q: "Est-ce qu'il faut démonter l'ancien lit avant votre arrivée ?",
        a: "Retirez seulement les draps et ce qui est rangé dessous. On s'occupe du matelas et du sommier.",
      },
      {
        q: "Quelle place faut-il autour d'un lit en 160 × 200 ?",
        a: "Comptez une chambre d'au moins 2 m 80 de large, pour garder 60 cm de chaque côté.",
      },
      {
        q: "Je n'ai que des draps en 140, faut-il tout racheter en passant au 160 ?",
        a: "Le drap-housse, oui. Une couette de 220 × 240 convient encore pour un lit de 160, un peu juste sur les côtés. Changez donc le drap d'abord, la couette quand elle sera usée.",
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
    secteur: {
      titre: "Des châteaux, des parcs et des rues paisibles",
      texte: [
        "L'Erdre borde toute la commune, et ses châteaux ont laissé de grands parcs entre les quartiers. Résultat : on roule sous les arbres, sur des voies parfois étroites, avant d'arriver dans des lotissements très calmes où chacun a son allée.",
        "L'automne, attention aux feuilles mouillées sur les marches. Un paillasson bien placé reste le meilleur allié d'un parquet clair. Si votre portail s'ouvre vers la rue, prévoyez juste de le laisser grand ouvert.",
      ],
    },
    chambre: {
      titre: "Quand le lit a suivi tous vos déménagements",
      texte: [
        "On garde un matelas par habitude, parce qu'il était bon le jour où on l'a acheté. Or il s'use sans prévenir : la nuit paraît plus courte, on se lève raide, et la gêne disparaît après le café. Ce sont des signes plus fiables que l'étiquette.",
        "Faites un essai simple : dormez deux nuits dans un autre lit, chez des proches ou en vacances. Si vous vous levez mieux, la réponse est donnée. Il reste à choisir la fermeté, et cela se fait très bien au téléphone.",
      ],
    },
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
      {
        q: "On hésite entre changer le matelas seul ou l'ensemble, comment savoir ?",
        a: "Retirez le matelas et appuyez au centre du sommier avec les deux mains. S'il plie, s'il craque ou si une latte bouge, changez les deux. S'il reste plat et silencieux, gardez-le.",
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
    secteur: {
      titre: "Au sud du fleuve, entre bourg et Couëts",
      texte: [
        "Bouguenais s'étend du bord de Loire jusqu'aux pistes de l'aéroport. Les Couëts forment presque une petite ville, avec leurs commerces et leurs immeubles bas. Le Bourg a gardé son église et ses maisons mitoyennes. Entre les deux, des lotissements et des champs.",
        "Quand on vient de Nantes, on passe par le pont de Cheviré ou par Rezé, selon la circulation. Vous n'avez pas à y penser : dites-nous seulement si vous préférez le début ou la fin de matinée, et on cale notre route dessus.",
      ],
    },
    chambre: {
      titre: "Dormir près des avions",
      texte: [
        "Les fenêtres font l'essentiel du travail contre le bruit. Mais une chambre remplie de tissus, avec un tapis, des rideaux lourds et une tête de lit rembourrée, paraît tout de suite plus feutrée qu'une pièce nue. Le lit participe : plus il est stable, moins il vibre.",
        "Si votre sommeil est coupé, tentez aussi de gagner sur l'endormissement. Une lumière basse une heure avant, un livre, et un matelas qui n'oblige pas à chercher sa place. On s'endort plus vite quand le corps se pose du premier coup.",
      ],
    },
    faq: [
      {
        q: "Vous livrez aux Couëts et au Bourg au même prix ?",
        a: "Oui, partout en 44340 : le prix affiché sur le site est celui que vous payez, livraison et installation comprises.",
      },
      {
        q: "Je travaille en horaires décalés à l'aéroport, peut-on s'arranger ?",
        a: "Oui. On répond au téléphone du lundi au samedi, de 7 h à 20 h, et la date se choisit avec vous.",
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
        q: "Un matelas de 19 cm d'épaisseur va-t-il sur mon cadre de lit ?",
        a: "Oui dans la plupart des cas. Vérifiez que la tête de lit reste assez haute une fois le matelas posé.",
      },
      {
        q: "L'ancien matelas doit-il être vidé ou plié ?",
        a: "Non, laissez-le tel quel sur le lit. On s'en charge en arrivant.",
      },
      {
        q: "J'ai deux étages et un palier minuscule, est-ce un souci ?",
        a: "Pas forcément. Un matelas en mousse se plie un peu dans un virage serré, bien plus qu'un matelas à ressorts. Pour le sommier, envoyez-nous les dimensions du palier et la hauteur sous plafond.",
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
      texte: `Le matelas prêté par un cousin, la planche glissée sous le creux : on s'habitue à tout, sauf à mal dormir. Un matelas mousse neuf commence à ${M90} en une place.`,
      lien: "Voir le matelas mousse",
      url: "/produit/matelas-mousse-19-cm",
    },
    autour: "On livre toute la commune, du bourg aux lotissements de l'ouest, puis Thouaré-sur-Loire, Carquefou et l'autre rive à Basse-Goulaine.",
    secteur: {
      titre: "Des rues neuves autour d'un vieux bourg",
      texte: [
        "Le bourg de Sainte-Luce tient dans quelques rues, puis la commune s'ouvre en quartiers récents, reliés par des pistes cyclables. À l'est, on arrive vite sur la Loire et les anciennes terres maraîchères. Pour livrer, c'est l'un des secteurs les plus commodes de l'agglomération.",
        "La seule difficulté vient des sens uniques et des chicanes installées pour ralentir les voitures. Un camion les prend doucement. Prévenez-nous si des travaux bloquent votre rue ce mois-ci : on évitera de tourner en rond avec votre lit à bord.",
      ],
    },
    chambre: {
      titre: "Une chambre au rez-de-chaussée, vraie bonne idée",
      texte: [
        "Dormir en bas évite les escaliers, facilite les nuits avec un bébé et rassure après une opération. En revanche, on entend mieux la rue et la cuisine. Fermez les volets, soignez le bas de porte et installez le lit loin du mur du salon.",
        "Côté hauteur, visez un lit où l'on s'assoit sans se laisser tomber. Mesurez l'arrière de votre genou : c'est la bonne hauteur, matelas compris. Pour quelqu'un qui a du mal à se relever, quelques centimètres de sommier en plus changent la journée.",
      ],
    },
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
        a: "Vous avez 14 jours après la livraison pour changer d'avis. Il suffit de nous l'écrire. Le retour est à vos frais.",
      },
      {
        q: "Faut-il aérer un matelas neuf ?",
        a: "Oui, une heure ou deux fenêtre ouverte. L'odeur de neuf disparaît vite.",
      },
      {
        q: "Mes parents viennent vivre avec nous, par quoi commencer ?",
        a: "Par le lit et le passage jusqu'à la salle de bains. Gardez 90 cm libres du côté où ils se lèvent, enlevez les tapis qui glissent, et placez une lampe à portée de main.",
      },
      {
        q: "Quel lit choisir pour une chambre de bébé qui grandit ?",
        a: "Gardez le lit à barreaux tant qu'il ne les escalade pas. Ensuite, un 90 × 190 bas, posé contre le mur, avec une petite barrière les premiers mois.",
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
    secteur: {
      titre: "Du quai au bocage",
      texte: [
        "Couëron vit avec la Loire. Le quai, l'ancienne tour à plomb et les maisons basses rappellent son passé de port et d'usines. La Chabossière, plus proche de Saint-Herblain, rassemble commerces et habitat récent. Puis viennent les prairies, les marais et quelques villages isolés.",
        "Dans ces villages, le numéro de la maison ne se voit pas toujours. Une boîte aux lettres de couleur, un puits, une haie : décrivez-nous votre repère. Et si un bac de culture ou une remorque encombre l'entrée, poussez-les la veille, on gagnera tous du temps.",
      ],
    },
    chambre: {
      titre: "Des plafonds bas, un lit bien proportionné",
      texte: [
        "Une chambre sous 2 m 20 de plafond paraît plus grande avec un couchage discret. Visez 45 à 50 cm au total, et gardez une tête de lit basse ou pas de tête du tout. L'œil voit le mur, donc de l'espace.",
        "Avec un parquet ancien, glissez une plaquette de liège sous les pieds : le lit ne marque pas le bois et ne se déplace plus. Si le plancher penche, calez côté pieds, jamais sous le matelas, qui s'userait de travers.",
      ],
    },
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
        q: "Quel matelas prendre avec un petit budget ?",
        a: `Le matelas mousse de 19 cm : ${M90} en 90 × 190, et ${M140} en 140 × 190 pour un lit deux places.`,
      },
      {
        q: "Pouvez-vous descendre l'ancien lit d'un escalier très raide ?",
        a: "Oui, en prenant notre temps. Enlevez les cadres au mur et les petits objets sur les marches avant notre arrivée.",
      },
      {
        q: "Vendez-vous des lits pour une petite chambre de maison ancienne ?",
        a: "Oui. Nos sommiers font 90, 140 ou 160 de large, et notre matelas spécial dos descend jusqu'à 70. Dans une pièce étroite, prenez les mesures à hauteur du sol et à hauteur du lit : les vieux murs ne sont pas toujours droits.",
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
      url: "/produit/matelas-mousse-19-cm",
    },
    autour: "On livre le centre, Ville-Port, Penhoët, Méan, l'Immaculée et Saint-Marc-sur-Mer, puis Trignac, Montoir-de-Bretagne et Saint-André-des-Eaux.",
    secteur: {
      titre: "Une ville tracée pour les camions",
      texte: [
        "Reconstruite avec de larges avenues, Saint-Nazaire se livre plus facilement que beaucoup de centres anciens. On stationne, on trouve le bon hall et l'on monte. Penhoët et Méan ont davantage de petites maisons d'ouvriers, collées les unes aux autres.",
        "Du côté de Saint-Marc et de sa plage, l'été ajoute des voitures partout. Entre juin et septembre, un créneau tôt le matin fait gagner beaucoup de temps. Le reste de l'année, on s'adapte à vos horaires, y compris s'ils changent chaque semaine.",
      ],
    },
    chambre: {
      titre: "Travailler de nuit et dormir le jour",
      texte: [
        "Le corps accepte mal de dormir quand le soleil est levé. Il faut donc l'aider : une obscurité complète, un téléphone hors de la pièce et une chambre plus fraîche que le reste du logement. Prévenez aussi les voisins de vos horaires, la plupart feront attention.",
        "Quand le sommeil est court, il doit être efficace. Un matelas qui vous oblige à bouger vous vole des minutes à chaque retournement. Et à deux, un lit large permet à l'autre de se lever sans vous sortir de votre nuit, même à midi.",
      ],
    },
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
        a: "Du lundi au samedi, de 7 h à 20 h. Dites-nous quand vous dormez, on n'appellera pas à ce moment-là.",
      },
      {
        q: "Livrez-vous un logement loué pour une mission de quelques mois ?",
        a: "Oui, comme n'importe quelle adresse. Pour une courte durée, prenez une taille standard : vous emporterez le lit, ou vous le céderez facilement au suivant.",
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
    secteur: {
      titre: "Des avenues ombragées et des villas à étages",
      texte: [
        "À La Baule, les rues portent des noms d'oiseaux ou de fleurs et se perdent sous les pins. Les villas ont des perrons, des vérandas, des escaliers de bois cirés. Près du remblai, les résidences alignent des ascenseurs conçus pour deux personnes et une valise.",
        "Un matelas y entre rarement à plat. On le dresse, on le sangle, et si la cabine est vraiment petite, on prend les marches. L'hiver, tout est plus facile : pas de foule sur la promenade, pas de stationnement payant à surveiller toutes les heures.",
      ],
    },
    chambre: {
      titre: "Meubler une résidence secondaire sans y passer ses vacances",
      texte: [
        "Une maison de famille accumule les lits dépareillés, hérités ou donnés. Faites le tour des chambres au printemps et gardez ceux où vous dormiriez vous-même. Les autres se remplacent, un ou deux par an, en commençant par la chambre des grands-parents.",
        "Prenez des tailles identiques d'une pièce à l'autre. Le linge se range sur une seule étagère, et chaque invité trouve des draps à la bonne dimension sans vous appeler depuis le palier. Ajoutez une protection sous chaque drap : elle évite bien des soucis après une saison de crème solaire.",
      ],
    },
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
      {
        q: "Peut-on remettre les clés à une agence ou à un gardien ?",
        a: "Oui, si cette personne est présente à notre arrivée. Donnez-nous son nom et son numéro au moment de fixer la date, et dites-lui dans quelle chambre va chaque lit.",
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
      texte: `Deux lits de 90 côte à côte servent aux enfants en juillet et aux amis en septembre. Le matelas mousse une place est à ${M90}.`,
      lien: "Voir le matelas 90 × 190",
      url: "/matelas-90x190",
    },
    autour:
      "On livre le port, Gourmalon, la Noëveillard, la Birochère, Le Clion et Sainte-Marie, puis La Bernerie-en-Retz, Saint-Michel-Chef-Chef et La Plaine-sur-Mer.",
    secteur: {
      titre: "Le port en bas, les quartiers en haut",
      texte: [
        "La vieille ville de Pornic s'enroule autour du château, avec des escaliers publics qui relient les quais au bourg. Gourmalon fait face, de l'autre côté du port. Vers Sainte-Marie, on retrouve des jardins, des chemins côtiers et des maisons plus espacées.",
        "Les jours de marché et les longs week-ends, le centre se remplit dès 9 h. On choisira une autre date avec vous si votre porte donne sur les quais. Pour une maison accessible seulement par des marches, précisez-en le nombre, même approximatif.",
      ],
    },
    chambre: {
      titre: "Air marin et literie",
      texte: [
        "Le sel et l'humidité ne font pas bon ménage avec le métal. Dans une maison proche de l'eau, une structure en bois recouverte de tissu vieillit mieux qu'un cadre en acier. Gardez aussi le matelas à distance d'un mur exposé aux vents d'ouest.",
        "Pour les séjours courts, la literie passe des semaines sans servir. Avant de fermer la maison, ôtez les draps, soulevez le matelas contre le mur et laissez les portes intérieures entrouvertes. À votre retour, il sentira le propre, et non le renfermé.",
      ],
    },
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
      {
        q: "Vous livrez aussi à La Plaine-sur-Mer et à Préfailles ?",
        a: "Oui, toute cette côte est dans notre zone. Pour les petites routes du bord de mer, donnez-nous le nom de la plage la plus proche, c'est souvent le repère le plus sûr.",
      },
      {
        q: "Notre maison est vide en semaine, quand livrez-vous ?",
        a: "Le samedi est possible, et nous répondons jusqu'à 20 h pour en parler tranquillement. Donnez-nous vos prochains week-ends sur place et on choisit ensemble celui qui convient.",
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
    secteur: {
      titre: "Deux rivières, des ponts et beaucoup de marches",
      texte: [
        "La Sèvre et la Moine se rejoignent au pied du château. Autour, la ville basse, les ruelles et les anciens moulins forment un décor superbe et un vrai casse-tête pour les camions. Sur les hauteurs, vers la gare, les rues redeviennent larges et les pavillons ont leur jardin.",
        "Dans le centre, une hauteur limitée ou un sens interdit peut nous obliger à faire le tour. Donnez-nous le trajet que prend votre facteur : il connaît toujours le meilleur. La semaine du festival, on vous propose une autre date, pour votre tranquillité et la nôtre.",
      ],
    },
    chambre: {
      titre: "Des murs épais et des sols qui penchent",
      texte: [
        "Une maison ancienne a rarement deux angles identiques. Avant de placer le lit, posez une bille au sol et regardez où elle roule. Vous saurez de quel côté mettre la tête, toujours vers le haut, et combien d'épaisseur glisser sous les pieds du bas.",
        "Dans une pièce aux poutres apparentes, évitez les ensembles trop hauts, ils mangent le volume. Un sommier tapissier de ton clair se fond bien avec la pierre. Quant au matelas, choisissez-le pour votre dos : lui, on ne le voit pas, mais on le sent toute la nuit.",
      ],
    },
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
      {
        q: "Notre rue est piétonne, faut-il porter le lit nous-mêmes jusqu'au camion ?",
        a: "Non, vous ne portez rien. On laisse le véhicule à l'endroit autorisé le plus proche, on amène le neuf à pied et l'ancien fait le chemin inverse avec nous.",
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
    secteur: {
      titre: "Entre le pont suspendu et la gare",
      texte: [
        "Ancenis se trouve à mi-chemin d'Angers et de Nantes. Le château, les quais et les rues commerçantes occupent la rive nord, reliée à l'Anjou par un grand pont suspendu. Saint-Géréon, réuni à la ville en 2019, apporte ses quartiers pavillonnaires.",
        "Le jeudi, le marché occupe le centre et l'on évite de s'y engager le matin. Près des quais, surveillez également les périodes de crue : certaines places de parking disparaissent sous l'eau.",
      ],
    },
    chambre: {
      titre: "Bien dormir dans un logement en location",
      texte: [
        "On hésite à investir quand on n'est pas chez soi. Pourtant, le lit vous appartient et vous suivra. Évitez seulement les solutions sur mesure, les têtes de lit vissées au mur et les formats rares. Le reste s'emporte en une demi-heure.",
        "Le jour du départ, protégez le matelas avec une housse épaisse et transportez-le debout. Ne le roulez pas et ne posez rien dessus dans le camion. Gardez aussi la notice et la facture au même endroit que le bail : en cas de souci couvert par la garantie, on vous les demandera.",
      ],
    },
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
      {
        q: "Je déménage de Nantes à Ancenis, pouvez-vous livrer directement dans le nouveau logement ?",
        a: "Oui, et c'est même le plus simple. Commandez avant le déménagement et donnez-nous la nouvelle adresse. Si l'ancien lit est resté à Nantes, dites-le au téléphone pour qu'on voie comment organiser sa reprise.",
      },
      {
        q: "Mon logement donne sur une rue bruyante du centre, que faire pour mieux dormir ?",
        a: "Placez la tête de lit contre un mur intérieur, installez un rideau lourd et vérifiez les joints de la fenêtre. Le matelas ne coupe pas le bruit, mais un lit stable évite d'ajouter des craquements.",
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
        "Regardez les coutures, passez la main à plat, tirez un peu : une housse de qualité ne gondole pas. Et prenez un drap-housse à la bonne hauteur, au moins 25 cm de bonnet pour un matelas de 19 cm.",
      lien: "Voir le matelas mousse 19 cm",
      url: "/produit/matelas-mousse-19-cm",
    },
    autour:
      "On livre tous les quartiers de Cholet, du centre au Val de Moine, puis La Séguinière, Le May-sur-Èvre, La Tessoualle, Maulévrier et Mortagne-sur-Sèvre.",
    secteur: {
      titre: "De la place Travot aux villages du bocage",
      texte: [
        "Cholet s'est agrandie par cercles autour de son centre et de ses anciennes usines textiles. On trouve des maisons de tisserands près du cœur de ville, des collectifs dans les quartiers des années 1960 et des lotissements vers le lac de Ribou. Le boulevard circulaire relie le tout.",
        "Cette rocade nous simplifie la vie : on entre par le côté le plus proche de chez vous, sans traverser le centre. Les anciennes maisons ouvrières ont en revanche des couloirs étroits et un tournant en haut des marches. Une photo de ce tournant vaut toutes les explications.",
      ],
    },
    chambre: {
      titre: "Reconnaître un matelas qui durera",
      texte: [
        "Un beau tissu flatte l'œil, mais c'est l'intérieur qui travaille. Pour une mousse, demandez la densité : elle indique la quantité de matière, donc la résistance au tassement. La fermeté, elle, se ressent. Deux matelas aussi fermes l'un que l'autre peuvent vieillir très différemment.",
        "Regardez aussi les bords. Assis sur le côté, vous ne devez pas glisser vers le sol. C'est important pour s'habiller le matin, et plus encore pour une personne âgée. Enfin, demandez la durée de garantie par écrit, elle en dit long sur la confiance du vendeur.",
      ],
    },
    faq: [
      {
        q: "Livrez-vous vraiment gratuitement jusqu'à Cholet ?",
        a: "Oui. Cholet, 49300, est à environ 56 km de Nantes à vol d'oiseau. Livraison, montage et reprise de l'ancien lit sont compris.",
      },
      {
        q: "Quel drap-housse pour un matelas de 19 cm ?",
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
      {
        q: "Êtes-vous installés à Cholet ?",
        a: "Non, notre bureau se trouve à Nantes. On vient chez vous avec le lit, et avant cela, tout se règle par téléphone ou sur le site, sans que vous ayez à faire la route.",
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
      texte: `Avec environ 47 000 étudiants, la ville a son lot de canapés-lits. Un matelas une place à ${M90}, livré et installé, coûte moins cher qu'un dos en vrac au moment des partiels.`,
      lien: "Voir le matelas 90 × 190",
      url: "/matelas-90x190",
    },
    autour:
      "On livre le centre, la Doutre, Saint-Serge, Monplaisir, Belle-Beille et le Lac de Maine, puis Avrillé, Beaucouzé, Trélazé et Saint-Barthélemy-d'Anjou.",
    secteur: {
      titre: "Une grande ville, cinq façons d'arriver chez vous",
      texte: [
        "La Maine coupe Angers en deux. Sur la rive droite, la Doutre a gardé ses pans de bois et ses rues pavées. Sur l'autre, le centre s'organise autour du Ralliement et du château. Belle-Beille et le Lac de Maine sont plus aérés, Monplaisir compte de grands immeubles, et la Madeleine conserve ses maisons de ville.",
        "Le tramway et les zones piétonnes imposent quelques détours. Si votre adresse est dans un secteur à bornes, demandez à la mairie ou à votre syndic comment un livreur y accède, et transmettez-nous l'information. Pour les Justices ou les bords du lac, on se gare en général devant l'entrée.",
      ],
    },
    chambre: {
      titre: "Quel lit pour un appartement angevin ?",
      texte: [
        "Dans un studio, le lit occupe le tiers de la pièce : il doit être beau, silencieux et facile à contourner. Une largeur de 140 convient à une personne qui aime ses aises comme à un couple qui débute. Avec un sommier sur pieds, vous rangez deux grandes caisses dessous.",
        "Dans une maison de ville avec chambre à l'étage, le tournant de l'escalier commande. Et dans un grand logement familial, mieux vaut un 160 pour les parents et des lits d'une place pour les enfants que trois lits doubles serrés. Hésitez-vous entre deux solutions ? Donnez-nous les dimensions de la chambre, on tranche avec vous.",
      ],
    },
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
      {
        q: "Mon appartement est au troisième dans la Doutre, comment savoir si un sommier passe ?",
        a: "Mesurez la largeur de l'escalier entre le mur et la rampe, puis la hauteur au-dessus du palier. Envoyez-nous ces deux chiffres avec la taille du lit : on vous répond avant que vous ne commandiez.",
      },
      {
        q: "Je pars en stage en milieu d'année, que faire du matelas ?",
        a: "Gardez-le debout contre un mur, dans une housse, quelques semaines au plus. Pour une absence plus longue, laissez-le à plat dans un endroit sec, sans rien poser dessus.",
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
    secteur: {
      titre: "Une ville dessinée à la règle",
      texte: [
        "Dans le Pentagone, les rues se coupent à angle droit autour de la place Napoléon et de ses animaux mécaniques. On trouve l'adresse sans hésiter. Les quartiers plus récents, comme la Garenne ou le Bourg-sous-la-Roche, alternent maisons, petits immeubles et beaucoup de verdure.",
        "Le stationnement est limité en plein centre, mais des emplacements de livraison existent dans la plupart des rues. Dites-nous lequel est le plus proche de votre porte. Près de l'hôpital ou des lycées, mieux vaut viser les heures creuses : on roule mieux et l'on dérange moins.",
      ],
    },
    chambre: {
      titre: "Un sommier fatigué trahit le meilleur matelas",
      texte: [
        "Le sommier absorbe une partie du poids et laisse respirer l'ensemble. Quand il fléchit au centre, le matelas suit, et l'on croit que c'est lui le coupable. Inversez les deux côtés pendant une semaine : si le creux ne bouge pas, il vient du dessous.",
        "Pour choisir le neuf, pensez à votre usage. Un modèle tapissier donne un aspect net sans cadre ni tête obligatoire. Vérifiez la hauteur avec les pieds, car elle décide de l'aisance à se lever. Et associez toujours des dimensions identiques, un matelas qui dépasse s'affaisse sur ses bords.",
      ],
    },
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
      {
        q: "Livrez-vous le campus et les résidences étudiantes ?",
        a: "Oui. Vérifiez d'abord que la résidence vous autorise à remplacer le lit fourni, puis demandez-lui où ranger l'ancien, car il lui appartient souvent.",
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
    secteur: {
      titre: "Entre la ville et les canaux",
      texte: [
        "Challans est la grande ville du nord-ouest vendéen. Ses halles et ses zones commerciales attirent tout le marais, et les mardis de marché remplissent les rues du centre. Autour, les maisons sont basses, blanches, avec des toits de tuiles et des jardins de plain-pied.",
        "Livrer sans escalier va vite, mais un seuil surélevé ou un gravier profond peut bloquer un diable. Une simple planche règle la question. Si votre allée se termine par un petit pont de marais, indiquez-nous sa largeur et le poids qu'il supporte.",
      ],
    },
    chambre: {
      titre: "Penser sa chambre pour les vingt prochaines années",
      texte: [
        "Un lit accessible des deux côtés, une prise près de l'oreiller, un interrupteur à portée de main : ces détails coûtent peu quand on y pense à temps. Laissez aussi l'espace pour un fauteuil, utile pour s'habiller assis et pour lire près de la fenêtre.",
        "Avec l'âge, on supporte moins les surfaces très dures. Les hanches et les épaules réclament un accueil plus souple, sur un cœur qui reste ferme. Un surmatelas permet cet équilibre sans changer tout l'ensemble, mais il ajoute de la hauteur : comptez-la dans vos mesures.",
      ],
    },
    faq: [
      {
        q: "Livrez-vous à Challans les mardis de marché ?",
        a: "On préfère un autre jour si vous habitez le centre. Ailleurs dans la commune, le marché ne gêne pas.",
      },
      {
        q: "Quelle hauteur de lit pour une personne qui a mal aux genoux ?",
        a: "Autour de 55 cm, matelas compris. On additionne la hauteur du sommier, des pieds et les 19 cm du matelas mousse avec vous.",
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
      {
        q: "Le lit médicalisé fait-il partie de vos produits ?",
        a: "Non. Un lit médicalisé se demande par l'intermédiaire de votre médecin et d'un prestataire de matériel médical. Nous vendons des sommiers, des matelas et des fauteuils releveurs pour la maison.",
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
    secteur: {
      titre: "Au bord du marais, tout près du périphérique",
      texte: [
        "Basse-Goulaine a deux visages : la zone commerciale et ses magasins d'un côté, la levée de la Divatte et les maraîchers de l'autre. Entre les deux, des quartiers résidentiels où les maisons ont presque toutes un garage et une allée.",
        "C'est parfait pour décharger. On se place devant le garage, on traverse la maison par le chemin le plus court et l'on monte. Si vous avez un chien, gardez-le dans une autre pièce le temps de l'installation, pour lui comme pour nous.",
      ],
    },
    chambre: {
      titre: "Acheter sans se presser, mais bien",
      texte: [
        "Un lit sert environ huit heures par nuit, plus que n'importe quel meuble de la maison. Avant de regarder les prix, écrivez ce que vous n'aimez plus dans le vôtre. Trop dur aux épaules, trop chaud, trop petit, trop bas : une plainte précise mène vite au bon modèle.",
        "Méfiez-vous des promotions permanentes affichées à moins 60 %. Comparez plutôt ce qui est compris. Une livraison au pied de l'immeuble et un vieux matelas laissé sur les bras, cela a un coût, même si l'étiquette ne le dit pas.",
      ],
    },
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
      {
        q: "Peut-on commander un fauteuil et un lit ensemble ?",
        a: "Oui, tout arrive dans le même camion. On installe le lit dans la chambre, on branche le fauteuil dans le salon et l'on vous montre la télécommande avant de partir.",
      },
      {
        q: "Peut-on faire livrer un lit chez ses parents sans être présent ?",
        a: "Oui, tant que quelqu'un ouvre et montre la chambre. Laissez-nous votre numéro et le leur, on vous prévient une fois le lit monté.",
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
    secteur: {
      titre: "Le fleuve, le pont et les nouveaux quartiers",
      texte: [
        "À Thouaré, tout le monde connaît le pont et ses files du matin. Le bourg, la gare et les quartiers récents se suivent sur la rive nord, avec des maisons à étage et de petits immeubles. On y circule bien en journée, moins aux heures d'école.",
        "Nous évitons ces moments-là. Si vous habitez près d'un groupe scolaire, signalez-le : un arrêt à 10 h ne pose aucun problème, alors qu'à 8 h 30 la rue est pleine de vélos et de poussettes. Votre livraison se passera mieux, celle des autres aussi.",
      ],
    },
    chambre: {
      titre: "Trois enfants, trois lits, un seul budget",
      texte: [
        "On n'est pas obligé de tout équiper la même année. Donnez la priorité à celui qui grandit le plus vite ou qui dort encore sur un matelas récupéré. Les plus petits ont un poids léger et gardent plus longtemps un matelas en bon état.",
        "Pour des lits jumeaux, prenez le même modèle partout. Les draps deviennent interchangeables, et personne ne se dispute la meilleure place. Pensez aussi à retourner les matelas aux changements d'heure : deux fois par an, la date est facile à retenir.",
      ],
    },
    faq: [
      {
        q: "Peut-on commander plusieurs lits pour les enfants en une fois ?",
        a: "Oui, et on les monte tous dans la même visite. Dites-nous quelle chambre reçoit quel lit.",
      },
      {
        q: "Un matelas mousse convient-il à un enfant ?",
        a: "Oui, s'il est assez ferme pour bien le porter. Le nôtre fait 19 cm d'épaisseur, avec un soutien ferme et régulier.",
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
      {
        q: "Un lit superposé accepte-t-il un matelas de 19 cm ?",
        a: "Regardez la notice : le lit du haut impose souvent une épaisseur maximale, pour que la barrière reste assez haute. En bas, il n'y a pas de limite. En cas de doute, ne prenez pas le risque et appelez-nous.",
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
    secteur: {
      titre: "Le bourg, les villages et la voie express",
      texte: [
        "Treillières se trouve entre Nantes et Rennes, à quelques minutes de la quatre-voies. Le bourg grandit d'année en année. Autour, chaque village a sa placette, son four ou son puits, et des chemins qui se ressemblent tous quand la nuit tombe tôt.",
        "En hiver, on préfère donc arriver de jour chez vous. Allumez la lumière extérieure si le ciel est bas, et ouvrez la barrière. Pour une maison en retrait, un simple point envoyé par téléphone vaut mieux qu'une longue explication.",
      ],
    },
    chambre: {
      titre: "Aménager les combles sans se tromper",
      texte: [
        "Une chambre sous le toit se dessine autour du lit. Il faut environ 1 m 80 de hauteur du côté où l'on se lève, et l'on peut descendre à 1 m 20 au-dessus des pieds. Tracez son contour au sol avec du ruban adhésif, puis marchez autour.",
        "Attention également à la chaleur : sous les ardoises, l'été se fait sentir. Placez la tête loin du rampant exposé au sud et gardez une fenêtre qui s'ouvre. Une literie aérée aide, mais elle ne remplace pas une bonne isolation.",
      ],
    },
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
        a: "Jusqu'à 10 ans sur les sommiers, de 2 à 5 ans sur les matelas, selon le modèle. Elle est écrite sur le certificat que l'on vous remet à la livraison.",
      },
      {
        q: "À quelle distance du radiateur placer le lit ?",
        a: "Laissez au moins 30 cm. Trop près, la chaleur dessèche l'air et vous réveille la nuit.",
      },
      {
        q: "Mon escalier de meunier est très étroit, peut-on passer par la fenêtre ?",
        a: "Cela dépend de la hauteur et de l'ouverture. Envoyez-nous une photo de l'extérieur et de l'escalier. On vous dira franchement ce qui est possible, avant que vous ne payiez quoi que ce soit.",
      },
      {
        q: "Peut-on mettre deux lits d'une place côte à côte pour faire un grand lit ?",
        a: "Oui, deux 90 donnent 180 de large. Il reste une séparation au milieu, que l'on atténue avec un surmatelas ou un drap prévu pour. C'est pratique dans une chambre d'amis.",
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
    secteur: {
      titre: "Une petite ville posée sur un ancien grand chemin",
      texte: [
        "Avant la voie express, tout le trafic vers Vannes traversait Sautron. Il en reste une longue rue commerçante et, juste derrière, des quartiers étonnamment silencieux. Vers Bongarant et la vallée de la Chézine, on est déjà à la campagne.",
        "La plupart des maisons ont leur place de parking. Dans le centre, les emplacements tournent vite : un cône ou votre propre voiture, garée là puis déplacée à notre arrivée, garde l'espace libre. C'est une astuce de voisinage qui marche à tous les coups.",
      ],
    },
    chambre: {
      titre: "Le lit qui fait du bruit : d'où vient-il ?",
      texte: [
        "Un grincement vient rarement du matelas. Commencez par secouer la tête de lit, puis les pieds, puis chaque latte. Resserrez les vis, glissez un morceau de feutre entre deux pièces de bois. La moitié des bruits s'arrête là, sans rien acheter.",
        "Si le son vient de l'intérieur du sommier, les agrafes ou la structure ont pris du jeu. Rien ne se répare vraiment à ce stade. Un modèle neuf redonne un appui régulier, et le matelas posé dessus vieillira mieux.",
      ],
    },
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
      {
        q: "Peut-on vous donner aussi un vieux cadre de lit en bois ?",
        a: "On reprend l'ancien matelas et l'ancien sommier. Pour un cadre, une armoire ou un chevet, demandez-nous au téléphone : on vous répond selon la place dans le camion ce jour-là.",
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
    secteur: {
      titre: "À la croisée des routes du sud",
      texte: [
        "Les Sorinières se trouvent là où se séparent les routes de La Roche-sur-Yon et de Clisson. La commune a gagné des quartiers entiers en peu d'années, avec des maisons mitoyennes, des jardins clos et des placettes partagées.",
        "Dans ces ensembles neufs, les plans des applications ont parfois un temps de retard. Si votre rue vient d'être baptisée, donnez-nous celle d'à côté. On arrivera du premier coup, et vous n'aurez pas à guetter le camion au carrefour.",
      ],
    },
    chambre: {
      titre: "Une chambre d'amis qui donne envie de rester",
      texte: [
        "Un bon couchage d'appoint n'a pas besoin d'être grand, il doit être prêt. Un lit de 140 contre un mur, un éclairage de chaque côté et une couverture au pied suffisent. Vos invités dormiront mieux que sur un canapé, et vous récupérez un salon le matin.",
        "Si la pièce sert rarement, sortez la literie de sa housse deux ou trois fois par an, une journée de soleil. Un matelas qui reste enfermé prend une odeur, même neuf. Et ne posez rien de lourd dessus entre deux visites.",
      ],
    },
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
      {
        q: "Peut-on livrer avant l'emménagement dans une maison neuve ?",
        a: "Oui, si vous avez les clés et que le sol est terminé. Attendez que la peinture soit sèche et que la pièce ait été aérée : un matelas neuf absorbe facilement les odeurs.",
      },
      {
        q: "Le chauffage au sol gêne-t-il un matelas ?",
        a: "Non, à condition d'avoir des pieds et de l'air dessous. Évitez de poser un matelas ou un sommier plein directement sur un sol chauffant : la chaleur s'accumule et la matière vieillit plus vite.",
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
    secteur: {
      titre: "Entre la voie ferrée et le lac",
      texte: [
        "Bouaye est à une vingtaine de minutes de Nantes, avec une gare qui la relie au centre et au Pays de Retz. Le bourg est compact. Plus loin, les routes filent vers les marais du lac de Grand-Lieu, entre roselières et prairies souvent inondées en hiver.",
        "Quelques chemins deviennent boueux à la mauvaise saison. On garde alors nos chaussures de ville pour chez vous et nos bottes pour la cour. Dites-nous si le sol est stable devant la maison, on saura s'il faut porter un peu plus loin.",
      ],
    },
    chambre: {
      titre: "Poussière, pollens, acariens : garder un lit sain",
      texte: [
        "Les acariens aiment la chaleur et l'humidité, deux choses que l'on apporte en dormant. Refaire son lit dès le réveil les arrange. Mieux vaut rabattre la couette, laisser l'air passer une demi-heure et tirer les draps ensuite.",
        "Une protection lavable entre le matelas et le drap garde l'essentiel de la transpiration. Elle passe en machine, le matelas non. Pour un enfant asthmatique, demandez conseil à votre médecin et choisissez une chambre facile à dépoussiérer, sans moquette ni gros rideaux.",
      ],
    },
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
      {
        q: "Le latex convient-il à une personne allergique ?",
        a: "Il se défend bien contre la poussière, mais certaines personnes sont allergiques au latex lui-même. Si c'est votre cas, ou en cas de doute, orientez-vous vers la mousse et prenez l'avis de votre médecin.",
      },
      {
        q: "Livrez-vous les maisons au bord du lac quand l'eau monte ?",
        a: "Oui, si la route est ouverte. En cas d'inondation, on décale avec vous, sans frais, et on revient quand l'accès est sûr.",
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
    secteur: {
      titre: "Au bord du lac, un bourg et ses hameaux",
      texte: [
        "Le lac de Grand-Lieu occupe l'horizon, mais on ne le voit presque jamais depuis la route. Saint-Philbert s'étire le long de la Boulogne, avec un bourg animé et une multitude de fermes et de hameaux jusqu'aux limites du marais.",
        "Les distances surprennent : deux adresses de la même commune peuvent être à un quart d'heure l'une de l'autre. Précisez le lieu-dit, même s'il ne figure pas sur votre courrier. Et si vous partagez une allée avec une exploitation, dites-nous à quelle heure passe le camion de lait.",
      ],
    },
    chambre: {
      titre: "Grande chambre : comment la remplir sans l'encombrer",
      texte: [
        "Dans vingt mètres carrés, un lit de 140 a l'air perdu. Passez au 160 si le budget suit, et placez-le au milieu du mur le plus long, face à la fenêtre ou à la porte. On dort mieux quand on voit l'entrée de la pièce, c'est un vieux réflexe.",
        "Attention à l'écho des grands volumes. Un tapis sous le lit, des rideaux et quelques textiles réchauffent l'ambiance et coupent les bruits de la maison. Enfin, laissez un vrai passage tout autour : faire son lit sans contorsion, c'est aussi ménager son dos.",
      ],
    },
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
      {
        q: "Je transforme ma grange en gîte, pouvez-vous équiper plusieurs chambres ?",
        a: "Oui. Faites la liste des pièces avec leurs dimensions et appelez-nous. On prépare un prix pour l'ensemble, et tout est installé lors du même passage si la quantité le permet.",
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
    secteur: {
      titre: "Des portes médiévales aux villages paludiers",
      texte: [
        "On entre dans la cité par quatre portes, et elles n'ont pas été dessinées pour un fourgon. Autour, les faubourgs, puis Saillé, Clis ou Queniquen, avec leurs maisons de granit et leurs jardins. Au loin, les marais salants brillent jusqu'au Croisic.",
        "Intra-muros, la circulation est réglementée une partie de la journée. On s'arrête donc à l'extérieur et l'on termine à pied, sur des pavés qui secouent un peu. Un matelas emballé ne risque rien, et il ne faut que quelques minutes de plus.",
      ],
    },
    chambre: {
      titre: "Choisir un lit pour une maison de pierre",
      texte: [
        "Les ouvertures anciennes sont généreuses en charme et avares en centimètres. Avant tout, relevez la plus petite porte entre la rue et la chambre. C'est elle qui décide, pas la surface de la pièce. Un sommier en deux parties contourne presque toujours l'obstacle.",
        "Le granit garde le frais longtemps. Une descente de lit et une couette de demi-saison sont plus efficaces qu'un chauffage poussé toute la nuit. Côté matelas, préférez un modèle qui respire et posez-le sur des lattes plutôt que sur une planche pleine.",
      ],
    },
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
      {
        q: "Le jour du marché, pouvez-vous quand même livrer dans la cité ?",
        a: "On l'évite, car les rues sont occupées par les étals. Les autres jours ne posent pas de difficulté, et on choisit avec vous une heure où l'accès aux véhicules est permis.",
      },
      {
        q: "Un sommier entre-t-il dans une maison de la vieille ville ?",
        a: "Souvent oui, mais on préfère vérifier avant. Il nous faut trois mesures : la porte d'entrée, la largeur de l'escalier et la hauteur au tournant. Une photo prise au téléphone complète bien le tout.",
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
    secteur: {
      titre: "Le port, la plage et le bois",
      texte: [
        "Pornichet prolonge la grande baie, avec deux ports et plusieurs plages. Sainte-Marguerite mélange villas et résidences au milieu des arbres. Le centre, autour de la gare et du marché, est habité toute l'année et reste vivant même en janvier.",
        "Dans les immeubles du front de mer, le gardien ou le syndic impose parfois des horaires pour les livraisons. Demandez-lui avant qu'on fixe la date ensemble. Une bâche dans l'ascenseur est souvent exigée : on protège, et on laisse la cabine comme on l'a trouvée.",
      ],
    },
    chambre: {
      titre: "Un studio où l'on vit à quatre",
      texte: [
        "Quand la mer est à deux minutes, on accepte de se serrer. Un vrai lit double pour les parents et un couchage une place pour chaque enfant valent mieux que deux banquettes à ouvrir tous les soirs. Le dos des adultes vous remerciera le dimanche.",
        "Exploitez la hauteur : des caissons sous le lit, des crochets derrière la porte, une étagère au-dessus de la tête de lit. En libérant le sol, vous gagnez la place d'une valise ouverte. Et gardez un accès dégagé vers la fenêtre, pour aérer sans déplacer un meuble.",
      ],
    },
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
      {
        q: "On loue notre appartement l'été, quand changer la literie ?",
        a: "Entre octobre et mars, quand il est vide. Vous avez le temps d'aérer, de laver les protections et de prendre de nouvelles photos avant les premières réservations.",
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
    secteur: {
      titre: "Huit kilomètres de sable et des rues sous les pins",
      texte: [
        "Face à Saint-Nazaire, juste au bout du grand pont, Saint-Brevin aligne ses villas le long de la dune. Les avenues sont droites, bordées de pins dont les racines soulèvent parfois le trottoir. À l'est, les hameaux sont plus proches des champs que de la plage.",
        "On arrive donc soit par le pont, soit par Paimbœuf, selon le reste de la journée. Si votre rue est en sable ou en grave, dites-le nous : on préfère garer le camion sur le dur et finir avec le diable, que de creuser des ornières devant chez vous.",
      ],
    },
    chambre: {
      titre: "Retraite au bord de la mer, nouveau rythme",
      texte: [
        "En arrêtant de travailler, on se couche plus tard et l'on fait la sieste. Le lit sert davantage, le fauteuil aussi. C'est le bon moment pour revoir la hauteur, l'éclairage et la distance jusqu'à la salle de bains, avant d'en avoir besoin.",
        "Une sieste de vingt minutes repose sans gâcher la nuit. Au-delà d'une heure, elle retarde l'endormissement. Beaucoup préfèrent la faire dans un fauteuil inclinable : on se relève plus vite, et le lit reste réservé au vrai sommeil.",
      ],
    },
    faq: [
      {
        q: "Le pont de Saint-Nazaire rallonge-t-il la livraison ?",
        a: "Non, depuis Nantes on arrive par le sud de la Loire. Et le prix reste le même des deux côtés.",
      },
      {
        q: "Vous livrez dans un camping ou un mobil-home ?",
        a: "Appelez-nous d'abord : les lits de mobil-home ont souvent des tailles à part, souvent plus étroites. Notre Confort Premium se fait en 14 tailles, on regarde ensemble laquelle convient.",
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
      {
        q: "Le fauteuil releveur peut-il se poser sur un tapis ?",
        a: "Mieux vaut un sol dur ou un tapis ras, bien à plat. Un tapis épais peut gêner le mécanisme et créer un bord sur lequel on trébuche en se levant.",
      },
      {
        q: "Le pont de Saint-Nazaire peut-il retarder la livraison ?",
        a: "Par grand vent, il arrive que la circulation y soit limitée. On vous appelle alors, et l'on passe par l'autre rive si c'est possible.",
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
    secteur: {
      titre: "En haut du Sillon, vue sur la Loire",
      texte: [
        "Savenay domine l'estuaire, et ses rues suivent la pente. On passe d'un trottoir au niveau du salon à un jardin situé un étage plus bas. La gare, sur la ligne de Nantes à Saint-Nazaire, amène beaucoup d'habitants qui rentrent en fin de journée.",
        "Pour ceux-là, le samedi reste le jour le plus pratique. Ces matinées se remplissent plus vite que les autres : si vous en voulez une, indiquez-le dès votre commande. On vous rappelle ensuite pour voir ensemble ce qui est libre.",
      ],
    },
    chambre: {
      titre: "Un train tôt, une nuit courte",
      texte: [
        "Se lever à 5 h 45 pour attraper son train oblige à se coucher avant 23 h. Le plus difficile n'est pas l'heure, c'est de s'endormir sur commande. Gardez le même horaire toute la semaine, dimanche compris, et le réveil devient moins brutal.",
        "Si vous mettez longtemps à trouver votre position, le lit y est peut-être pour quelque chose. Allongé sur le dos, glissez une main sous vos reins. Elle passe largement ? Le matelas est trop ferme. Elle ne passe pas ? Il s'affaisse. Un bon soutien se situe entre les deux.",
      ],
    },
    faq: [
      {
        q: "Le plancher de ma chambre penche, comment installer le lit ?",
        a: "On pose le sommier, on regarde s'il est stable et on vous dit s'il faut une cale sous un pied.",
      },
      {
        q: "Je prends le train à Savenay tous les matins, quand appelez-vous ?",
        a: "Quand ça vous arrange. On joint les clients du lundi au samedi, entre 7 h et 20 h, donc aussi en fin de journée.",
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
      {
        q: "Ma chambre est en sous-sol, un matelas y tient-il dans le temps ?",
        a: "Oui, si la pièce est ventilée. Surveillez le taux d'humidité avec un petit appareil à quelques euros : au-dessus de 65 %, installez une aération avant d'acheter une literie neuve.",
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
    secteur: {
      titre: "Un bourg de carrefour, des villages tout autour",
      texte: [
        "Pontchâteau est à mi-chemin entre Nantes et Vannes, tout près de la Brière. La butte du calvaire et ses statues se voient de loin. Les villages, eux, se cachent derrière les haies, avec des fermes rénovées et des maisons neuves au milieu des prés.",
        "On trouve là de longues allées et de grands jardins, donc aucune difficulté pour se garer. Attachez simplement les animaux, et ouvrez le passage le plus large, même s'il fait le tour par le cellier. Le chemin le plus court n'est pas toujours celui de la porte d'entrée.",
      ],
    },
    chambre: {
      titre: "Après le sport ou une journée debout",
      texte: [
        "Le corps répare ses muscles pendant le sommeil profond, surtout en début de nuit. Un dîner léger et une douche tiède aident à y entrer plus vite. Le lit doit ensuite se faire oublier : ni point dur sous la hanche, ni creux sous le bassin.",
        "Les gabarits sportifs pèsent parfois plus lourd qu'ils n'en ont l'air. Au-dessus de 90 kilos, une mousse trop légère s'écrase plus vite. Dites-nous votre poids sans détour, c'est la donnée la plus utile pour vous conseiller une bonne densité.",
      ],
    },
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
      {
        q: "Livrez-vous dans les hameaux du parc de Brière ?",
        a: "Oui, tant que l'adresse se trouve à moins de 100 km de Nantes, ce qui est le cas de tout le secteur de Pontchâteau. Tapez votre code postal sur le site pour une réponse immédiate.",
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
    secteur: {
      titre: "Un canal, un château et une grande forêt",
      texte: [
        "Blain se situe au croisement des routes de Nozay, de Savenay et de Redon. Le château de la Groulais veille sur le canal de Nantes à Brest. Passé le pont, la forêt du Gâvre commence presque aussitôt, et avec elle des hameaux entourés de chênes.",
        "Ici, prévoyez l'arrivée d'un véhicule plus haut qu'une voiture : une branche basse au-dessus de l'allée peut nous arrêter net. Un coup de sécateur la veille suffit. En automne, la route forestière est belle, et nous roulons doucement à cause des chevreuils.",
      ],
    },
    chambre: {
      titre: "Une chambre froide n'est pas une mauvaise chambre",
      texte: [
        "On dort bien autour de 17 ou 18 °C, à condition d'être couvert. Dans une longère, il est normal que la température descende la nuit. Chauffez avant le coucher, coupez ensuite, et réchauffez le lit avec une bouillotte plutôt qu'avec un radiateur poussé au maximum.",
        "Les planchers anciens transmettent chaque pas. Un tapis épais et un lit éloigné de la porte limitent les réveils quand quelqu'un se lève. Et si le parquet présente une bosse, posez le sommier de façon qu'aucun pied ne tombe dessus : un lit qui boite s'abîme vite.",
      ],
    },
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
        a: "Notre matelas Confort Premium existe en 120 × 190 et en 120 × 200. Autre solution : passer à un sommier et un matelas en 140, et garder la belle tête de lit.",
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
      {
        q: "Avez-vous des couettes chaudes pour une maison ancienne ?",
        a: "Notre rayon oreillers et couettes évolue. Dites-nous la taille de votre lit et la température de la chambre, on vous indique ce qui est disponible en ce moment.",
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
    secteur: {
      titre: "Un port de plaisance à la campagne",
      texte: [
        "À Nort, l'Erdre devient navigable et les bateaux s'arrêtent au bassin. Le tram-train relie la ville à Nantes, ce qui a attiré beaucoup de monde. Les quartiers neufs s'ajoutent d'année en année, tandis que le canal, lui, garde son calme et ses maisons éclusières.",
        "Les maisons du bord de l'eau s'atteignent parfois par un chemin de halage, interdit aux véhicules. On s'arrête alors au pont et l'on continue à pied. Le dimanche, ces chemins sont pleins de vélos : un jour de semaine conviendra bien mieux.",
      ],
    },
    chambre: {
      titre: "Accompagner un enfant vers son grand lit",
      texte: [
        "Le changement se passe bien quand il ne tombe pas au même moment qu'une naissance ou une rentrée. Installez le nouveau lit à la place de l'ancien, avec les mêmes doudous et la même veilleuse. Les premières nuits, un tapis moelleux au sol rassure tout le monde.",
        "Pour la longueur, voyez loin : 190 cm conviennent jusqu'à l'âge adulte pour la plupart. Regardez également la hauteur. Un enfant doit pouvoir monter et descendre seul la nuit, sans tabouret. Rangez enfin les jouets hors de vue, une chambre calme se comprend tout de suite.",
      ],
    },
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
      {
        q: "Vous livrez aussi le long du canal, vers Saffré et Blain ?",
        a: "Oui, tout ce secteur du nord est compris. Pour une maison éclusière, indiquez-nous le nom de l'écluse et la route qui y mène.",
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
    secteur: {
      titre: "La capitale du pays de la Mée",
      texte: [
        "Châteaubriant est loin de tout, et ses habitants en ont fait une force : on y trouve un marché aux bestiaux réputé, un hôpital, des commerces et un château qui mélange Moyen Âge et Renaissance. Les vieilles rues se serrent autour, les faubourgs s'étendent vers la gare.",
        "Pour nous, c'est l'un des trajets les plus longs du département. La gratuité ne change pas. On regroupe simplement les livraisons du secteur quand c'est possible, et l'on fixe avec vous un jour où quelqu'un sera présent sans avoir à poser de congé.",
      ],
    },
    chambre: {
      titre: "Se lever très tôt et tenir la journée",
      texte: [
        "Agriculteurs, soignants, ouvriers : beaucoup commencent avant l'aube. Quand la nuit ne dure que six heures, chaque interruption compte double. Traquez donc ce qui réveille : voyant lumineux, robinet, volet qui claque, matelas qui s'enfonce d'un côté.",
        "La sieste fait partie des solutions. Quinze minutes en début d'après-midi, assis ou allongé, suffisent pour repartir. Au-delà, on se lève plus lourd qu'avant. Si vous le pouvez, gardez la même heure de coucher les jours de repos, votre corps ne connaît pas le week-end.",
      ],
    },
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
      {
        q: "Faut-il payer un supplément de carburant depuis Nantes ?",
        a: "Non. Châteaubriant se trouve dans notre zone de 100 km, donc la livraison, la mise en place et la reprise restent comprises, sans frais ajouté à l'arrivée.",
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
    secteur: {
      titre: "Là où l'eau et les trains se croisent",
      texte: [
        "Redon est une ville de carrefour : la Vilaine y rencontre le canal, et les trains de Rennes, de Nantes et de Vannes s'y retrouvent. Le centre garde de hautes maisons à pans de bois autour de l'abbatiale. Les quartiers récents sont plutôt sur les hauteurs.",
        "Les immeubles anciens n'ont ni ascenseur ni local à vélos, et les paliers servent un peu à tout. On passe quand même, il faut juste que la voie soit libre. Près du port, dites-nous par quel pont on arrive le plus facilement chez vous.",
      ],
    },
    chambre: {
      titre: "Appartement ancien : tirer parti des grands volumes",
      texte: [
        "Les logements découpés dans d'anciennes demeures ont de hauts plafonds et des pièces en longueur. Placez le lit au fond, laissez l'entrée dégagée et séparez les deux zones par un rideau. Vous obtenez une vraie chambre, même dans une seule pièce.",
        "Les fenêtres à simple vitrage laissent entrer le froid et la rue. Un double rideau épais corrige une partie des deux. Si vous dormez contre le mur extérieur, glissez une tête de lit entre lui et vous, car l'humidité s'y condense souvent en hiver.",
      ],
    },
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
      {
        q: "J'habite de l'autre côté du pont, en Loire-Atlantique, est-ce pareil ?",
        a: "Exactement pareil. Saint-Nicolas-de-Redon et Redon profitent du même service, que votre adresse soit en Bretagne ou en Pays de la Loire.",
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
    secteur: {
      titre: "Des villages au milieu des rangs de vigne",
      texte: [
        "On se repère à Vallet par les villages plus que par les rues. Les routes serpentent entre les parcelles, avec un moulin ici, un pressoir là. Le bourg, autour du marché, regroupe les commerces, les écoles et des maisons de ville avec un étage.",
        "Chez les vignerons, la cour sert à tout : tonneaux, tracteur, palettes. Libérez juste un passage de la largeur d'une voiture. Si l'habitation se trouve derrière un chai, on suit volontiers quelqu'un à pied, car un plan téléphonique ne montre jamais la bonne porte.",
      ],
    },
    chambre: {
      titre: "Se remettre d'une journée pliée en deux",
      texte: [
        "Tailler, vendanger ou jardiner sollicite toujours les mêmes muscles. Le soir, allongez-vous cinq minutes sur le dos, genoux relevés, avant de vous glisser sous la couette. La nuit commence mieux quand la tension est déjà descendue.",
        "Observez ensuite votre réveil. Une raideur qui s'efface en dix minutes vient souvent de la veille. Une douleur présente chaque matin, même après un jour de repos, mérite que l'on regarde le lit, et que l'on en parle à son médecin si elle persiste.",
      ],
    },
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
        a: "Il est souple : le latex suit vos mouvements. Pour un soutien plus ferme, regardez le Confort Premium spécial dos.",
      },
      {
        q: "Le bruit du sommier peut-il venir des pieds ?",
        a: "Oui, c'est même fréquent. Resserrez-les à la main une fois par an, le lit redevient silencieux.",
      },
      {
        q: "Faut-il un matelas différent quand on est grand et costaud ?",
        a: "Il faut surtout qu'il porte bien au milieu. Donnez-nous votre taille et votre poids au téléphone, ça reste entre nous.",
      },
      {
        q: "On loge des saisonniers, quels matelas prévoir ?",
        a: "Des 90 × 190 en mousse, faciles à déplacer et à protéger. Ajoutez une housse intégrale lavable, et gardez les matelas à plat, au sec, d'une saison à l'autre.",
      },
      {
        q: "À quel moment de l'année changer sa literie quand on travaille la vigne ?",
        a: "Entre la taille et les beaux jours, ou juste après les vendanges. L'important est d'avoir une demi-heure devant vous le jour où l'on vient.",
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
    secteur: {
      titre: "Un clocher que l'on voit de loin",
      texte: [
        "Le Loroux-Bottereau est posé sur un coteau, entre les marais de Goulaine et les vignes. La place centrale concentre la vie du bourg. Autour, des quartiers récents accueillent des familles qui travaillent à Nantes, et de nombreux hameaux parsèment la campagne.",
        "Pour venir chez vous, on traverse souvent la Loire ou l'on remonte depuis le sud de l'agglomération. Dans les hameaux, plusieurs maisons partagent parfois le même numéro avec une lettre. Donnez-la nous en entier : le 12 bis et le 12 ter ne sont pas toujours voisins.",
      ],
    },
    chambre: {
      titre: "Le sommeil des familles qui font la route",
      texte: [
        "Entre l'école, le trajet et le dîner, la soirée est courte. On gagne rarement du temps le matin, mais on peut gagner en qualité. Une chambre rangée, des volets fermés tôt et un coucher à heure fixe valent mieux qu'une grasse matinée le week-end.",
        "Pour les enfants, le raisonnement est le même. Un lit trop mou les laisse mal posés pendant dix heures, au moment où ils grandissent. Choisissez un soutien franc, une couette légère, et laissez-les choisir la couleur des draps : la paix du soir est à ce prix.",
      ],
    },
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
      {
        q: "Notre maison neuve a un poêle, la chambre au-dessus est très chaude, que faire ?",
        a: "Éloignez le lit de la grille ou du conduit et fermez la porte quand le poêle tourne. Une couette d'été suffit alors toute l'année, et le matelas s'aère le matin, fenêtre ouverte.",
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
    secteur: {
      titre: "Aux portes du marais breton",
      texte: [
        "Machecoul regarde à la fois vers Nantes, Pornic et la Vendée. Son bourg commerçant et ses halles attirent les habitants des communes voisines. Dès que l'on sort, le paysage devient plat, coupé de canaux, avec des serres maraîchères et des maisons basses isolées.",
        "Dans le marais, une adresse se trouve parfois au bout d'un chemin bordé d'eau des deux côtés. On ne prend pas le risque d'y engager un véhicule chargé sans savoir où tourner. Un voisin avec une grande cour rend souvent service, pensez à lui demander.",
      ],
    },
    chambre: {
      titre: "Dormir dans un air humide",
      texte: [
        "L'hygrométrie idéale d'une chambre se situe entre 40 et 60 %. Au-dessus, les draps paraissent froids et le matelas sèche mal. Un petit appareil de mesure posé sur la table de nuit vous renseigne en une journée, et coûte moins cher qu'une taie d'oreiller.",
        "Si le chiffre reste élevé, chauffez un peu et ouvrez en grand, brièvement, plutôt que d'entrebâiller toute la journée. Laissez vingt centimètres entre le lit et un mur nord. Évitez aussi le plastique sous le drap, il retient la transpiration : prenez une alèse qui laisse passer l'air.",
      ],
    },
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
        a: "Oui : la mousse de 19 cm est la plus ferme, le latex est plus souple aux épaules. On vous aide à trancher au téléphone.",
      },
      {
        q: "Faut-il ouvrir la fenêtre même quand il y a du brouillard ?",
        a: "Oui, quelques minutes suffisent. L'air du dehors, même gris, est souvent moins humide que celui d'une chambre où l'on a dormi.",
      },
      {
        q: "La maison de mes grands-parents a des lits en 120, vendez-vous cette taille ?",
        a: "Oui, notre Confort Premium se fait en 120 × 190 et en 120 × 200. Mesurez quand même l'intérieur de l'ancien cadre avant de commander : les vieux lits font parfois quelques centimètres de moins.",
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
    secteur: {
      titre: "Au carrefour de Nantes, Cholet et La Roche",
      texte: [
        "La gare, l'autoroute et les entreprises font de Montaigu un lieu de passage. La ville ancienne se tient sur un éperon, au-dessus de la Maine. Boufféré et Saint-Hilaire-de-Loulay ont chacun leur centre, avec des quartiers neufs très demandés par les jeunes couples.",
        "Depuis Nantes, la route est directe, ce qui nous permet d'arriver à l'heure convenue. Le week-end de Pâques, la ville reçoit des équipes venues du monde entier et les rues débordent. Pour une commande à cette période, on vise la semaine d'avant ou celle d'après.",
      ],
    },
    chambre: {
      titre: "Le lit de l'adolescent, entre bureau et terrain de sport",
      texte: [
        "À quinze ans, on dort, on révise, on téléphone et l'on reçoit les copains au même endroit. Le lit subit tout cela. Prenez une mousse dense, un sommier solide et une couette facile à remettre seul. Le tissu foncé cache mieux les petits accidents.",
        "Un adolescent a besoin de huit à dix heures de sommeil et s'endort naturellement plus tard. Inutile de se battre : retirez le téléphone la nuit, laissez la chambre bien sombre et vérifiez que ses pieds ne touchent pas le bout. C'est souvent le vrai motif des nuits agitées.",
      ],
    },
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
        a: `Oui, le matelas mousse en 90 × 190 est à ${M90}. Appelez-nous plusieurs semaines avant pour qu'on puisse fixer une date.`,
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
      {
        q: "Combien de temps garder un matelas acheté pour un ado ?",
        a: "S'il est de bonne qualité, il l'accompagnera jusqu'à son premier logement. Retournez-le deux fois par an et utilisez une alèse, il partira avec lui en bon état.",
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
    secteur: {
      titre: "Des collines, des usines et des quartiers calmes",
      texte: [
        "Les Herbiers sont au pied du mont des Alouettes et de ses moulins. La ville concentre des entreprises du meuble, du bateau et de l'agroalimentaire. Entre midi et deux, tout le monde est sur la route ; le reste du temps, on circule facilement jusque dans Ardelay.",
        "Les terrains en pente donnent des maisons avec sous-sol, où l'on accède au salon par un escalier extérieur. Précisez si l'on peut passer par l'arrière. Souvent, le jardin est au niveau des chambres, et ce détour de vingt mètres évite deux volées de marches.",
      ],
    },
    chambre: {
      titre: "Quand le travail use le corps",
      texte: [
        "Porter, visser, rester debout : le soir, les jambes sont lourdes et les épaules raides. Surélever légèrement les pieds avec un coussin pendant un quart d'heure soulage. Puis, pour la nuit, revenez à plat, le dos bien soutenu sur toute sa longueur.",
        "Si vous dormez sur le côté, l'épaule du dessous reçoit presque tout le poids du buste. Un accueil trop ferme l'engourdit et vous fait vous retourner sans cesse. Dites-nous votre position habituelle et votre métier : ces deux réponses orientent le choix plus sûrement qu'un tableau de fermeté.",
      ],
    },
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
      {
        q: "Livrez-vous près du Puy du Fou ?",
        a: "Oui, le secteur est dans notre zone. En saison, les routes sont chargées en fin de matinée et le soir, on préférera donc un passage en début de journée.",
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
    secteur: {
      titre: "Une station, une forêt et un arrière-pays",
      texte: [
        "La plage s'étire sur des kilomètres, bordée d'immeubles et d'une large esplanade. Derrière, la forêt de Monts abrite des villas et des campings. Le bourg, plus en retrait, vit au rythme des habitants à l'année, et le marais commence juste après.",
        "En juillet, il faut parfois une demi-heure pour parcourir trois kilomètres. Hors saison, cinq minutes suffisent. Les résidences ferment aussi leurs accès secondaires en hiver : vérifiez que le bon portail s'ouvre, et que l'électricité de l'ascenseur n'a pas été coupée.",
      ],
    },
    chambre: {
      titre: "Des lits qui voient passer beaucoup de monde",
      texte: [
        "Dans une location, un matelas accueille des dizaines de dormeurs différents en quelques années. Il lui faut deux barrières : une housse intégrale à fermeture, que l'on enlève une fois par an, et une alèse lavée entre chaque séjour. Vous préservez l'hygiène et la durée de vie.",
        "Restez sur des teintes neutres et des tailles courantes, faciles à remplacer en pleine saison. Prévoyez également deux oreillers de hauteurs différentes par personne. C'est un détail peu coûteux, et les vacanciers le remarquent dès la première nuit.",
      ],
    },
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
      {
        q: "Faites-vous les livraisons dans les campings et les mobil-homes ?",
        a: "Oui si l'accueil laisse entrer notre véhicule. Attention aux dimensions : les lits de mobil-home sont souvent plus courts ou plus étroits, mesurez le cadre avant de choisir.",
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
    secteur: {
      titre: "Un port de pêche entre deux plages",
      texte: [
        "La Vie traverse la ville avant de se jeter dans l'océan. D'un côté, les quais, la criée et les conserveries ; de l'autre, la grande plage et les rues commerçantes. Les maisons de Croix-de-Vie sont serrées, avec de minuscules cours et des volets de couleur.",
        "Le pont est le passage obligé, et il se charge vite les matins d'été. On choisira la bonne rive dès le départ si vous l'indiquez à la commande. Dans les venelles, le fourgon reste sur le quai : le matelas fait les derniers mètres sur nos épaules.",
      ],
    },
    chambre: {
      titre: "Gagner de la place sans rogner sur le confort",
      texte: [
        "Dans neuf mètres carrés, chaque meuble doit servir deux fois. Une banquette-coffre remplace la commode, une applique murale remplace la lampe de chevet, une porte coulissante libère un mètre carré. Le lit, lui, ne se sacrifie pas : c'est la raison d'être de la pièce.",
        "Prenez les mesures à trois endroits, car les murs anciens se resserrent. Gardez la plus petite et retirez deux centimètres pour pouvoir border les draps. Si le résultat tombe entre deux tailles, choisissez la plus petite des deux et gardez un vrai passage.",
      ],
    },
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
      {
        q: "La maison est fermée de novembre à mars, faut-il protéger le matelas ?",
        a: "Oui, contre l'humidité et la poussière. Un drap de coton suffit, jamais une bâche plastique. Glissez un absorbeur d'humidité dans la pièce et laissez la porte de la chambre ouverte.",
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
    secteur: {
      titre: "Du Remblai à la Chaume, d'Olonne au Château",
      texte: [
        "La baie, le chenal et le marais découpent la ville en quartiers très différents. Le Remblai aligne ses immeubles face à la plage. La Chaume, de l'autre côté du chenal, garde ses ruelles de pêcheurs. L'arrière-pays, vers Olonne, offre des avenues larges et des lotissements.",
        "Pour les tours du front de mer, réservez le monte-charge s'il y en a un. À la Chaume, relevez la largeur de la ruelle, car deux vélos y passent tout juste. L'année d'un départ du Vendée Globe, la ville est prise d'assaut tout le mois de novembre, et l'on s'organise en conséquence.",
      ],
    },
    chambre: {
      titre: "Une nouvelle vie, une nouvelle chambre",
      texte: [
        "Quitter une grande maison pour un appartement avec vue oblige à trier. Mesurez la chambre avant de vendre vos meubles, pas après. L'ancien lit, souvent massif, prend plus de place que le couchage lui-même : un modèle sans cadre imposant fait gagner vingt centimètres de chaque côté.",
        "Le soleil se lève tôt sur la baie. Des rideaux doublés vous éviteront d'ouvrir l'œil à cinq heures en juin. Orientez aussi le lit pour voir la fenêtre sans recevoir la lumière en plein visage. On profite alors du matin quand on l'a décidé.",
      ],
    },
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
      {
        q: "L'appartement est au huitième étage et l'ascenseur est minuscule, est-ce un problème ?",
        a: "Non pour le matelas, qui se porte debout dans l'escalier si besoin. Pour le sommier, donnez-nous les dimensions de la cabine et de l'escalier de secours, on vérifie avant de fixer la date.",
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
    secteur: {
      titre: "Dix clochers, une seule adresse",
      texte: [
        "De Gesté à Jallais, il faut compter une bonne vingtaine de minutes de route à travers le bocage. Chaque commune déléguée a gardé son église, son école et ses habitudes. Beaupréau, avec son château au-dessus de l'Èvre, rassemble une bonne partie des services.",
        "Cette étendue demande un peu d'organisation. Quand deux familles du même secteur commandent en même temps, on propose volontiers le même jour. Parlez-en autour de vous si un voisin ou un cousin veut aussi changer son lit, cela arrange toute la tournée.",
      ],
    },
    chambre: {
      titre: "Dans quel ordre renouveler les lits d'une maison",
      texte: [
        "Faites le tour avec un carnet et notez trois choses par chambre : l'âge du matelas, qui y dort et combien de nuits par an. Un matelas de quinze ans utilisé dix fois l'année peut attendre. Un autre de huit ans, où dort un adulte qui a mal au dos, passe en premier.",
        "Pensez ensuite aux échanges. Le lit du grand peut descendre chez le petit, à condition d'être encore plat et propre. Ne transmettez jamais un matelas creusé à un enfant sous prétexte qu'il est léger : son dos se construit justement à cet âge.",
      ],
    },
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
      {
        q: "Peut-on étaler l'achat de plusieurs lits dans le temps ?",
        a: "Oui, commandez-les un par un, à votre rythme. Chaque livraison est gratuite, même pour un seul matelas, vous n'avez donc aucun intérêt à tout grouper si ce n'est pas le moment.",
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
    secteur: {
      titre: "Un centre, des bourgs et des kilomètres de haies",
      texte: [
        "Chemillé-en-Anjou s'étend entre Cholet et Angers. Au centre, la ville et ses commerces ; autour, d'anciennes communes comme Melay ou Valanjou, reliées par de petites routes. Les fermes sont souvent regroupées en hameaux, avec une cour commune et plusieurs entrées.",
        "Prévenez-nous si deux maisons se ressemblent. Un vélo contre le mur, un volet ouvert, un signe de la main : ces petits gestes évitent de frapper chez la voisine. En période de moisson, on laisse passer les engins agricoles, ce qui explique parfois quelques minutes d'écart.",
      ],
    },
    chambre: {
      titre: "Le rituel du soir compte autant que la literie",
      texte: [
        "Tisane, lecture, volets : répéter les mêmes gestes prépare le cerveau à s'arrêter. L'important, c'est la régularité. Un écran juste avant d'éteindre fait l'effet inverse, surtout s'il est tenu à trente centimètres des yeux.",
        "Une fois couché, la position s'installe d'elle-même si le lit est bien réglé. Vérifiez votre oreiller : il doit combler le vide entre la nuque et le matelas, ni plus ni moins. Un matelas neuf plus ferme oblige parfois à changer aussi d'oreiller, pensez-y dans votre budget.",
      ],
    },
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
        a: "Deux en ont, et ils sont ensachés : le Grand Luxe de 30 cm et le Terre d'Origine. Les autres sont en mousse, en mémoire de forme ou en latex.",
      },
      {
        q: "Un matelas en latex convient-il si l'on dort à deux ?",
        a: "Oui, il amortit bien les mouvements. Il existe en 140 × 190 et en 160 × 200.",
      },
      {
        q: "Quelles bonnes habitudes avant de dormir ?",
        a: "Écrans éteints une demi-heure avant, chambre aérée, et une heure de coucher qui bouge peu. La tisane, c'est en plus, pour le plaisir.",
      },
      {
        q: "Une pièce traversante sert de chambre, comment placer le lit ?",
        a: "Le long du mur sans porte, pour ne pas dormir dans le passage. Un paravent ou une armoire basse au pied du lit crée une séparation, sans travaux et sans perdre la lumière.",
      },
    ],
  },
];
