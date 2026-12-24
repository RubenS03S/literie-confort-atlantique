"use client";
// En-tête de la boutique : une ligne sur ordinateur, menu déroulant sur téléphone.
import { useState } from "react";
import Link from "next/link";
import { List, X, Truck } from "@phosphor-icons/react/dist/ssr";
import { RAYONS } from "@/data/catalogue";
import { SITE } from "@/data/site";
import { BoutonPanier } from "./Panier";

const COURT: Record<string, string> = { sommiers: "Sommiers", "oreillers-couettes": "Oreillers", "accessoires-literie": "Surmatelas", "fauteuils-releveurs": "Fauteuils" };

export default function Entete() {
  const [menu, setMenu] = useState(false);
  return (
    <>
      <aside className="annonce" aria-label="Livraison"><Truck size={18} aria-hidden /> <span>Livraison, installation et reprise gratuites <span className="annonce-plus">à 100 km autour de Nantes</span></span></aside>
      <header className="entete" data-entete>
        <div className="in entete-in">
          <button type="button" className="rond burger" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="menu" aria-label={menu ? "Fermer le menu" : "Ouvrir le menu"}>{menu ? <X size={24} aria-hidden /> : <List size={24} aria-hidden />}</button>
          <Link href="/" className="marque" onClick={() => setMenu(false)}><img src="/logo-320.webp" srcSet="/logo-320.webp 320w, /logo-640.webp 640w" sizes="170px" alt={SITE.nom} width={320} height={156} /></Link>
          <nav id="menu" aria-label="Menu principal" className={menu ? "ouvert" : ""}>
            <ul onClick={() => setMenu(false)}>
              {RAYONS.map((r) => <li key={r.slug}><Link href={`/${r.slug}`}>{COURT[r.slug] || r.nom}</Link></li>)}
              <li><Link href="/livraison-installation-gratuite">Livraison</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <BoutonPanier />
        </div>
      </header>
    </>
  );
}
