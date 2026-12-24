"use client";
// Le haut de toutes les pages : le menu à gauche, le logo, le panier.
// Le menu s'ouvre depuis la gauche. Les catégories sont en premier, avec leur photo.
import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretRight, List, Phone, X } from "@phosphor-icons/react/dist/ssr";
import { CATEGORIES } from "@/data/images";
import { SITE } from "@/data/site";
import { TAILLES_LIT } from "@/lib/boutique";
import { CREUX } from "@/lib/vague";
import { BoutonPanier } from "./boutique/Panier";
import Vague from "./Vague";

const AIDE = [
  ["Livraison et installation", "/livraison-installation-gratuite"],
  ["Reprise de l'ancienne literie", "/reprise-ancienne-literie"],
  ["Essai et garanties", "/garanties-satisfait-ou-rembourse"],
  ["Suivre ma commande", "/suivi"],
  ["Qui sommes-nous", "/#qui-sommes-nous"],
  ["Nous contacter", "/contact"],
];
const LEGAL = [
  ["Mentions légales", "/mentions-legales"],
  ["Conditions de vente", "/conditions-generales-de-vente"],
  ["Confidentialité", "/confidentialite"],
  ["Cookies", "/cookies"],
];

export default function Entete() {
  const menu = useRef<HTMLDialogElement>(null);
  const ici = usePathname();
  const fermer = () => menu.current?.close();
  return (
    <>
      <aside className="annonce" aria-label="Livraison">
        Livraison, installation et reprise gratuites
      </aside>
      <header className="entete">
        <div className="in entete-in">
          <button type="button" className="bouton-menu" onClick={() => menu.current?.showModal()} aria-haspopup="dialog">
            <List size={24} aria-hidden />
            Menu
          </button>
          <Link href="/" className="marque">
            <svg className="entete-vague" viewBox="0 0 320 22" aria-hidden="true" focusable="false">
              <path className="v-or" d={CREUX.or} />
              <path className="v-corps" d={CREUX.corps} />
            </svg>
            <img src="/logo-320.webp" srcSet="/logo-320.webp 320w, /logo-640.webp 640w" sizes="150px" alt={SITE.nom} width={320} height={156} />
          </Link>
          <nav className="entete-liens" aria-label="Catégories">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/${c.slug}`} aria-current={ici === `/${c.slug}` ? "page" : undefined}>
                {c.nom}
              </Link>
            ))}
          </nav>
          {SITE.telephone && (
            <a className="entete-tel" href={`tel:${SITE.telephoneLien}`}>
              <Phone size={18} aria-hidden /> {SITE.telephone}
            </a>
          )}
          <BoutonPanier />
        </div>
      </header>

      <dialog ref={menu} className="menu" aria-label="Menu" onClick={(e) => (e.target === menu.current || (e.target as Element).closest("a")) && fermer()}>
        <div className="menu-in">
          <header>
            <h2>La boutique</h2>
            <button type="button" className="rond" onClick={fermer} aria-label="Fermer le menu">
              <X size={24} aria-hidden />
            </button>
          </header>
          <Vague haut sens={-1} />
          <ul className="menu-rayons">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} aria-current={ici === `/${c.slug}` ? "page" : undefined}>
                  <span className="vignette">
                    <img src={c.img} alt="" width={240} height={180} loading="lazy" />
                  </span>
                  {c.slug === "fauteuils-releveurs" ? "Fauteuils releveurs" : c.nom}
                  <CaretRight size={18} aria-hidden />
                </Link>
              </li>
            ))}
            <li>
              <Link href="/composer-mon-lit" aria-current={ici === "/composer-mon-lit" ? "page" : undefined}>
                <span className="vignette">
                  <img src="/rayons/lit.webp" alt="" width={240} height={180} loading="lazy" />
                </span>
                Le lit complet
                <CaretRight size={18} aria-hidden />
              </Link>
            </li>
          </ul>
          <h3>Matelas par taille</h3>
          <ul className="menu-tailles">
            {TAILLES_LIT.map((t) => (
              <li key={t.dim}>
                <Link href={`/matelas-${t.l}x${t.L}`}>{t.dim}</Link>
              </li>
            ))}
          </ul>
          <h3>Besoin d'aide ?</h3>
          <ul className="menu-aide">
            {AIDE.map(([nom, lien]) => (
              <li key={lien}>
                <Link href={lien}>{nom}</Link>
              </li>
            ))}
          </ul>
          {SITE.telephone && (
            <a className="bouton bouton-ligne menu-tel" href={`tel:${SITE.telephoneLien}`}>
              <Phone size={20} aria-hidden /> {SITE.telephone}
            </a>
          )}
          <ul className="menu-legal">
            {LEGAL.map(([nom, lien]) => (
              <li key={lien}>
                <Link href={lien}>{nom}</Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
