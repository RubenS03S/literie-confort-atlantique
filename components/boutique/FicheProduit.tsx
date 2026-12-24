"use client";
// Fiche produit : photos, taille, prix, reprise, bouton d'achat, et une barre d'achat qui suit sur téléphone.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Truck, Wrench, Recycle, ArrowUUpLeft, CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";
import { type Produit, euros } from "@/data/catalogue";
import { SITE } from "@/data/site";
import { visuel, enCm, grosPlan } from "@/lib/boutique";
import { fr } from "@/lib/typo";
import { requete } from "@/lib/nav";
import { usePanier } from "./Panier";
import { voler, volerPhoto } from "@/lib/voler";
import LitStudio from "./net/LitStudio";
import { IMG, type EtatLit, type Studio } from "./net/studio";
import Prix from "./Prix";
import Eco from "./Eco";

// Le produit sur un vrai lit, à la taille choisie. « seul » : ce qui n'est pas compris dans le prix.
const STUDIO: Record<string, { e: Partial<EtatLit>; seul: string }> = {
  "matelas-mousse-21-cm": { e: { mat: "mou" }, seul: "Sommier et oreillers vendus à part" },
  "matelas-latex-mal-de-dos": { e: { mat: "lat" }, seul: "Sommier et oreillers vendus à part" },
  sommier: { e: { pale: true, ore: 0 }, seul: "Matelas vendu à part" },
  "surmatelas-royal-palace": { e: { pale: true, som: false, sur: true, ore: 0 }, seul: "Matelas et sommier vendus à part" },
  "oreiller-confort": { e: { pale: true, som: false }, seul: "Prix pour un oreiller, lit vendu à part" },
};
const EN_STUDIO = "studio", VIG = (slug: string) => `${IMG}v/${({ "matelas-latex-mal-de-dos": "f-lat", "surmatelas-royal-palace": "f-sur", sommier: "f-som" } as Record<string, string>)[slug] || "t-140"}.webp`;

export default function FicheProduit({ p }: { p: Produit }) {
  const { ajouter } = usePanier();
  const [dim, setDim] = useState(p.tailles[0].dimensions);
  const [vue, setVue] = useState(0);
  const [barre, setBarre] = useState(false), [cede, setCede] = useState(false);
  const achat = useRef<HTMLDivElement>(null), cadre = useRef<HTMLDivElement>(null), st = useRef<Studio | null>(null);
  const v = visuel(p);
  const gros = grosPlan(p.slug), lit = STUDIO[p.slug], T = (+dim.split(" ")[0] || 140) as EtatLit["T"], larg = ([90, 140, 160].includes(T) ? T : 140) as EtatLit["T"];
  const vues = [...(v ? [v.src] : []), ...(lit ? [EN_STUDIO] : []), ...(p.galerie || []), ...(gros && gros !== v?.src ? [gros] : [])], studio = vues[vue] === EN_STUDIO;
  const t = p.tailles.find((x) => x.dimensions === dim) || p.tailles[0];
  useEffect(() => {
    const q = requete().get("taille"); if (q && p.tailles.some((x) => x.dimensions === q)) setDim(q);
  }, [p]);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setBarre(!e.isIntersecting), { rootMargin: "0px 0px 100000px 0px" }); // visible dès que le bouton est passé au-dessus de l'écran
    if (achat.current) o.observe(achat.current);
    // la barre s'efface devant « Composez votre lit », qui a déjà la sienne, et devant le pied de page
    const la = new Set<Element>(), c = new IntersectionObserver((l) => { l.forEach((e) => (e.isIntersecting ? la.add(e.target) : la.delete(e.target))); setCede(la.size > 0); }, { rootMargin: "-20% 0px -25% 0px" });
    document.querySelectorAll("#lit-complet, .pied").forEach((x) => c.observe(x));
    return () => { o.disconnect(); c.disconnect(); };
  }, []);
  const demande = `/commander?produit=${p.slug}&taille=${encodeURIComponent(dim)}`;
  const Acheter = ({ court }: { court?: boolean }) => t.prix !== null
    ? <button type="button" className={"bouton bouton-or" + (court ? "" : " large")} onClick={async () => { await (studio ? volerPhoto(st.current?.photo(), cadre.current?.getBoundingClientRect()) : voler(cadre.current)); ajouter([{ slug: p.slug, dim, qte: 1 }]); }}>Ajouter au panier</button>
    : <Link className={"bouton bouton-or" + (court ? "" : " large")} href={demande}>Demander le prix</Link>;
  const fauteuil = p.rayon === "fauteuils-releveurs"; // photo 1 : première couleur, photo 4 : l'autre
  const unique = p.tailles.length === 1;
  return (
    <section className="pl fp" id="fiche">
      <div className="in fp-g">
        <div className="fp-ph">
          <div ref={cadre} className={"fp-grande" + (v?.detoure && vue === 0 ? " fond" : "")}>
            {lit && <div className="fp-st" hidden={!studio}><div><LitStudio etat={{ T: larg, mat: "mou", som: true, sur: false, ore: 2, fait: false, ...lit.e }} nom={`${p.nom} sur un lit, en ${dim}`} cotes={larg === T} studio={st} /></div><p>{lit.seul}</p></div>}
            {!studio && (vues.length ? <img key={vue} src={vues[vue]} alt={vues[vue] === gros ? `${p.nom}, le tissu de près` : vue ? `${p.nom}, vue ${vue + 1}` : p.nom} width={v!.w} height={v!.h} /> : <span className="cadre-vide">Photo à fournir : {p.nom.toLowerCase()}</span>)}
            {vues.length > 1 && <><button type="button" className="rond fl g" onClick={() => setVue((vue + vues.length - 1) % vues.length)} aria-label="Photo précédente"><CaretLeft size={22} aria-hidden /></button><button type="button" className="rond fl d" onClick={() => setVue((vue + 1) % vues.length)} aria-label="Photo suivante"><CaretRight size={22} aria-hidden /></button></>}
          </div>
          {vues.length > 1 && <div className="fp-min">{vues.map((s, i) => <button key={s} type="button" aria-pressed={vue === i} aria-label={s === EN_STUDIO ? "Sur un lit" : `Photo ${i + 1}`} onClick={() => setVue(i)}><img src={s === EN_STUDIO ? VIG(p.slug) : s} alt="" width={96} height={64} loading="lazy" /></button>)}</div>}
        </div>
        <div className="fp-achat">
          <h1>{p.nom}</h1>
          <p className="chapo">{p.accroche}</p>
          <p className="fp-prix"><strong>{t.prix !== null ? <Prix n={t.prix} /> : "Prix sur demande"}</strong>{t.prix !== null && <span>{p.rayon === "oreillers-couettes" ? "TTC, livré avec votre literie" : "TTC, livré et installé"}</span>}{t.exemple && <small>prix d'exemple</small>}<Eco n={t.eco} /></p>
          {unique ? <p className="fp-une">Taille : {enCm(dim)}</p> : (
            <fieldset className="choix-taille"><legend>{fauteuil ? "Couleur" : "Taille"}</legend>{p.tailles.map((x) => <label key={x.dimensions}><input type="radio" name="fp-taille" checked={dim === x.dimensions} onChange={() => { setDim(x.dimensions); if (fauteuil) setVue(x === p.tailles[0] ? 0 : 3); }} /><span><strong>{x.dimensions}</strong><small>{x.prix !== null ? euros(x.prix) : "sur demande"}</small></span></label>)}</fieldset>)}
          <div ref={achat}><Acheter /></div>
          {!unique && !fauteuil && <p className="petit fp-aide"><Link href="/matelas#tailles">Je ne sais pas quelle taille prendre</Link></p>}
          <ul className="fp-serv">
            <li><Truck size={24} weight="light" aria-hidden /><span><b>Livraison gratuite</b> à 100 km de Nantes</span></li>
            <li><Wrench size={24} weight="light" aria-hidden /><span><b>Installé</b> {p.rayon === "fauteuils-releveurs" ? "et branché chez vous" : "dans la chambre"}, emballages emportés</span></li>
            {p.rayon !== "fauteuils-releveurs" && <li><Recycle size={24} weight="light" aria-hidden /><span><b>Ancienne literie reprise</b> le jour même</span></li>}
            <li><ArrowUUpLeft size={24} weight="light" aria-hidden /><span>{p.essaiGratuit ? <><b>15 jours d'essai</b>, satisfait ou remboursé</> : <><b>14 jours</b> pour changer d'avis</>}</span></li>
          </ul>
        </div>
      </div>
      <div className="in fp-det">
        <div><h2>Ce qu'il faut savoir</h2>{p.description.map((d) => <p key={d.slice(0, 30)}>{fr(d)}</p>)}</div>
        <ul className="fp-car">{p.caracteristiques.map((c) => <li key={c}>{c}</li>)}{p.garantieAns && p.garantieAns > 2 && <li>Garantie {p.garantieAns} ans</li>}{SITE.tvaNonApplicable && <li>TVA non applicable, article 293 B du CGI</li>}</ul>
      </div>
      <div className={"barre-achat" + (barre && !cede ? " vue" : "")} inert={!barre || cede}>
        <div className="in"><span><strong>{t.prix !== null ? euros(t.prix) : "Prix sur demande"}</strong> {dim}<span>{p.nom}</span></span><Acheter court /></div>
      </div>
    </section>
  );
}
