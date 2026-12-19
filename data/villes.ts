// Pages villes : une page par commune livrée (adresse /literie-<slug>).
// Chaque page a son propre texte. Mots-clés : « literie <ville> », « matelas <ville> ».
// ⚠️ Volumes de recherche par ville pas encore relevés (outils SEO sans crédit le 19/12/2026) :
// à compléter dans docs/mots-cles.md, puis ajouter des villes si besoin (50 maximum).

export type Ville = {
  slug: string;
  nom: string;
  cp: string;
  dep: "44" | "49" | "85";
  zone: "metropole" | "estuaire" | "cote" | "vignoble" | "loire" | "vendee" | "anjou";
  accroche: string;
  texte: string[];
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
};

export const VILLES: Ville[] = [
  {
    slug: "reze", nom: "Rezé", cp: "44400", dep: "44", zone: "metropole",
    accroche: "Juste de l'autre côté de la Loire, Rezé est livrée en priorité.",
    texte: [
      "Des maisons de pêcheurs de Trentemoult aux appartements de la Cité radieuse, on connaît les accès étroits et les étages sans ascenseur de Rezé. On monte le matelas, on installe le sommier et on redescend l'ancien : vous n'avez rien à porter.",
      "Comme on est à deux pas, on peut souvent vous livrer rapidement. Appelez-nous pour choisir votre literie, on vous conseille au téléphone.",
    ],
    faq: [{ q: "Livrez-vous à Rezé ?", a: "Oui, Rezé fait partie de notre zone de livraison prioritaire, avec installation et reprise de l'ancienne literie gratuites." }],
  },
  {
    slug: "saint-herblain", nom: "Saint-Herblain", cp: "44800", dep: "44", zone: "metropole",
    accroche: "À Saint-Herblain, pas besoin de faire le tour des magasins d'Atlantis un samedi.",
    texte: [
      "On vous conseille au téléphone, on vous livre à domicile et on installe tout, du Bourg à la Bernardière en passant par Preux. Vous gagnez du temps, et le prix reste celui de la vente directe.",
      "Votre ancien matelas et votre ancien sommier repartent avec nous : pas de trajet à la déchetterie.",
    ],
    faq: [{ q: "Faut-il venir chercher la literie ?", a: "Non, on livre et on installe chez vous à Saint-Herblain, gratuitement." }],
  },
  {
    slug: "orvault", nom: "Orvault", cp: "44700", dep: "44", zone: "metropole",
    accroche: "À Orvault, on vous évite les allers-retours route de Vannes.",
    texte: [
      "Du Petit-Chantilly au Bourg, on livre votre literie à domicile et on l'installe dans la chambre. Matelas, sommier, oreillers : tout arrive en une seule livraison.",
      "On repart avec votre ancienne literie le jour même, sans supplément.",
    ],
    faq: [{ q: "Combien coûte la livraison à Orvault ?", a: "Rien : la livraison et l'installation sont gratuites à Orvault comme dans tout le rayon de 100 km autour de Nantes." }],
  },
  {
    slug: "saint-sebastien-sur-loire", nom: "Saint-Sébastien-sur-Loire", cp: "44230", dep: "44", zone: "metropole",
    accroche: "Saint-Sébastien-sur-Loire est à quelques minutes de chez nous.",
    texte: [
      "Maison au bord de la Loire ou appartement près du centre : on livre, on monte et on installe votre literie, puis on emporte l'ancienne.",
      "Vous hésitez entre deux matelas ? Appelez-nous, on prend le temps de vous expliquer les différences, sans vous pousser à prendre le plus cher.",
    ],
    faq: [{ q: "Reprenez-vous l'ancien sommier ?", a: "Oui, le matelas et le sommier usagés repartent avec nous, gratuitement." }],
  },
  {
    slug: "vertou", nom: "Vertou", cp: "44120", dep: "44", zone: "vignoble",
    accroche: "Entre la Sèvre et les vignes, Vertou est dans notre zone de livraison gratuite.",
    texte: [
      "Beaucoup de maisons avec étage à Vertou : on porte le matelas jusqu'à la chambre, on installe le sommier et on repart avec l'ancien.",
      "On livre aussi les villages voisins du vignoble : Saint-Fiacre, La Haie-Fouassière, Haute-Goulaine.",
    ],
    faq: [{ q: "Livrez-vous les villages autour de Vertou ?", a: "Oui, tout le vignoble nantais est dans notre rayon de 100 km." }],
  },
  {
    slug: "carquefou", nom: "Carquefou", cp: "44470", dep: "44", zone: "metropole",
    accroche: "Carquefou, au nord-est de Nantes, est livrée sans frais.",
    texte: [
      "On livre et on installe votre literie à domicile, du centre aux quartiers pavillonnaires, et on reprend votre ancien matelas.",
      "Pour un lit d'enfant, une chambre d'amis ou votre propre chambre : dites-nous la taille, on s'occupe du reste.",
    ],
    faq: [{ q: "Livrez-vous les lits une place ?", a: "Oui, on livre toutes les tailles, du 90 × 190 au 180 × 200." }],
  },
  {
    slug: "la-chapelle-sur-erdre", nom: "La Chapelle-sur-Erdre", cp: "44240", dep: "44", zone: "metropole",
    accroche: "Le long de l'Erdre, on livre votre literie jusque dans la chambre.",
    texte: [
      "À La Chapelle-sur-Erdre, on vous livre gratuitement, on installe le matelas et le sommier, et on emporte l'ancienne literie.",
      "On vous appelle avant de passer pour fixer un créneau qui vous arrange.",
    ],
    faq: [{ q: "Puis-je choisir le jour de livraison ?", a: "Oui, on fixe ensemble le jour et le créneau qui vous conviennent." }],
  },
  {
    slug: "bouguenais", nom: "Bouguenais", cp: "44340", dep: "44", zone: "metropole",
    accroche: "Près de l'aéroport Nantes Atlantique, Bouguenais est dans notre zone prioritaire.",
    texte: [
      "Des Couëts à la Neustrie, on livre et on installe votre nouvelle literie, puis on repart avec l'ancienne.",
      "Vous voulez un conseil avant d'acheter ? Un appel suffit : on vous aide à choisir la bonne fermeté.",
    ],
    faq: [{ q: "L'installation est-elle comprise ?", a: "Oui, la livraison et l'installation sont gratuites à Bouguenais." }],
  },
  {
    slug: "sainte-luce-sur-loire", nom: "Sainte-Luce-sur-Loire", cp: "44980", dep: "44", zone: "metropole",
    accroche: "À l'est de Nantes, Sainte-Luce-sur-Loire est livrée gratuitement.",
    texte: [
      "On apporte votre matelas, on monte le sommier, on enlève les emballages et on emporte l'ancienne literie.",
      "Pas de magasin à visiter : on vous conseille au téléphone et on vous livre à domicile.",
    ],
    faq: [{ q: "Les emballages sont-ils repris ?", a: "Oui, on repart avec les emballages et votre ancienne literie." }],
  },
  {
    slug: "coueron", nom: "Couëron", cp: "44220", dep: "44", zone: "estuaire",
    accroche: "Sur l'estuaire, de Couëron bourg à Port-Launay, on livre sans frais.",
    texte: [
      "Matelas, sommier, ensemble complet : on livre et on installe chez vous à Couëron, puis on reprend votre ancienne literie.",
      "Pour une chambre d'ado ou une chambre parentale, dites-nous ce que vous cherchez, on vous propose les modèles adaptés.",
    ],
    faq: [{ q: "Livrez-vous à Couëron ?", a: "Oui, avec installation et reprise de l'ancienne literie gratuites." }],
  },
  {
    slug: "saint-nazaire", nom: "Saint-Nazaire", cp: "44600", dep: "44", zone: "estuaire",
    accroche: "Même à Saint-Nazaire, la livraison et l'installation restent gratuites.",
    texte: [
      "Saint-Nazaire est dans notre rayon de 100 km : on livre votre literie à domicile, du centre-ville à Saint-Marc-sur-Mer, et on reprend l'ancienne.",
      "On regroupe les livraisons vers la presqu'île et l'estuaire : appelez-nous pour connaître la prochaine date de passage.",
    ],
    faq: [{ q: "Y a-t-il un supplément pour Saint-Nazaire ?", a: "Non, la livraison est gratuite jusqu'à 100 km autour de Nantes, Saint-Nazaire compris." }],
  },
  {
    slug: "la-baule-escoublac", nom: "La Baule", cp: "44500", dep: "44", zone: "cote",
    accroche: "Résidence principale ou maison de vacances à La Baule : on livre et on installe.",
    texte: [
      "Beaucoup de nos clients sur la côte équipent une maison de vacances ou une location saisonnière. On livre plusieurs lits en une fois et on repart avec les anciens.",
      "Dites-nous combien de chambres sont à équiper, on vous prépare une proposition complète.",
    ],
    faq: [{ q: "Pouvez-vous équiper plusieurs chambres ?", a: "Oui, on livre et on installe plusieurs literies en une seule fois." }],
  },
  {
    slug: "pornic", nom: "Pornic", cp: "44210", dep: "44", zone: "cote",
    accroche: "Sur la côte de Jade, Pornic est livrée gratuitement.",
    texte: [
      "Maison principale, résidence secondaire ou gîte : on livre votre literie à Pornic, on l'installe et on emporte l'ancienne.",
      "Pour une location saisonnière, on vous conseille des matelas résistants et faciles à protéger.",
    ],
    faq: [{ q: "Livrez-vous les résidences secondaires ?", a: "Oui, il suffit qu'une personne soit présente le jour de la livraison." }],
  },
  {
    slug: "clisson", nom: "Clisson", cp: "44190", dep: "44", zone: "vignoble",
    accroche: "Au cœur du vignoble, Clisson est dans notre zone de livraison.",
    texte: [
      "Dans les vieilles maisons de Clisson, les escaliers sont parfois étroits : on vous dit à l'avance si un sommier d'une pièce passe, ou s'il faut un modèle en deux parties.",
      "Livraison, installation et reprise de l'ancienne literie sont gratuites.",
    ],
    faq: [{ q: "Mon escalier est étroit, le sommier passera-t-il ?", a: "Prévenez-nous : on vous propose si besoin un sommier en deux parties, plus facile à monter." }],
  },
  {
    slug: "ancenis-saint-gereon", nom: "Ancenis-Saint-Géréon", cp: "44150", dep: "44", zone: "loire",
    accroche: "En remontant la Loire, Ancenis-Saint-Géréon est livrée sans frais.",
    texte: [
      "On livre et on installe votre literie à Ancenis et dans les communes voisines, et on repart avec l'ancienne.",
      "Appelez-nous pour connaître le prochain passage dans votre secteur.",
    ],
    faq: [{ q: "Livrez-vous autour d'Ancenis ?", a: "Oui, toutes les communes à 100 km de Nantes sont livrées gratuitement." }],
  },
  {
    slug: "cholet", nom: "Cholet", cp: "49300", dep: "49", zone: "anjou",
    accroche: "Dans le Maine-et-Loire, Cholet fait partie de notre zone de livraison.",
    texte: [
      "On livre votre literie à Cholet et dans le Choletais, on l'installe et on reprend l'ancienne, sans supplément.",
      "Vous voulez comparer deux matelas ? On vous explique les différences au téléphone, simplement.",
    ],
    faq: [{ q: "Livrez-vous dans le Maine-et-Loire ?", a: "Oui, jusqu'à 100 km de Nantes : Cholet et le Choletais sont livrés gratuitement." }],
  },
  {
    slug: "angers", nom: "Angers", cp: "49000", dep: "49", zone: "anjou",
    accroche: "À la limite de notre zone, Angers reste livrée gratuitement.",
    texte: [
      "On regroupe les livraisons vers Angers : on vous livre, on installe votre literie et on repart avec l'ancienne.",
      "Appelez-nous pour connaître la prochaine date de passage et réserver votre créneau.",
    ],
    faq: [{ q: "Livrez-vous à Angers ?", a: "Oui, Angers est dans notre rayon de 100 km autour de Nantes, sans frais de livraison." }],
  },
  {
    slug: "la-roche-sur-yon", nom: "La Roche-sur-Yon", cp: "85000", dep: "85", zone: "vendee",
    accroche: "En Vendée, La Roche-sur-Yon est livrée sans frais.",
    texte: [
      "On livre et on installe votre literie à La Roche-sur-Yon et aux alentours, et on emporte l'ancienne.",
      "On regroupe les tournées en Vendée : appelez-nous pour connaître la prochaine date.",
    ],
    faq: [{ q: "Livrez-vous en Vendée ?", a: "Oui, jusqu'à 100 km de Nantes, dont La Roche-sur-Yon." }],
  },
];
