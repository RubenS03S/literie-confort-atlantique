// Pages villes : une page par commune livrée (adresse /literie-<slug>).
// Chaque page a son propre texte. Mots-clés : « literie <ville> », « matelas <ville> ».
// Volumes relevés avec Haloscan le 21/12/2026 : voir docs/mots-cles.md (Angers, La Roche-sur-Yon,
// Cholet et Challans sont les villes qui cherchent le plus après Nantes).

export type Ville = {
  slug: string;
  nom: string;
  cp: string;
  dep: "35" | "44" | "49" | "85";
  zone: "metropole" | "estuaire" | "cote" | "vignoble" | "loire" | "vendee" | "anjou" | "nord";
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
  nord: "le nord de la Loire-Atlantique",
};

// Villes affichées dans le pied de page (les plus recherchées, cf. docs/mots-cles.md).
export const VILLES_PIED = ["angers", "la-roche-sur-yon", "cholet", "challans", "reze", "saint-herblain", "saint-nazaire", "ancenis-saint-gereon", "basse-goulaine", "les-herbiers", "clisson", "la-baule-escoublac"];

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
      "Vous cherchez un magasin de literie à Cholet ? On fonctionne sans magasin, ce qui nous permet de garder le meilleur prix. On livre votre literie à Cholet et dans le Choletais (Saint-Léger-sous-Cholet, La Séguinière, Mazières-en-Mauges), on l'installe et on reprend l'ancienne, sans supplément.",
      "Vous voulez comparer deux matelas ? On vous explique les différences au téléphone, simplement.",
    ],
    faq: [{ q: "Livrez-vous dans le Maine-et-Loire ?", a: "Oui, jusqu'à 100 km de Nantes : Cholet et le Choletais sont livrés gratuitement." }],
  },
  {
    slug: "angers", nom: "Angers", cp: "49000", dep: "49", zone: "anjou",
    accroche: "À la limite de notre zone, Angers reste livrée gratuitement.",
    texte: [
      "Angers compte plusieurs grands magasins de literie, à Beaucouzé ou vers l'Atoll. Avec nous, pas de samedi perdu dans les zones commerciales : on vous conseille au téléphone, on livre votre matelas et votre sommier à domicile et on les installe.",
      "On regroupe les livraisons vers Angers et ses communes (Avrillé, Les Ponts-de-Cé, Trélazé, Saint-Barthélemy-d'Anjou) : on vous livre, on installe votre literie et on repart avec l'ancienne.",
      "Appelez-nous pour connaître la prochaine date de passage et réserver votre créneau.",
    ],
    faq: [{ q: "Livrez-vous à Angers ?", a: "Oui, Angers est dans notre rayon de 100 km autour de Nantes, sans frais de livraison." }],
  },
  {
    slug: "la-roche-sur-yon", nom: "La Roche-sur-Yon", cp: "85000", dep: "85", zone: "vendee",
    accroche: "En Vendée, La Roche-sur-Yon est livrée sans frais.",
    texte: [
      "À La Roche-sur-Yon, on vous évite le tour des magasins de literie : on vous conseille au téléphone, puis on livre et on installe votre matelas et votre sommier à domicile. L'ancienne literie repart avec nous.",
      "On livre aussi La Ferrière, Mouilleron-le-Captif, Aubigny-Les Clouzeaux et Venansault.",
      "On regroupe les tournées en Vendée : appelez-nous pour connaître la prochaine date.",
    ],
    faq: [{ q: "Livrez-vous en Vendée ?", a: "Oui, jusqu'à 100 km de Nantes, dont La Roche-sur-Yon." }],
  },
  {
    slug: "challans", nom: "Challans", cp: "85300", dep: "85", zone: "vendee",
    accroche: "À Challans, on vous livre votre literie sans passer par les magasins de la zone commerciale.",
    texte: [
      "Beaucoup de Challandais cherchent un magasin de literie près de chez eux. Avec nous, le magasin vient à vous : on vous conseille au téléphone, on livre votre matelas et votre sommier à domicile et on les installe dans la chambre.",
      "Maison de plain-pied dans le bocage ou appartement en centre-ville, on porte tout et on repart avec votre ancienne literie, sans supplément.",
      "On livre aussi le Marais breton vendéen autour de Challans : Saint-Gervais, Sallertaine, Soullans, Bois-de-Céné.",
    ],
    faq: [
      { q: "Livrez-vous à Challans ?", a: "Oui, Challans est dans notre zone : livraison, installation et reprise de l'ancienne literie sont gratuites." },
      { q: "Peut-on voir le matelas avant d'acheter ?", a: "On n'a pas de magasin, c'est ce qui nous permet de garder des prix bas. On vous décrit chaque modèle en détail au téléphone et on vous aide à choisir le bon soutien." },
    ],
  },
  {
    slug: "basse-goulaine", nom: "Basse-Goulaine", cp: "44115", dep: "44", zone: "vignoble",
    accroche: "À Basse-Goulaine, inutile de faire le tour de la zone commerciale pour trouver un matelas.",
    texte: [
      "On vous livre votre literie à domicile, du bourg aux bords de Loire, et on l'installe dans la chambre. Votre ancien matelas et votre ancien sommier repartent avec nous.",
      "On livre aussi Haute-Goulaine, Saint-Julien-de-Concelles et Le Loroux-Bottereau.",
    ],
    faq: [{ q: "Livrez-vous à Basse-Goulaine et Haute-Goulaine ?", a: "Oui, les deux communes sont livrées gratuitement, avec installation et reprise de l'ancienne literie." }],
  },
  {
    slug: "thouare-sur-loire", nom: "Thouaré-sur-Loire", cp: "44470", dep: "44", zone: "metropole",
    accroche: "Thouaré-sur-Loire est à un quart d'heure de chez nous.",
    texte: [
      "On livre votre matelas, votre sommier et vos oreillers en une seule fois, on monte tout à l'étage et on installe le lit.",
      "L'ancienne literie repart avec nous le jour de la livraison, sans frais.",
    ],
    faq: [{ q: "Combien de temps pour être livré à Thouaré ?", a: "Appelez-nous : selon le modèle choisi et nos tournées, on vous donne une date précise." }],
  },
  {
    slug: "treillieres", nom: "Treillières", cp: "44119", dep: "44", zone: "metropole",
    accroche: "Au nord de Nantes, Treillières est livrée gratuitement.",
    texte: [
      "Maisons récentes, longères rénovées : on livre et on installe votre literie, même pour une chambre à l'étage.",
      "On livre aussi Grandchamp-des-Fontaines et Héric. Votre ancien matelas repart avec nous.",
    ],
    faq: [{ q: "Livrez-vous Grandchamp-des-Fontaines ?", a: "Oui, comme toutes les communes autour de Treillières." }],
  },
  {
    slug: "sautron", nom: "Sautron", cp: "44880", dep: "44", zone: "metropole",
    accroche: "À Sautron, votre literie arrive chez vous, installée et prête à dormir.",
    texte: [
      "On vous conseille au téléphone, on livre et on monte le lit dans la chambre. Pas de carton à jeter : on emporte les emballages et l'ancienne literie.",
      "On passe aussi à Orvault, Couëron et Vigneux-de-Bretagne.",
    ],
    faq: [{ q: "Remportez-vous les emballages ?", a: "Oui, on repart avec les cartons, les plastiques et votre ancienne literie." }],
  },
  {
    slug: "les-sorinieres", nom: "Les Sorinières", cp: "44840", dep: "44", zone: "metropole",
    accroche: "Aux Sorinières, au sud de Nantes, la livraison est offerte.",
    texte: [
      "On livre et on installe votre matelas et votre sommier, et on reprend l'ancienne literie. Vous n'avez rien à porter.",
      "On livre aussi Pont-Saint-Martin, Vertou et Rezé dans la même tournée.",
    ],
    faq: [{ q: "Installez-vous le lit ?", a: "Oui, on monte le sommier, on pose le matelas et on vérifie que tout est en place avant de partir." }],
  },
  {
    slug: "bouaye", nom: "Bouaye", cp: "44830", dep: "44", zone: "estuaire",
    accroche: "Près du lac de Grand-Lieu, Bouaye est livrée sans frais.",
    texte: [
      "On livre votre literie à Bouaye et dans les communes voisines : Saint-Aignan-Grandlieu, Brains, Saint-Léger-les-Vignes.",
      "Installation dans la chambre et reprise de l'ancienne literie comprises.",
    ],
    faq: [{ q: "Livrez-vous les communes autour du lac de Grand-Lieu ?", a: "Oui, elles sont toutes dans notre rayon de 100 km." }],
  },
  {
    slug: "saint-philbert-de-grand-lieu", nom: "Saint-Philbert-de-Grand-Lieu", cp: "44310", dep: "44", zone: "vignoble",
    accroche: "Saint-Philbert-de-Grand-Lieu est dans notre zone de livraison gratuite.",
    texte: [
      "On livre et on installe votre matelas et votre sommier, puis on emporte l'ancienne literie.",
      "On regroupe les livraisons du sud du lac : appelez-nous pour connaître le prochain passage.",
    ],
    faq: [{ q: "Faut-il être présent à la livraison ?", a: "Oui, on convient ensemble d'un créneau pour livrer et installer votre literie." }],
  },
  {
    slug: "guerande", nom: "Guérande", cp: "44350", dep: "44", zone: "cote",
    accroche: "De la cité médiévale aux marais salants, on livre votre literie à Guérande.",
    texte: [
      "Maison principale ou résidence secondaire, on livre et on installe votre literie, et on repart avec l'ancienne.",
      "Pour équiper plusieurs chambres d'une location saisonnière, demandez-nous : on livre tout en une fois.",
    ],
    faq: [{ q: "Pouvez-vous équiper une location saisonnière ?", a: "Oui, on livre plusieurs matelas et sommiers en une seule tournée, installés dans chaque chambre." }],
  },
  {
    slug: "pornichet", nom: "Pornichet", cp: "44380", dep: "44", zone: "cote",
    accroche: "Entre La Baule et Saint-Nazaire, Pornichet est livrée gratuitement.",
    texte: [
      "Appartement face à la mer ou maison en retrait, on monte votre literie et on l'installe, même sans ascenseur.",
      "Avant la saison, pensez à renouveler la literie de vos chambres d'amis : on reprend les anciens matelas.",
    ],
    faq: [{ q: "Livrez-vous en appartement sans ascenseur ?", a: "Oui, on monte la literie dans les étages, c'est compris dans la livraison gratuite." }],
  },
  {
    slug: "saint-brevin-les-pins", nom: "Saint-Brevin-les-Pins", cp: "44250", dep: "44", zone: "cote",
    accroche: "De l'autre côté du pont de Saint-Nazaire, Saint-Brevin-les-Pins est livrée sans frais.",
    texte: [
      "On livre et on installe votre literie, du centre aux quartiers sous les pins, et on emporte l'ancienne.",
      "On passe aussi à Saint-Michel-Chef-Chef, Paimbœuf et Corsept.",
    ],
    faq: [{ q: "Livrez-vous le pays de Retz ?", a: "Oui, de Saint-Brevin à Pornic et Machecoul, tout le pays de Retz est livré gratuitement." }],
  },
  {
    slug: "savenay", nom: "Savenay", cp: "44260", dep: "44", zone: "estuaire",
    accroche: "Entre Nantes et Saint-Nazaire, Savenay est sur notre route.",
    texte: [
      "On livre votre literie à Savenay et autour (Malville, Prinquiau, Bouée), on l'installe et on reprend l'ancienne.",
      "Appelez-nous pour choisir votre matelas : on prend le temps de vous conseiller.",
    ],
    faq: [{ q: "Combien coûte la livraison à Savenay ?", a: "Rien : livraison, installation et reprise sont gratuites." }],
  },
  {
    slug: "pontchateau", nom: "Pontchâteau", cp: "44160", dep: "44", zone: "nord",
    accroche: "Aux portes de la Brière, Pontchâteau est livrée gratuitement.",
    texte: [
      "On livre et on installe votre literie à Pontchâteau, Sainte-Reine-de-Bretagne et Crossac, et on repart avec l'ancienne.",
      "Un lit d'enfant, une chambre d'amis ou votre chambre : dites-nous les tailles, on s'occupe du reste.",
    ],
    faq: [{ q: "Livrez-vous en Brière ?", a: "Oui, toutes les communes de la Brière sont dans notre zone." }],
  },
  {
    slug: "blain", nom: "Blain", cp: "44130", dep: "44", zone: "nord",
    accroche: "Au bord du canal de Nantes à Brest, Blain est livrée sans frais.",
    texte: [
      "On vous livre votre matelas et votre sommier à domicile, on les installe et on repart avec l'ancienne literie.",
      "On passe aussi à Bouvron, Le Gâvre et Saint-Omer-de-Blain.",
    ],
    faq: [{ q: "Livrez-vous à la campagne autour de Blain ?", a: "Oui, même les maisons isolées : la livraison est gratuite partout dans notre rayon." }],
  },
  {
    slug: "nort-sur-erdre", nom: "Nort-sur-Erdre", cp: "44390", dep: "44", zone: "nord",
    accroche: "Le long de l'Erdre, Nort-sur-Erdre est dans notre zone de livraison.",
    texte: [
      "On livre et on installe votre literie, puis on emporte l'ancienne. Vous n'avez ni à vous déplacer ni à porter.",
      "On livre aussi Petit-Mars, Les Touches et Casson.",
    ],
    faq: [{ q: "Livrez-vous à Petit-Mars et Casson ?", a: "Oui, toutes les communes autour de Nort-sur-Erdre sont livrées gratuitement." }],
  },
  {
    slug: "chateaubriant", nom: "Châteaubriant", cp: "44110", dep: "44", zone: "nord",
    accroche: "Au nord du département, Châteaubriant est livrée gratuitement.",
    texte: [
      "À Châteaubriant, le choix en literie est vite fait le tour. On vous propose des matelas et sommiers au meilleur prix, livrés et installés chez vous.",
      "On regroupe les tournées vers Châteaubriant : appelez-nous pour connaître la prochaine date et réserver votre créneau. L'ancienne literie repart avec nous.",
    ],
    faq: [{ q: "Livrez-vous dans le Castelbriantais ?", a: "Oui, Châteaubriant et les communes autour sont dans notre rayon de 100 km." }],
  },
  {
    slug: "redon", nom: "Redon", cp: "35600", dep: "35", zone: "nord",
    accroche: "À la croisée de trois départements, Redon est livrée sans frais.",
    texte: [
      "On livre votre literie à Redon, Saint-Nicolas-de-Redon et dans le pays de Redon, on l'installe et on reprend l'ancienne.",
      "Pas besoin d'aller jusqu'à Nantes ou Vannes pour trouver un matelas au bon prix : on vous l'apporte.",
    ],
    faq: [{ q: "Livrez-vous en Ille-et-Vilaine et dans le Morbihan ?", a: "Oui, autour de Redon, dans la limite de 100 km de Nantes." }],
  },
  {
    slug: "vallet", nom: "Vallet", cp: "44330", dep: "44", zone: "vignoble",
    accroche: "Au cœur du vignoble, Vallet est livrée gratuitement.",
    texte: [
      "On livre et on installe votre matelas et votre sommier, puis on emporte l'ancienne literie.",
      "On passe aussi au Pallet, à Mouzillon et à La Chapelle-Heulin.",
    ],
    faq: [{ q: "Reprenez-vous l'ancien matelas à Vallet ?", a: "Oui, gratuitement, le jour de la livraison." }],
  },
  {
    slug: "le-loroux-bottereau", nom: "Le Loroux-Bottereau", cp: "44430", dep: "44", zone: "vignoble",
    accroche: "Le Loroux-Bottereau est dans notre zone de livraison gratuite.",
    texte: [
      "On vous conseille au téléphone, on livre et on installe votre literie dans la chambre, puis on repart avec l'ancienne.",
      "On livre aussi La Remaudière, Saint-Julien-de-Concelles et Divatte-sur-Loire.",
    ],
    faq: [{ q: "Comment commander depuis Le Loroux-Bottereau ?", a: "En ligne sur le site ou par téléphone : on vous rappelle pour fixer la livraison." }],
  },
  {
    slug: "machecoul", nom: "Machecoul-Saint-Même", cp: "44270", dep: "44", zone: "vendee",
    accroche: "Aux portes du marais breton, Machecoul est livrée sans frais.",
    texte: [
      "On livre et on installe votre literie à Machecoul-Saint-Même et autour, et on emporte l'ancienne.",
      "On passe aussi à Bourgneuf-en-Retz, Paulx et Legé.",
    ],
    faq: [{ q: "Livrez-vous à Legé et Bourgneuf ?", a: "Oui, toutes ces communes sont dans notre rayon de 100 km." }],
  },
  {
    slug: "montaigu-vendee", nom: "Montaigu-Vendée", cp: "85600", dep: "85", zone: "vendee",
    accroche: "À Montaigu-Vendée, on vous livre votre literie, installée et prête.",
    texte: [
      "Matelas, sommiers, oreillers : on livre tout en une fois à Montaigu, Boufféré, Saint-Georges-de-Montaigu et alentour, et on installe le lit.",
      "Votre ancienne literie repart avec nous, sans frais.",
    ],
    faq: [{ q: "Livrez-vous les communes de Terres de Montaigu ?", a: "Oui, toutes, avec installation et reprise gratuites." }],
  },
  {
    slug: "les-herbiers", nom: "Les Herbiers", cp: "85500", dep: "85", zone: "vendee",
    accroche: "Dans le haut bocage vendéen, Les Herbiers est livrée gratuitement.",
    texte: [
      "On vous livre votre matelas et votre sommier à domicile, on les installe et on reprend l'ancienne literie. Pas de trajet en magasin.",
      "On regroupe les tournées vers Les Herbiers : appelez-nous pour connaître la prochaine date.",
    ],
    faq: [{ q: "Livrez-vous jusqu'aux Herbiers ?", a: "Oui, Les Herbiers est dans notre zone de 100 km autour de Nantes." }],
  },
  {
    slug: "saint-jean-de-monts", nom: "Saint-Jean-de-Monts", cp: "85160", dep: "85", zone: "vendee",
    accroche: "Sur la côte vendéenne, Saint-Jean-de-Monts est livrée gratuitement.",
    texte: [
      "Résidence principale, résidence secondaire ou location de vacances : on livre et on installe votre literie, et on emporte l'ancienne.",
      "Avant l'été, équipez toutes vos chambres en une seule livraison.",
    ],
    faq: [{ q: "Livrez-vous les résidences secondaires ?", a: "Oui, il suffit qu'une personne soit présente pour nous ouvrir." }],
  },
  {
    slug: "saint-gilles-croix-de-vie", nom: "Saint-Gilles-Croix-de-Vie", cp: "85800", dep: "85", zone: "vendee",
    accroche: "Saint-Gilles-Croix-de-Vie est dans notre zone de livraison.",
    texte: [
      "On livre et on installe votre literie, du port aux quartiers résidentiels, et on reprend l'ancienne.",
      "On passe aussi à Saint-Hilaire-de-Riez et Givrand.",
    ],
    faq: [{ q: "Livrez-vous Saint-Hilaire-de-Riez ?", a: "Oui, avec installation et reprise gratuites." }],
  },
  {
    slug: "les-sables-d-olonne", nom: "Les Sables-d'Olonne", cp: "85100", dep: "85", zone: "vendee",
    accroche: "À la limite de notre zone, Les Sables-d'Olonne restent livrés gratuitement.",
    texte: [
      "Vous cherchez un magasin de literie aux Sables-d'Olonne ? Avec nous, pas besoin de magasin : on vous conseille au téléphone, on livre votre literie à domicile et on l'installe.",
      "On regroupe les livraisons sur la côte : appelez-nous pour connaître la prochaine tournée. L'ancienne literie repart avec nous.",
    ],
    faq: [{ q: "Livrez-vous aux Sables-d'Olonne ?", a: "Oui, à la limite de nos 100 km, sans frais de livraison." }],
  },
  {
    slug: "beaupreau-en-mauges", nom: "Beaupréau-en-Mauges", cp: "49600", dep: "49", zone: "anjou",
    accroche: "Dans les Mauges, Beaupréau est livrée sans frais.",
    texte: [
      "On livre et on installe votre literie à Beaupréau, Jallais, Le Pin-en-Mauges et alentour, et on emporte l'ancienne.",
      "On vous conseille au téléphone pour trouver le bon matelas, sans vous pousser à prendre le plus cher.",
    ],
    faq: [{ q: "Livrez-vous dans les Mauges ?", a: "Oui, toutes les communes des Mauges sont dans notre rayon." }],
  },
  {
    slug: "chemille-en-anjou", nom: "Chemillé-en-Anjou", cp: "49120", dep: "49", zone: "anjou",
    accroche: "Entre Cholet et Angers, Chemillé-en-Anjou est livrée gratuitement.",
    texte: [
      "On livre votre literie à domicile, on l'installe et on reprend l'ancienne, sans supplément.",
      "On passe régulièrement sur la route d'Angers : appelez-nous pour connaître la prochaine date.",
    ],
    faq: [{ q: "Livrez-vous entre Cholet et Angers ?", a: "Oui, Chemillé et les communes voisines sont dans notre zone." }],
  },
];
