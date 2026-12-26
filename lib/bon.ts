// La commande et son bon : ce qu'il y a dedans, et le PDF au nom de la maison (deux pages : le bon, et le formulaire de rétractation demandé par la loi).
// Partagé par le site, les e-mails, le suivi et la page de gestion.
import { SITE } from "../data/site";
import { code39 } from "./code39";
import { BLANC, ENCRE, GRIS, NUIT, OR, PALE, Pdf, ROUGE, TAMPON, TRAIT, ajuste, largeur, lignes as couper } from "./pdf";

export type LigneBon = {
  slug?: string;
  nom: string;
  dim: string;
  qte: number;
  prix: number;
  /** éco-participation comprise dans le prix, par article */ eco?: number;
  exemple?: boolean;
};
export type Etat = "attente" | "recue" | "payee" | "jour" | "livree" | "annulee";
export type Commande = {
  n: string;
  /** date de la commande */ le: string;
  etat: Etat;
  nom: string;
  telephone: string;
  email: string;
  adresse: string;
  cp: string;
  ville: string;
  etage?: string;
  ascenseur?: string;
  /** les jours de la semaine où le client est chez lui, en général (vide : tous). Ce n'est pas une date. */ jours: string[];
  moments: string[];
  reprise: boolean;
  detail?: string;
  lignes: LigneBon[];
  total: number;
  /** date du paiement par carte */ paye?: string;
  /** la vraie date, fixée au téléphone par la maison */ livraison?: { jour: string; creneau: string };
  livree?: string;
  /** sur l'appareil du client seulement : l'e-mail de confirmation n'est pas parti */ sansMail?: boolean;
};
export const ETATS: Record<Etat, string> = {
  attente: "Paiement en cours",
  recue: "Commande reçue",
  payee: "Commande payée",
  jour: "Date fixée",
  livree: "Livrée",
  annulee: "Annulée",
};

const NB = "\u00a0";
export const eur = (x: number) => {
  const [e, d] = x.toFixed(2).split(".");
  return `${e.replace(/\B(?=(\d{3})+$)/g, NB)}${d === "00" ? "" : "," + d}${NB}€`;
};
// Les dates sont calculées à la main, à l'heure de Paris : les outils du navigateur pour ça sont lents au premier appel, et le serveur n'a que 10 ms.
const MOIS = "janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split(" "),
  COURT = "JANV. FÉVR. MARS AVRIL MAI JUIN JUIL. AOÛT SEPT. OCT. NOV. DÉC.".split(" "),
  JOURS = "dimanche lundi mardi mercredi jeudi vendredi samedi".split(" ");
const bascule = (a: number, m: number) => {
  const d = new Date(Date.UTC(a, m + 1, 0));
  return Date.UTC(a, m, d.getUTCDate() - d.getUTCDay(), 1);
}; // dernier dimanche de mars ou d'octobre, 1 h UTC
/** La date à l'heure de Paris, à lire avec getUTC… */
export const paris = (iso: string) => {
  const t = Date.parse(iso.length === 10 ? iso + "T12:00:00Z" : iso),
    a = new Date(t).getUTCFullYear();
  return new Date(t + (t >= bascule(a, 2) && t < bascule(a, 9) ? 2 : 1) * 36e5);
};
const premier = (d: Date) => (d.getUTCDate() === 1 ? "1er" : String(d.getUTCDate()));
/** 23 décembre 2026 */
export const dateLongue = (iso: string) => {
  const d = paris(iso);
  return `${premier(d)} ${MOIS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};
/** mardi 12 janvier */
export const dateJour = (iso: string) => {
  const d = paris(iso);
  return `${JOURS[d.getUTCDay()]} ${premier(d)} ${MOIS[d.getUTCMonth()]}`;
};
/** 23 DÉC. 2026, pour le cachet */
export const dateTampon = (iso: string) => {
  const d = paris(iso);
  return `${d.getUTCDate()} ${COURT[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};
/** mar. 12 janv. : pour les boutons */
export const dateCourte = (iso: string) => {
  const d = paris(iso);
  return `${JOURS[d.getUTCDay()].slice(0, 3)}. ${premier(d)} ${COURT[d.getUTCMonth()].toLowerCase()}`;
};
export const liste = (l: string[]) => (l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} ou ${l[l.length - 1]}`);
export const enCm = (d: string) => (/^\d/.test(d) ? `${d.replace(/ × /, `${NB}×${NB}`)}${NB}cm` : d);
/** Les jours où l'on livre. */
export const SEMAINE = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
export const MOMENTS = ["matin", "après-midi", "soir"];
/** Quand le client est chez lui, en général : « le mardi ou le jeudi, le matin ». */
export function disponible(c: { jours: string[]; moments: string[] }) {
  const n = c.jours.length,
    le = (l: string[]) => l.map((x) => `le ${x}`),
    autres = SEMAINE.filter((x) => !c.jours.includes(x)),
    j = !n || n === 6 ? "tous les jours" : n > 3 ? `tous les jours sauf ${le(autres).join(" et ")}` : n === 3 ? liste(c.jours) : le(c.jours).join(" ou "),
    m = c.moments.length && c.moments.length < 3 ? liste(c.moments.map((x) => (x === "après-midi" ? "l'après-midi" : `le ${x}`))) : "";
  return m ? `${j}, ${m}` : j;
}
/** Jour férié en France, le dimanche de Pâques calculé pour l'année. */
export function ferie(iso: string) {
  const [a, m, j] = iso.split("-").map(Number);
  if (["1-1", "1-5", "8-5", "14-7", "15-8", "1-11", "11-11", "25-12"].includes(`${j}-${m}`)) return true;
  const c = a % 19,
    s = Math.floor(a / 100),
    r = a % 100,
    h = (19 * c + s - Math.floor(s / 4) - Math.floor((s - Math.floor((s + 8) / 25) + 1) / 3) + 15) % 30,
    l = (32 + 2 * (s % 4) + 2 * Math.floor(r / 4) - h - (r % 4)) % 7,
    n = h + l - 7 * Math.floor((c + 11 * h + 22 * l) / 451) + 114;
  return [1, 39, 50].includes((Date.UTC(a, m - 1, j) - Date.UTC(a, Math.floor(n / 31) - 1, (n % 31) + 1)) / 864e5); // lundi de Pâques, Ascension, lundi de Pentecôte
}
/** Les prochaines dates qui tombent un jour où le client est chez lui, sans les jours fériés : la maison en choisit une avec lui, au téléphone. */
export function prochaines(c: { jours: string[] }, nb = 6) {
  const r: string[] = [];
  for (let i = 1; r.length < nb && i < 60; i++) {
    const x = new Date(Date.now() + i * 864e5).toISOString().slice(0, 10),
      j = JOURS[paris(x).getUTCDay()];
    if (SEMAINE.includes(j) && (!c.jours.length || c.jours.includes(j)) && !ferie(x)) r.push(x);
  }
  return r;
}
/** Au plus tard 30 jours après la commande (conditions de vente). */
export const auPlusTard = (c: { le: string }) => new Date(Date.parse(c.le) + 30 * 864e5).toISOString().slice(0, 10);
/** Ce que le client a dit pour la livraison, en phrases courtes. `maison` : c'est la boutique qui lit, pas le client. */
export function souhaits(c: Commande, maison = false): [string, string][] {
  const r: [string, string][] = [];
  if (c.livraison) r.push(["Date fixée", `${dateJour(c.livraison.jour)}, ${c.livraison.creneau}`]);
  else r.push(["Disponible", disponible(c)], ["Date", "à fixer ensemble"]);
  if (c.etage)
    r.push(["Étage", c.etage + (c.etage !== "Rez-de-chaussée" && c.ascenseur ? (c.ascenseur === "oui" ? ", avec ascenseur" : ", sans ascenseur") : "")]);
  r.push(["Ancienne literie", c.reprise ? (maison ? "à reprendre" : "on la reprend") : maison ? "le client la garde" : "vous la gardez"]);
  return r;
}
export const nomFichier = (c: Commande) => `Bon de commande ${c.n} - ${SITE.nom}.pdf`;
/** Numéro court, facile à dire au téléphone : l'année, le mois et le jour, puis 4 chiffres. */
export const numeroNeuf = (d = new Date()) =>
  `LCA-${paris(d.toISOString()).toISOString().slice(2, 10).replace(/-/g, "")}-${String((crypto.getRandomValues(new Uint32Array(1))[0] % 9000) + 1000)}`;

const adr = SITE.adresse,
  LEGAL = `${SITE.nom}, ${SITE.raisonSociale}, SIRET ${SITE.siret.replace(/(\d{3})(\d{3})(\d{3})(\d{5})/, "$1 $2 $3 $4")}, ${adr.rue}, ${adr.codePostal} ${adr.ville}`,
  WEB = SITE.url.replace("https://", "");

/** La fin du PDF, à coller derrière public/bon/bon.bin (voir assembler dans lib/pdf.ts). */
export function bonPdf(c: Commande): Uint8Array {
  const d = new Pdf(`Bon de commande ${c.n}`),
    G = 40,
    D = 555,
    L = D - G;
  d.page();
  // en-tête de la maison
  d.rect(0, 0, 596, 7, { fond: NUIT })
    .rect(0, 7, 596, 1.6, { fond: OR })
    .image("logo", G - 3, 27, 156, 74.3);
  d.texte(D, 57, "Bon de commande", 27, { p: "titre", c: NUIT, al: "d" })
    .texte(D, 80, `N° ${c.n}`, 15, { p: "num", c: ROUGE, al: "d" })
    .texte(D, 97, `${adr.ville}, le ${dateLongue(c.le)}`, 9.6, { al: "d" });
  const inf = [`${adr.rue}, ${adr.codePostal} ${adr.ville}`, SITE.telephone, WEB];
  let x = G;
  inf.forEach((t, i) => {
    d.texte(x, 120, t, 9.2, { p: i === 1 ? "fort" : "corps", c: i === 1 ? NUIT : GRIS });
    x += largeur(t, i === 1 ? "fort" : "corps", 9.2) + 11;
    if (i < 2) d.ligne(x, 112, x, 122, { c: TRAIT, ep: 0.8 });
    x += 11;
  });
  d.ligne(G, 131, D, 131, { ep: 1 });
  // le client, la livraison
  const boite = (bx: number, titre: string) => {
    d.rect(bx, 151, 251, 100, { trait: NUIT, r: 5 });
    const l = largeur(titre, "fort", 9) + 16;
    d.rect(bx + 11, 143.5, l, 15, { fond: NUIT, r: 4 }).texte(bx + 19, 154.2, titre, 9, { p: "fort", c: BLANC });
  };
  boite(G, "Client et adresse de livraison");
  boite(304, "Livraison");
  let y = 177;
  d.texte(G + 13, y, c.nom, ajuste(c.nom, "fort", 11.8, 226), { p: "fort" });
  y = d.bloc(G + 13, y + 15, c.adresse, 10.2, 226, { nb: 2, inter: 13.4 });
  d.texte(G + 13, y, `${c.cp} ${c.ville}`, 10.2, { p: "fort" }).texte(G + 13, y + 15, c.telephone, 9.6, { p: "fort", c: NUIT });
  if (c.email) {
    const x0 = G + 13 + largeur(c.telephone, "fort", 9.6) + 10;
    d.texte(x0, y + 15, c.email, ajuste(c.email, "corps", 9.4, 278 - x0, 5.5), { c: GRIS });
  }
  y = 176;
  const S = souhaits(c);
  for (const [t, v] of S) {
    d.texte(317, y, t, 9.2, { c: GRIS });
    y = d.bloc(400, y, v, 10, 144, { p: "fort", nb: 2, inter: 12.4 }) + 3;
  }
  if (c.detail && y < 244) d.bloc(317, y, c.detail, 8.6, 228, { nb: Math.max(1, Math.floor((250 - y) / 11)), inter: 11 });
  // les articles
  const T0 = 269,
    nb = c.lignes.length,
    long = nb > 12,
    h = Math.min(27, (long ? 232 : 166) / nb),
    t = h > 20 ? 10.6 : h > 15 ? 9.6 : h > 12.5 ? 8.8 : 8,
    col = { t: 316, q: 412, u: 482, m: D - 10 };
  d.rect(G, T0, L, 22, { fond: NUIT });
  const tete = { p: "fort" as const, c: BLANC };
  d.texte(G + 11, T0 + 14.4, "Désignation", 9.2, tete)
    .texte(col.t, T0 + 14.4, "Taille ou couleur", 9.2, tete)
    .texte(col.q, T0 + 14.4, "Qté", 9.2, { ...tete, al: "m" })
    .texte(col.u, T0 + 14.4, "Prix", 9.2, { ...tete, al: "d" })
    .texte(col.m, T0 + 14.4, "Montant", 9.2, { ...tete, al: "d" });
  y = T0 + 22;
  c.lignes.forEach((l, i) => {
    const b = y + h / 2 + t * 0.35;
    if (i) d.ligne(G, y, D, y, { c: TRAIT, ep: 0.6 });
    d.texte(G + 11, b, couper(l.nom, "fort", t, 258, 1)[0], t, { p: "fort" })
      .texte(col.t, b, enCm(l.dim), t)
      .texte(col.q, b, String(l.qte), t, { al: "m" })
      .texte(col.u, b, eur(l.prix), t, { al: "d" })
      .texte(col.m, b, eur(l.prix * l.qte), t, { p: "fort", al: "d" });
    y += h;
  });
  const assis = c.lignes.every((l) => /fauteuil/i.test(l.nom)),
    serv = [
      (assis ? "Livraison chez vous, installation et branchement" : "Livraison dans la chambre, montage du lit") +
        (c.reprise ? ", reprise de l'ancienne literie" : ""),
      "Offert",
    ];
  d.rect(G, y, L, 23, { fond: PALE })
    .texte(G + 11, y + 14.8, serv[0], 9.8)
    .texte(col.m, y + 14.8, serv[1], 9.8, { p: "fort", c: NUIT, al: "d" });
  y += 23;
  d.rect(G, T0, L, y - T0, { trait: NUIT, ep: 0.9 });
  // le total, le paiement, le cachet
  const eco = c.lignes.reduce((s, l) => s + (l.eco || 0) * l.qte, 0),
    yt = y + 14;
  d.rect(346, yt, 209, 48, { trait: NUIT, r: 5, ep: 1.1 })
    .texte(358, yt + 29, "Total TTC", 11.5, { p: "fort", c: NUIT })
    .texte(545, yt + 33, eur(c.total), 25, { p: "titre", c: NUIT, al: "d" });
  y = yt + 61;
  if (eco) {
    d.texte(D, y, `dont ${eur(eco)} d'éco-participation`, 8.4, { c: GRIS, al: "d" });
    y += 11;
  }
  if (SITE.tvaNonApplicable) d.texte(D, y, "TVA non applicable, article 293 B du CGI", 8.4, { c: GRIS, al: "d" });
  if (c.paye) d.texte(G, yt + 16, "Payé par carte bancaire", 11.5, { p: "fort", c: NUIT }).texte(G, yt + 31, `le ${dateLongue(c.paye)}`, 10);
  else {
    d.texte(G, yt + 16, "À régler par carte bancaire", 11.5, { p: "fort", c: NUIT });
    d.bloc(G, yt + 31, "On vous appelle pour confirmer la commande et le paiement.", 9.4, 150, { inter: 12.4 });
  }
  const cx = 276,
    cy = yt + 34,
    R = 53,
    a = -11;
  d.image("cachet", cx - R, cy - R, 2 * R, 2 * R, -a, true);
  const ar = (a * Math.PI) / 180,
    m = (dy: number, s: string, tt: number, p: "titre" | "fort") =>
      d.texte(cx - Math.sin(ar) * dy, cy + Math.cos(ar) * dy, s, tt, { p, c: TAMPON, al: "m", rot: -a, op: true });
  if (c.paye) {
    m(3, "PAYÉ", 17, "titre");
    m(15, dateTampon(c.paye), 7.6, "fort");
  } else {
    m(-4, "REÇU LE", 8.4, "fort");
    m(8, dateTampon(c.le), 8.6, "titre");
  }
  // ce que le client garde en tête
  const yc = 588,
    bl = (bx: number, ti: string, tx: string) => {
      d.texte(bx, yc, ti, 9.6, { p: "fort", c: NUIT });
      d.bloc(bx, yc + 13.5, tx, 8.5, 158, { inter: 11.3, nb: 5 });
    };
  if (!long) {
    bl(
      G,
      c.livraison ? "Le jour de la livraison" : "La date de livraison",
      c.livraison
        ? `Rendez-vous le ${dateJour(c.livraison.jour)}, ${c.livraison.creneau}. On vous appelle avant de partir.`
        : "On vous appelle pour fixer la date avec vous. C'est au plus tard 30 jours après la commande.",
    );
    bl(
      219,
      "Vous changez d'avis ?",
      `Vous avez 14 jours après la livraison, même si le matelas est déballé. Le retour est à vos frais : ${WEB}/retractation, ou le formulaire de la page 2.`,
    );
    bl(398, "Vos garanties", "Garantie légale de conformité de 2 ans sur tous nos produits. Le certificat de garantie est remis à la livraison.");
  }
  // le talon signé à la livraison
  d.ligne(0, 664, 596, 664, { c: GRIS, ep: 0.9, tirets: 4 });
  d.texte(G, 685, "Talon de livraison, à signer sur place", 11, { p: "titre", c: NUIT }).texte(D, 685, `N° ${c.n}`, 12, { p: "num", c: ROUGE, al: "d" });
  d.texte(G, 704, `${c.nom}, ${c.cp} ${c.ville}`, ajuste(`${c.nom}, ${c.cp} ${c.ville}`, "fort", 10, 310), { p: "fort" }).texte(
    G,
    718,
    `${c.lignes.reduce((s, l) => s + l.qte, 0)} article${c.lignes.reduce((s, l) => s + l.qte, 0) > 1 ? "s" : ""}, ${eur(c.total)}${c.paye ? ", déjà payé" : ""}`,
    9.4,
    { c: GRIS },
  );
  const cb = code39(c.n),
    k = 190 / cb.largeur;
  d.barres(cb.barres, G, 733, k, 34).texte(G + 95, 779, c.n, 8.6, { al: "m" });
  d.bloc(262, 746, "Literie livrée, montée et reçue en bon état, le :", 9, 100, { inter: 12 });
  d.ligne(262, 790, 356, 790, { c: GRIS, ep: 0.6 });
  d.rect(372, 700, 183, 96, { trait: NUIT, r: 5 }).texte(382, 714, "Signature du client", 8.6, { c: GRIS });
  d.texte(297.6, 822, LEGAL, 7.1, { c: GRIS, al: "m" });

  // page 2 : changer d'avis. Le texte du formulaire est celui de la loi (annexe à l'article R221-1 du Code de la consommation).
  d.page()
    .rect(0, 0, 596, 7, { fond: NUIT })
    .rect(0, 7, 596, 1.6, { fond: OR })
    .image("logo", G - 3, 27, 118, 56.2)
    .texte(D, 62, `N° ${c.n}`, 13, { p: "num", c: ROUGE, al: "d" });
  d.texte(G, 128, "Vous changez d'avis ?", 23, { p: "titre", c: NUIT });
  y = d.bloc(
    G,
    149,
    "Vous avez 14 jours à partir du jour de la livraison pour rendre un produit, sans donner de raison. Cela vaut aussi pour un matelas déjà déballé.",
    10.6,
    L,
    { inter: 15 },
  );
  y = d.bloc(
    G,
    y + 4,
    `Le plus simple : ${WEB}/retractation. Un e-mail vous confirme la date de votre demande. Vous pouvez aussi remplir ce formulaire et nous l'envoyer.`,
    10.6,
    L,
    { inter: 15 },
  );
  const f0 = y + 14;
  d.rect(G, f0, L, 356, { trait: NUIT, r: 6 }).texte(G + 20, f0 + 32, "Formulaire de rétractation", 15.5, { p: "titre", c: NUIT });
  y = d.bloc(G + 20, f0 + 52, "Veuillez compléter et renvoyer le présent formulaire uniquement si vous souhaitez vous rétracter du contrat.", 9.4, L - 40, {
    c: GRIS,
    inter: 12.8,
  });
  y = d.bloc(G + 20, y + 10, `À l'attention de ${SITE.nom}, ${SITE.raisonSociale}, ${adr.rue}, ${adr.codePostal} ${adr.ville}, ${SITE.email} :`, 10.2, L - 40, {
    inter: 14.4,
  });
  y = d.bloc(G + 20, y + 6, "Je vous notifie par la présente ma rétractation du contrat portant sur la vente du bien ci-dessous :", 10.2, L - 40, {
    inter: 14.4,
  });
  const champ = (ti: string, v = "") => {
    y += 27;
    d.texte(G + 20, y, ti, 10.2);
    const w = G + 20 + largeur(ti, "corps", 10.2) + 8;
    d.ligne(w, y + 3, D - 20, y + 3, { c: TRAIT, ep: 0.8 });
    if (v) d.texte(w + 4, y, v, ajuste(v, "fort", 10.4, D - 26 - w), { p: "fort", c: NUIT });
  };
  y -= 4;
  champ("Produit rendu :");
  champ("Commandé le :", `${dateLongue(c.le)}, commande n° ${c.n}`);
  champ("Reçu le :");
  champ("Nom du consommateur :", c.nom);
  champ("Adresse du consommateur :", `${c.adresse}, ${c.cp} ${c.ville}`);
  champ("Date :");
  champ("Signature (seulement si vous l'envoyez sur papier) :");
  y = f0 + 382;
  d.texte(G, y, "Et après ?", 13, { p: "titre", c: NUIT });
  y = d.bloc(
    G,
    y + 18,
    "On vous appelle pour organiser le retour. Il est à vos frais, sauf si le produit a un défaut. On vous rembourse dans les 14 jours. Le remboursement peut attendre que le produit soit récupéré.",
    10.2,
    L,
    { inter: 14.4 },
  );
  d.bloc(G, y + 6, `Une question ? ${SITE.telephone}, ${SITE.horaires.toLowerCase()}.`, 10.2, L, { p: "fort", c: NUIT });
  if (SITE.mediateur) d.bloc(G, y + 26, `En cas de litige, médiateur de la consommation : ${SITE.mediateur}.`, 9.2, L, { c: GRIS });
  d.texte(297.6, 822, LEGAL, 7.1, { c: GRIS, al: "m" });
  return d.fin();
}
