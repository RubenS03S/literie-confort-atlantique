// Configuration centrale du site Literie Confort Atlantique.
// Toutes les infos de l'entreprise sont ici : une seule source pour tout le site.

import { direHoraires, REGLAGES, schemaHoraires, type Horaires } from "../lib/reglages";

// William change ses horaires lui-même dans /gestion ; sans réglage de sa part, ce sont ceux-ci : du lundi au samedi, de 7 h à 20 h.
const D_ORIGINE: Horaires = { du: 0, au: 5, de: 7, a: 20 };
export const HORAIRES = () => REGLAGES.horaires || D_ORIGINE;

export const SITE = {
  url: "https://www.literie-confort-atlantique.fr",
  nom: "Literie Confort Atlantique",
  nomCourt: "Confort Atlantique",
  slogan: "Le confort au meilleur prix",
  activite: "Matelas, sommiers, oreillers, couettes et accessoires",
  // Le client ne veut pas son nom sur le site : il apparaît seulement dans les mentions légales et les CGV (obligatoire).
  prenom: "William",
  raisonSociale: "William Chasagrande (entrepreneur individuel)",
  responsable: "William Chasagrande", // directeur de la publication : son nom est obligatoire dans les mentions légales
  siren: "434 323 168",
  siret: "43432316800048",
  tvaNonApplicable: true, // TVA non applicable, art. 293 B du CGI
  // ⚠️ Nouveau numéro de William à venir : tant qu'il est vide, les boutons « Appeler » sont masqués.
  telephone: "06 37 25 11 92",
  telephoneLien: "+33637251192",
  email: "contact@literie-confort-atlantique.fr", // redirection OVH vers la boîte de la boutique ; ne jamais supprimer les MX OVH
  // Facebook : c'est un profil, pas une page. Si William crée une vraie page, changer l'adresse ici.
  reseaux: {
    facebook: "https://www.facebook.com/profile.php?id=61598597960475",
    tiktok: "https://www.tiktok.com/@literieconfortatlantique",
  },
  adresse: {
    rue: "Bureau 3, 2 place Jean V",
    codePostal: "44000",
    ville: "Nantes",
    departement: "Loire-Atlantique",
    region: "Pays de la Loire",
    pays: "FR",
  },
  geo: { lat: 47.2112, lng: -1.5664 }, // place Jean V, Nantes (approximatif)
  horaires: direHoraires(HORAIRES()),
  horairesSchema: schemaHoraires(HORAIRES()),
  rayonKm: 100,
  // Paiement en ligne : myPOS Checkout (compte de William). Tant que ce n'est pas branché,
  // la commande part par e-mail et William rappelle le client pour confirmer et faire payer.
  paiementEnLigne: false,
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  ads: {
    id: process.env.NEXT_PUBLIC_ADS_ID || "",
    // une étiquette par action comptée dans Google Ads (lib/mesure.ts)
    commande: process.env.NEXT_PUBLIC_ADS_COMMANDE || "",
    demande: process.env.NEXT_PUBLIC_ADS_DEMANDE || "",
    appel: process.env.NEXT_PUBLIC_ADS_APPEL || "",
  },
  // ⚠️ Les quatre informations qui manquent pour ouvrir. Vides, elles s'affichent en jaune (« À compléter ») sur les pages légales.
  mediateur: "", // médiateur de la consommation : nom, adresse et site. Obligatoire pour vendre aux particuliers.
  immatriculation: "Registre national des entreprises (RNE), n° 434 323 168", // par exemple "RCS Nantes 434 323 168" : c'est écrit sur l'extrait d'immatriculation
  // William, 26/12/2026 : le client paie le retour, sans prix affiché. La loi demande une estimation pour un objet volumineux (docs/avant-ouverture.md).
  retours: "Si vous changez d'avis, le retour est à vos frais. Si le produit a un défaut ou n'est pas celui que vous avez commandé, le retour est gratuit.",
  repMeubles: "", // identifiant unique « éléments d'ameublement » (éco-participation), donné par l'éco-organisme ou le fournisseur
};

// Les 3 engagements de William, repris partout sur le site.
export const ENGAGEMENTS = [
  {
    titre: "Livraison gratuite",
    texte: "Votre literie arrive chez vous sans frais, dans un rayon de 100 km autour de Nantes. On vous appelle pour fixer la date ensemble.",
    lien: "/livraison-installation-gratuite",
  },
  {
    titre: "Installation offerte",
    texte: "On monte le sommier, on pose le matelas, on retire les emballages. Vous n'avez rien à porter ni à jeter.",
    lien: "/livraison-installation-gratuite",
  },
  {
    titre: "Reprise de l'ancienne literie",
    texte: "Votre vieux matelas et votre ancien sommier repartent avec nous le jour de la livraison.",
    lien: "/reprise-ancienne-literie",
  },
  {
    titre: "Satisfait ou remboursé",
    texte: "Nos matelas premier prix s'essaient 15 jours chez vous. Si le confort ne vous convient pas, on vous rembourse.",
    lien: "/garanties-satisfait-ou-rembourse",
  },
  {
    titre: "Matelas fabriqués en France",
    texte: "Nos matelas sont fabriqués en France, par des fabricants qu'on connaît.",
    lien: "/garanties-satisfait-ou-rembourse",
  },
  {
    titre: "Garantie 2 à 10 ans",
    texte: "Les matelas sont garantis de 2 à 5 ans selon la gamme, les sommiers jusqu'à 10 ans, avec un certificat de garantie remis à la livraison.",
    lien: "/garanties-satisfait-ou-rembourse",
  },
];
// Essai : 15 jours, sur les matelas premier prix (William, 21/12/2026). Garantie exacte de chaque modèle : avec ses fiches techniques.
