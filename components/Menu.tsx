"use client";
// Le menu : trois feuilles au bord en vague arrivent de la gauche l'une après l'autre, l'or, le bleu, puis le blanc,
// et les catégories se posent dessus. Les trois barres du bouton deviennent une croix, au même endroit.
// Rien que des déplacements (transform, opacity) : c'est fluide même sur un vieux téléphone. Les styles sont dans app/menu.css.
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretRight, Phone } from "@phosphor-icons/react/dist/ssr";
import { CATEGORIES } from "@/data/images";
import { SITE } from "@/data/site";
import { TAILLES_LIT } from "@/lib/boutique";
import { ouvrirFenetre } from "@/lib/fenetre";
import { DEBOUT } from "@/lib/vague";
import { ChampRecherche } from "./Recherche";
import Reseaux from "./Reseaux";
import Vignette from "./Vignette";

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
const Barres = () => (
  <i className="barres" aria-hidden="true">
    <b />
    <b />
    <b />
  </i>
);
const rang = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Menu() {
  const menu = useRef<HTMLDialogElement>(null);
  const bouton = useRef<HTMLButtonElement>(null);
  const depart = useRef(0);
  const ici = usePathname();

  const ouvrir = () => {
    const d = menu.current!,
      b = bouton.current!.getBoundingClientRect();
    clearTimeout(depart.current);
    // la croix prend la place exacte des trois barres
    d.style.setProperty("--bx", `${b.left}px`);
    d.style.setProperty("--by", `${b.top}px`);
    ouvrirFenetre(d);
    bouton.current!.style.visibility = "hidden"; // la croix est posée dessus
    void d.offsetWidth; // tout est en place : les feuilles peuvent partir
    d.classList.add("ouvert");
  };
  const fermer = () => {
    const d = menu.current!;
    if (!d.open) return;
    d.classList.remove("ouvert");
    clearTimeout(depart.current);
    depart.current = window.setTimeout(() => d.close(), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 400);
  };

  // on a touché une catégorie : la page change derrière le menu, puis il se retire et la découvre
  useEffect(() => fermer(), [ici]);
  const suivre = (e: React.MouseEvent) => {
    const a = (e.target as Element).closest("a");
    if (!a) return;
    const vers = a.dataset.vers || a.getAttribute("href") || "";
    if (/#|^tel:/.test(vers) || vers === ici) return fermer();
    clearTimeout(depart.current);
    depart.current = window.setTimeout(fermer, 900); // réseau lent : on n'attend pas plus
  };

  return (
    <>
      <button ref={bouton} type="button" className="bouton-menu" onClick={ouvrir} aria-haspopup="dialog">
        <Barres />
        Menu
      </button>
      <dialog
        ref={menu}
        className="menu"
        aria-label="Menu"
        onClose={() => (bouton.current!.style.visibility = "")}
        onCancel={(e) => {
          e.preventDefault();
          fermer();
        }}
        onClick={suivre}
      >
        <div className="menu-voile" onClick={fermer} />
        {(["or", "bleu", "blanc"] as const).map((k) => (
          <svg key={k} className={`menu-feuille ${k}`} viewBox="0 0 400 1200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d={DEBOUT[k]} />
          </svg>
        ))}
        <div className="menu-in">
          <div style={rang(0)}>
            <ChampRecherche avant={fermer} />
          </div>
          <ul className="menu-rayons">
            {CATEGORIES.map((c, i) => (
              <li key={c.slug} style={rang(i)}>
                <Link href={`/${c.slug}`} aria-current={ici === `/${c.slug}` ? "page" : undefined}>
                  <Vignette slug={c.article} />
                  {c.nom}
                  <CaretRight size={18} weight="bold" aria-hidden />
                </Link>
              </li>
            ))}
            <li style={rang(5)}>
              <Link href="/composer-mon-lit" aria-current={ici === "/composer-mon-lit" ? "page" : undefined}>
                <span className="petite-image lit">
                  <img src="/rayons/lit.webp" alt="" width={96} height={72} loading="lazy" />
                </span>
                Le lit complet
                <CaretRight size={18} weight="bold" aria-hidden />
              </Link>
            </li>
          </ul>
          <div style={rang(6)}>
            <h3>Matelas par taille</h3>
            <ul className="menu-tailles">
              {TAILLES_LIT.map((t) => (
                <li key={t.dim}>
                  <Link href={`/matelas-${t.l}x${t.L}`}>{t.dim}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div style={rang(7)}>
            <h3>{"Besoin d'aide\u00a0?"}</h3>
            <ul className="menu-aide">
              {AIDE.map(([nom, lien]) => (
                <li key={lien}>
                  <Link href={lien}>{nom}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div style={rang(8)}>
            <Reseaux />
            <ul className="menu-legal">
              {LEGAL.map(([nom, lien]) => (
                <li key={lien}>
                  <Link href={lien}>{nom}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {SITE.telephone && (
          <a className="menu-tel" href={`tel:${SITE.telephoneLien}`} aria-label={`Appeler le ${SITE.telephone}`}>
            <Phone size={18} weight="fill" aria-hidden /> {SITE.telephone}
          </a>
        )}
        <button type="button" className="bouton-menu croix" onClick={fermer}>
          <Barres />
          <span>Fermer</span>
        </button>
      </dialog>
    </>
  );
}
