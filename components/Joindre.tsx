"use client";
// Joindre la boutique de partout, en un geste.
// 1. Dans l'en-tête d'un ordinateur (et partout pendant la commande), le téléphone ouvre la feuille « Une question ? » : appeler, ou laisser son numéro.
// 2. Au téléphone, une pastille avec le numéro reste en bas de l'écran : on la touche, ça appelle.
//    Elle se retire là où elle gênerait : le haut de l'accueil, « Tout est compris », « Vous hésitez ? », « Composez votre lit », « Comment ça se passe »,
//    la case du rappel, le pied de page (GENE, plus bas), et tant qu'on voit les cookies, la barre d'achat ou le clavier (app/joindre.css).
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone, X } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { articleDe } from "@/data/vitrine";
import { ouvrirFenetre } from "@/lib/fenetre";
import { fr } from "@/lib/typo";
import { FormulaireRappel } from "./Rappel";

const GENE = ".vi, .prom, .bloc-hes, #lit-complet, .jour, .fi-bas, .affiche-achat, .rappel, .contact, .pied";
/** les pages où l'on est déjà en train de remplir quelque chose */
export const SANS = /^\/(commander|merci|suivi|gestion|contact|retractation|paiement-exemple)\b/;

/** Dans l'en-tête : avec le numéro sur un ordinateur. Au téléphone, la loupe prend sa place, sauf sur les pages SANS pastille. */
export function BoutonJoindre() {
  if (!SITE.telephone) return null;
  return (
    <button
      type="button"
      className="entete-tel"
      onClick={() => dispatchEvent(new Event("joindre"))}
      aria-haspopup="dialog"
      aria-label={`Nous joindre, ${SITE.telephone}`}
    >
      <Phone size={20} weight="fill" aria-hidden /> <span>{SITE.telephone}</span>
    </button>
  );
}

export default function Joindre() {
  const ici = usePathname();
  const [la, setLa] = useState(false);
  const [n, setN] = useState(0); // un formulaire neuf à chaque ouverture
  const feuille = useRef<HTMLDialogElement>(null);
  const slug = /^\/produit\/([^/]+)/.exec(ici)?.[1];
  const [offre, setOffre] = useState(""); // une offre touchée quelque part : le formulaire en parle
  const sujet = offre || (slug && articleDe(slug)?.nom);

  useEffect(() => {
    const ouvrir = (e: Event) => {
      setOffre(e instanceof CustomEvent && typeof e.detail === "string" ? e.detail : "");
      setN((x) => x + 1);
      ouvrirFenetre(feuille.current);
    };
    addEventListener("joindre", ouvrir);
    return () => removeEventListener("joindre", ouvrir);
  }, []);

  // la pastille ne regarde que la bande du bas de l'écran, là où elle se pose
  useEffect(() => {
    setLa(false);
    if (SANS.test(ici)) return;
    const vus = new Set<Element>();
    const o = new IntersectionObserver(
      (l) => {
        l.forEach((e) => (e.isIntersecting ? vus.add(e.target) : vus.delete(e.target)));
        setLa(!vus.size);
      },
      { root: document, rootMargin: "-86% 0px 0px 0px" },
    );
    // le temps que la nouvelle page soit dessinée
    const t = setTimeout(() => document.querySelectorAll(GENE).forEach((x) => o.observe(x)), 250);
    return () => {
      clearTimeout(t);
      o.disconnect();
    };
  }, [ici]);

  if (!SITE.telephone) return null;
  const appeler = `tel:${SITE.telephoneLien}`;
  return (
    <>
      <aside aria-label="Appeler la boutique">
        <a className={"pastille" + (la ? " la" : "")} href={appeler} inert={!la} aria-label={`Appeler le ${SITE.telephone}`}>
          <i aria-hidden="true">
            <Phone size={20} weight="fill" />
          </i>
          {SITE.telephone}
        </a>
      </aside>
      <dialog
        ref={feuille}
        className="feuille joindre"
        aria-labelledby="joindre-titre"
        onClick={(e) => e.target === feuille.current && feuille.current?.close()}
      >
        <div className="feuille-in">
          <header>
            <h2 id="joindre-titre">{fr(offre ? "On s'en occupe" : "Une question ?")}</h2>
            <button type="button" className="rond" onClick={() => feuille.current?.close()} aria-label="Fermer">
              <X size={22} aria-hidden />
            </button>
          </header>
          <a className="bouton bouton-or large joindre-tel" href={appeler}>
            <Phone size={22} weight="fill" aria-hidden /> {SITE.telephone}
          </a>
          <p className="joindre-heures">{fr(SITE.horaires)}</p>
          <h3>Ou on vous rappelle</h3>
          <FormulaireRappel key={n} id="joindre" sujet={sujet} message={"Demande de rappel depuis le site" + (sujet ? " : " + sujet : "")} />
        </div>
      </dialog>
    </>
  );
}
