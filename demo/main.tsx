// La maquette : tout le site dans une seule page, avec les vrais composants et des prix d'exemple. node demo/build.mjs <dossier>
import { createRoot } from "react-dom/client";
import { lazy, Suspense, useEffect, useState } from "react";
import "@fontsource-variable/red-hat-display";
import "@fontsource-variable/red-hat-text";
import "../app/globals.css";
import "../app/vitrine.css";
import "../app/vague.css";
import "../app/qui.css";
import "../app/faq.css";
import "../app/lit.css";
import "../app/achat.css";
import "../app/composer.css";
import "./demo.css";
import "./gestion";
import Page404 from "../app/not-found";
import Cgv from "../app/conditions-generales-de-vente/page";
import Commander from "../app/commander/page";
import Composer from "../app/composer-mon-lit/page";
import Confidentialite from "../app/confidentialite/page";
import Contact from "../app/contact/page";
import PageCookies from "../app/cookies/page";
import GarantieLegale from "../app/garantie-legale/page";
import Garanties from "../app/garanties-satisfait-ou-rembourse/page";
import Livraison from "../app/livraison-installation-gratuite/page";
import Mentions from "../app/mentions-legales/page";
import Reprise from "../app/reprise-ancienne-literie/page";
import Retractation from "../app/retractation/page";
import Zone from "../app/zone-de-livraison/page";
import Accueil from "../components/Accueil";
import Cookies from "../components/Cookies";
import Entete from "../components/Entete";
import { FeuilleTailleFournisseur } from "../components/FeuilleTaille";
import Fiche from "../components/Fiche";
import Grille from "../components/Grille";
import { MaTailleFournisseur } from "../components/MaTaille";
import PageGuide from "../components/PageGuide";
import PageRayon from "../components/PageRayon";
import Pied from "../components/Pied";
import Rappel from "../components/Rappel";
import { FilAriane } from "../components/ui";
import Gestion from "../components/boutique/Gestion";
import Merci from "../components/boutique/Merci";
import { PanierFournisseur, usePanier } from "../components/boutique/Panier";
import Suivi from "../components/boutique/Suivi";
import { PRODUITS, RAYONS } from "../data/catalogue";
import { GUIDES } from "../data/guides";
import { AVEC } from "../data/images";
import { VILLES } from "../data/villes";
import Paiement from "./Paiement";
import { allerDoux as aller } from "./link";

const PageVille = lazy(() => import("../components/PageVille"));
const GestionDemo = () => (
  <>
    <p className="demo-note demo-g">Maquette : la page privée du patron, sur son téléphone. Ces commandes sont inventées.</p>
    <Gestion />
  </>
);
const FIXES: Record<string, React.ComponentType> = {
  accueil: Accueil,
  commander: Commander,
  "composer-mon-lit": Composer,
  retractation: Retractation,
  "livraison-installation-gratuite": Livraison,
  "reprise-ancienne-literie": Reprise,
  "garanties-satisfait-ou-rembourse": Garanties,
  "garantie-legale": GarantieLegale,
  "conditions-generales-de-vente": Cgv,
  "mentions-legales": Mentions,
  confidentialite: Confidentialite,
  cookies: PageCookies,
  contact: Contact,
  "zone-de-livraison": Zone,
  merci: Merci,
  suivi: Suivi,
  gestion: GestionDemo,
  "paiement-exemple": Paiement,
};

function Page({ h }: { h: string }) {
  const F = FIXES[h];
  if (F) return <F />;
  if (RAYONS.some((r) => r.slug === h)) return <PageRayon slug={h} />;
  if (GUIDES.some((g) => g.slug === h)) return <PageGuide slug={h} />;
  const p = h.startsWith("produit--") && PRODUITS.find((x) => x.slug === h.slice(9));
  if (p) {
    const r = RAYONS.find((x) => x.slug === p.rayon)!;
    const fauteuil = p.rayon === "fauteuils-releveurs";
    return (
      <>
        <div className="in">
          <FilAriane
            items={[
              { nom: r.nom, url: `/${r.slug}` },
              { nom: p.nom, url: "#" },
            ]}
          />
        </div>
        <Fiche p={p} />
        <Grille titre={fauteuil ? "L'autre modèle" : "Pour aller avec"} produits={AVEC[p.slug]} litComplet={!fauteuil} sansTailles />
        <Rappel />
      </>
    );
  }
  const v = h.startsWith("literie-") && VILLES.find((x) => x.slug === h.slice(8));
  if (v)
    return (
      <Suspense fallback={<p style={{ minHeight: "80vh" }} />}>
        <PageVille slug={v.slug} />
      </Suspense>
    );
  return <Page404 />;
}

const PLUS = [
  ["/commander", "La commande"],
  ["/merci", "Après l'achat"],
  ["/suivi", "Le suivi"],
  ["/gestion", "La page du patron"],
  ["/literie-reze", "Une ville"],
  ["/matelas-mal-de-dos", "Un guide"],
];
function Barre() {
  const { lignes, ajouter, ouvrir } = usePanier();
  return (
    <nav className="demo" aria-label="Maquette">
      <b>Maquette. Prix d'exemple, sauf 149, 890, 1 590 et 1 990 €</b>
      {PLUS.map(([u, t]) => (
        <button
          key={u}
          onClick={() => {
            if (u === "/commander" && !lignes.length) {
              ajouter([
                { slug: "matelas-mousse-21-cm", dim: "140 × 190", qte: 1 },
                { slug: "oreiller-confort", dim: "60 × 60", qte: 2 },
              ]);
              ouvrir(false);
            }
            aller(u);
          }}
        >
          {t}
        </button>
      ))}
    </nav>
  );
}

const hache = () => location.hash.slice(1) || "accueil";
function App() {
  const [e, setE] = useState({ h: hache(), n: 0 });
  useEffect(() => {
    const f = () => hache() !== "contenu" && setE((x) => ({ h: hache(), n: x.n + 1 }));
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  useEffect(() => {
    const a = (window as any).__ancre;
    (window as any).__ancre = "";
    const c = a && document.getElementById(a);
    if (c) c.scrollIntoView();
    else if (e.n) window.scrollTo(0, 0);
  }, [e]);
  return (
    <MaTailleFournisseur>
      <PanierFournisseur>
        <FeuilleTailleFournisseur>
          <Entete />
          <main id="contenu" key={e.h + e.n}>
            <Page h={e.h} />
          </main>
          <Pied />
          <Barre />
        </FeuilleTailleFournisseur>
      </PanierFournisseur>
      <Cookies />
    </MaTailleFournisseur>
  );
}
createRoot(document.getElementById("app")!).render(<App />);
