// /recherche.json : tout ce que la recherche du site connaît. Fabriqué avec le site, téléchargé seulement quand on ouvre la recherche.
import { ENSEMBLE, PRODUITS, vedette } from "@/data/catalogue";
import { GUIDES } from "@/data/guides";
import { articleDe } from "@/data/vitrine";
import { VILLES } from "@/data/villes";
import type { Fiche } from "@/lib/recherche";

export const dynamic = "force-static";

/** les mots des clients, quand ce ne sont pas ceux du site */
const AUSSI: Record<string, string> = {
  "matelas-mousse-19-cm": "pas cher premier prix petit budget enfant ado étudiant ferme",
  "matelas-confort-25-cm": "mémoire de forme mi-ferme couple",
  "matelas-premium-special-dos": "mal de dos orthopédique lombaires mémoire de forme mi-ferme déhoussable",
  "matelas-latex": "souple allergie aéré mémoire de forme",
  "matelas-grand-luxe-30-cm": "ressorts ensachés hôtel haut de gamme épais surmatelas intégré",
  "matelas-terre-d-origine": "naturel lin laine chameau bio haut de gamme artisanal",
  "sommier-cadre-a-lattes": "lit cadre métal pas cher premier prix pieds",
  sommier: "lit tissu gris pieds coffre",
  "sommier-luxe": "lit tissu gris pieds bois plat haut de gamme",
  "surmatelas-royal-palace": "sur-matelas mémoire de forme trop dur",
  "oreiller-confort": "coussin nuque cervicales couette",
  "fauteuil-relax-paris": "relax électrique personne âgée senior canapé 1 moteur",
  "fauteuil-relax-bordeaux": "relax électrique personne âgée senior canapé 2 moteurs",
};
const PAGES: Fiche[] = [
  { t: "Suivre ma commande", d: "Où en est ma livraison ?", u: "/suivi", k: "colis suivi numéro LCA statut" },
  {
    t: "Livraison et installation",
    d: "Gratuites à 100 km autour de Nantes",
    u: "/livraison-installation-gratuite",
    k: "délai date frais port montage horaires",
  },
  { t: "Reprise de l'ancien lit", d: "Gratuite, le jour de la livraison", u: "/reprise-ancienne-literie", k: "vieux matelas débarras recyclage déchetterie" },
  {
    t: "Essai et garanties",
    d: "15 jours d'essai, 2 à 10 ans de garantie",
    u: "/garanties-satisfait-ou-rembourse",
    k: "satisfait remboursé remboursement sav",
  },
  { t: "Composer mon lit", d: "Matelas, sommier et oreillers", u: "/composer-mon-lit", k: "lit complet ensemble pack personnaliser" },
  { t: "Renoncer à une commande", d: "14 jours pour changer d'avis", u: "/retractation", k: "annuler annulation retour rétractation rembourser" },
  { t: "Nous contacter", d: "Par téléphone ou par message", u: "/contact", k: "téléphone numéro adresse mail horaires appeler magasin" },
  { t: "Où on livre", d: "La carte et les villes", u: "/zone-de-livraison", k: "zone code postal département ville" },
];

export function GET() {
  const fiches: Fiche[] = [
    ...PRODUITS.map((p) => {
      const a = articleDe(p.slug);
      return {
        t: a.nom,
        n: p.nom,
        d: a.quoi,
        u: `/produit/${p.slug}`,
        k: [AUSSI[p.slug], p.rayon.replace(/-/g, " "), a.dit, ...p.tailles.map((t) => t.dimensions)].join(" "),
        i: a.img,
        m: a.monde,
        ...(p.epuise ? { e: true } : {}),
        p: vedette(p)?.prix ?? null,
        v: vedette(p)?.dimensions,
        x: p.tailles.map((t) => [t.dimensions, t.prix] as [string, number | null]),
      };
    }),
    ...(vedette(ENSEMBLE)
      ? [{ t: "Matelas + sommier", d: "L'offre : un seul prix, livraison incluse", u: "/#offre", k: "ensemble pack lit promotion promo offre 140 160 90" }]
      : []),
    ...PAGES,
    ...GUIDES.map((g) => ({
      t: g.nom,
      d: "Nos conseils",
      u: `/${g.slug}`,
      k: g.slug === "matelas-160x200" ? "guide conseil choisir king size queen size grand lit" : "guide conseil choisir",
    })),
    ...VILLES.map((v) => ({ t: `Livraison à ${v.nom}`, d: "Gratuite, avec l'installation", u: `/literie-${v.slug}`, k: "ville livrer literie" })),
  ];
  return Response.json(fiches);
}
