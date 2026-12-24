import { createRoot } from "react-dom/client";
import { lazy, Suspense, useEffect, useState } from "react";
import "@fontsource-variable/red-hat-display"; import "@fontsource-variable/red-hat-text";
import "../app/globals.css"; import "./demo.css"; import "./gestion"; import Gestion from "../components/boutique/Gestion";
import Accueil from "../components/Accueil"; import Commander from "../app/commander/page"; import Retract from "../app/retractation/page";
import Livraison from "../app/livraison-installation-gratuite/page"; import Reprise from "../app/reprise-ancienne-literie/page"; import Garantie from "../app/garanties-satisfait-ou-rembourse/page";
import Cgv from "../app/conditions-generales-de-vente/page"; import Mentions from "../app/mentions-legales/page"; import Conf from "../app/confidentialite/page"; import Contact from "../app/contact/page"; import ZoneP from "../app/zone-de-livraison/page";
import Merci from "../components/boutique/Merci"; import Suivi from "../components/boutique/Suivi"; import PaiementExemple from "./Paiement"; import NotFound from "../app/not-found"; import PageRayon from "../components/PageRayon"; import PageGuide from "../components/PageGuide"; import { GUIDES } from "../data/guides"; import { RAYONS, PRODUITS } from "../data/catalogue";
import Entete from "../components/boutique/Entete"; import Pied from "../components/boutique/Pied"; import { PanierFournisseur, usePanier } from "../components/boutique/Panier";
import FicheProduit from "../components/boutique/FicheProduit"; import ComposeLit from "../components/boutique/ComposeLit"; import FauteuilPositions from "../components/boutique/FauteuilPositions"; import Garanties from "../components/boutique/Garanties"; import Rappel from "../components/boutique/Rappel";
import { VILLES } from "../data/villes"; import { FilAriane } from "../components/ui"; import Link, { aller } from "./link"; import Sections from "./Sections";

const PageVille = lazy(() => import("../components/PageVille"));
const GestionDemo = () => <><p className="demo-note demo-g">Maquette : la page privée du patron, sur son téléphone. Ces commandes sont inventées.</p><Gestion /></>;
const FIXES: Record<string, React.ComponentType> = { accueil: Accueil, commander: Commander, retractation: Retract, "livraison-installation-gratuite": Livraison, "reprise-ancienne-literie": Reprise, "garanties-satisfait-ou-rembourse": Garantie, "conditions-generales-de-vente": Cgv, "mentions-legales": Mentions, confidentialite: Conf, contact: Contact, "zone-de-livraison": ZoneP, merci: Merci, suivi: Suivi, gestion: GestionDemo, "paiement-exemple": PaiementExemple, sections: Sections };

function Page({ h }: { h: string }) {
  const F = FIXES[h]; if (F) return <F />;
  if (RAYONS.some((r) => r.slug === h)) return <PageRayon slug={h} />;
  if (GUIDES.some((g) => g.slug === h)) return <PageGuide slug={h} />;
  const p = h.startsWith("produit--") && PRODUITS.find((x) => x.slug === h.slice(9));
  if (p) { const r = RAYONS.find((x) => x.slug === p.rayon)!; return <><FilAriane items={[{ nom: r.nom, url: `/${r.slug}` }, { nom: p.nom, url: "#" }]} /><FicheProduit p={p} />{p.rayon === "matelas" && <ComposeLit depart={p.slug} />}{p.rayon === "fauteuils-releveurs" && <FauteuilPositions depart={p.slug.endsWith("bordeaux") ? "bordeaux" : "paris"} />}<Garanties /><Rappel /></>; }
  const v = h.startsWith("literie-") && VILLES.find((x) => x.slug === h.slice(8));
  if (v) return <Suspense fallback={<p style={{ minHeight: "80vh" }} />}><PageVille slug={v.slug} /></Suspense>;
  return <NotFound />;
}
const NAV = [["/sections", "Toutes les sections"], ["/", "Accueil"], ["/matelas", "Rayon matelas"], ["/produit/matelas-mousse-21-cm", "Fiche produit"], ["/fauteuils-releveurs", "Fauteuils"], ["/literie-reze", "Page ville"], ["/matelas-mal-de-dos", "Mal de dos"], ["/livraison-installation-gratuite", "Livraison"], ["/contact", "Contact"], ["/commander", "Commande"], ["/merci", "Après l'achat"], ["/suivi", "Suivi"], ["/gestion", "Page de la maison"], ["/retractation", "Rétractation"], ["/introuvable", "Page introuvable"]];
function Barre({ h }: { h: string }) {
  const { lignes, ajouter, ouvrir } = usePanier();
  return <nav className="demo" aria-label="Maquette"><b>Maquette</b>{NAV.map(([u, t]) => { const k = u.slice(1).replace("/", "--") || "accueil"; return <button key={u} aria-current={h === k ? "page" : undefined} onClick={() => { if (u === "/commander" && !lignes.length) { ajouter([{ slug: "matelas-mousse-21-cm", dim: "140 × 190", qte: 1 }, { slug: "oreiller-confort", dim: "60 × 60", qte: 2 }]); ouvrir(false); } aller(u); }}>{t}</button>; })}<span>Prix d'exemple, sauf 149, 890, 1 590 et 1 990 €</span></nav>;
}
const hache = () => location.hash.slice(1).replace(/-?-?mesure$/, "") || "accueil";
function App() {
  const [e, setE] = useState({ h: hache(), n: 0 });
  useEffect(() => { const f = () => setE((x) => ({ h: hache(), n: x.n + 1 })); window.addEventListener("hashchange", f); return () => window.removeEventListener("hashchange", f); }, []);
  useEffect(() => {
    const a = (window as any).__ancre; (window as any).__ancre = "";
    const c = a && document.getElementById(a);
    if (c) { c.scrollIntoView(); requestAnimationFrame(() => c.scrollIntoView()); } else if (e.n) window.scrollTo(0, 0);
  }, [e]);
  // liens d'ancre simples (#rappel) : défilement sans changer de page
  const clic = (ev: React.MouseEvent) => { const l = (ev.target as HTMLElement).closest("a"); const x = l?.getAttribute("href"); if (!ev.defaultPrevented && x?.startsWith("#") && x.length > 1) { const c = document.getElementById(x.slice(1)); if (c) { ev.preventDefault(); c.scrollIntoView({ behavior: "smooth" }); } } };
  return <PanierFournisseur><div onClick={clic}><Barre h={e.h} /><Entete /><main key={e.h + e.n}><Page h={e.h} /></main><Pied /></div></PanierFournisseur>;
}
// mesure de fluidité, seulement si l'adresse contient « mesure » : images par seconde, la plus lente image, puce graphique
if (/mesure/.test(location.hash + location.search)) {
  const e = document.createElement("div"); e.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:999;padding:8px 12px;background:#000;color:#fff;font:700 15px monospace;pointer-events:none"; document.body.append(e);
  const gl = document.createElement("canvas").getContext("webgl2"), x = gl?.getExtension("WEBGL_debug_renderer_info"), puce = gl && x ? String(gl.getParameter(x.UNMASKED_RENDERER_WEBGL)) : "?"; let n = 0, t0 = performance.now(), av = t0, pire = 0;
  const f = (t: number) => { n++; pire = Math.max(pire, t - av); av = t; if (t - t0 > 1000) { e.textContent = `${Math.round((n * 1000) / (t - t0))} images/s, la plus lente ${Math.round(pire)} ms, ${innerWidth}x${innerHeight}@${devicePixelRatio}, ${puce}`; n = 0; t0 = t; pire = 0; } requestAnimationFrame(f); }; requestAnimationFrame(f);
}
createRoot(document.getElementById("app")!).render(<App />);
