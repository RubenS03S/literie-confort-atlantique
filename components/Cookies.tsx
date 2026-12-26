"use client";
// Les cookies, selon les règles de la CNIL :
// - rien de Google ne se charge avant un « oui » ; refuser est aussi simple qu'accepter ;
// - le choix est gardé 6 mois, puis redemandé ; « Gérer les cookies » (pied de page, page Cookies) rouvre le choix à tout moment ;
// - sans numéro Google Analytics ni Google Ads (data/site.ts), la carte ne s'affiche pas : il n'y a rien à demander.
// Une petite carte, en bas. Elle ne vient jamais sur le premier écran, ni quand une partie qui s'anime, qui sert à acheter ou à nous joindre est à l'écran
// (SCENES, plus bas) : sur l'accueil, elle attend donc que « Tout est compris » soit passé. Styles : app/pied.css.
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { X } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { ouvrirFenetre } from "@/lib/fenetre";
import { mesurer, rattraper } from "@/lib/mesure";
import { TITRE } from "@/lib/vague";

const CLE = "consentement-cookies";
const DUREE = 1000 * 60 * 60 * 24 * 182; // 6 mois
const MAQUETTE = process.env.NEXT_PUBLIC_DEMO === "1";
/** tant que l'une d'elles est à l'écran, la carte reste cachée. La première est posée ici : c'est le premier écran de la page. */
const SCENES = ".cookies-haut, .prom, .rappel, #lit-complet, .fauteuils, .jour, .affiche, .fi";
/** pendant la commande, on ne dérange pas */
const SANS = /^\/(commander|paiement-exemple|gestion)\b/;
/** la maquette et l'adresse de test (….pages.dev) montrent la carte, pour la juger, mais ne chargent rien */
const essai = () => MAQUETTE || location.hostname.endsWith(".pages.dev");

type Choix = { mesure: boolean; pub: boolean };
type Fenetre = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };

function lire(): Choix | null {
  try {
    const c = JSON.parse(localStorage.getItem(CLE) || "null");
    return c && Date.now() - c.t < DUREE ? { mesure: !!c.mesure, pub: !!c.pub } : null;
  } catch {
    return null;
  }
}

/** Charge Google, seulement pour ce qui a été accepté. */
function charger(c: Choix) {
  const ga = c.mesure && SITE.gaId,
    ads = c.pub && SITE.ads.id;
  if (MAQUETTE || !(ga || ads) || document.getElementById("google")) return;
  const w = window as Fenetre;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () {
    w.dataLayer!.push(arguments);
  };
  const oui = (x: boolean) => (x ? "granted" : "denied");
  w.gtag("consent", "default", { analytics_storage: oui(c.mesure), ad_storage: oui(c.pub), ad_user_data: oui(c.pub), ad_personalization: oui(c.pub) });
  w.gtag("js", new Date());
  if (ga) w.gtag("config", ga, { cookie_expires: 60 * 60 * 24 * 395 }); // 13 mois
  if (ads) w.gtag("config", ads);
  rattraper();
  const s = document.createElement("script");
  s.id = "google";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${ga || ads}`;
  document.head.append(s);
}

/** Après un refus : les cookies de Google déjà posés sont effacés. */
function effacer() {
  for (const c of document.cookie.split("; ")) {
    const nom = c.split("=")[0];
    if (/^(_ga|_gid|_gcl)/.test(nom))
      for (const d of ["", `; domain=${location.hostname}`, `; domain=.${location.hostname.replace(/^www\./, "")}`])
        document.cookie = `${nom}=; max-age=0; path=/${d}`;
  }
}

export default function Cookies() {
  const ici = usePathname();
  /** rien à demander, une réponse à attendre, ou c'est répondu */
  const [etat, setEtat] = useState<"" | "attend" | "fait">("");
  /** rien ne s'anime à l'écran : la carte peut venir */
  const [calme, setCalme] = useState(false);
  // chaque numéro touché compte comme un appel, où qu'il soit sur le site (sauf dans l'appli de la boutique)
  useEffect(() => {
    const appel = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href^="tel:"]') && !location.pathname.startsWith("/gestion")) mesurer("appel");
    };
    document.addEventListener("click", appel);
    return () => document.removeEventListener("click", appel);
  }, []);
  const [c, setC] = useState<Choix>({ mesure: false, pub: false });
  /** ce qu'il y a à demander */
  const [demande, setDemande] = useState<Choix>({ mesure: !!SITE.gaId, pub: !!SITE.ads.id });
  const choix = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const deja = lire();
    if (essai()) setDemande({ mesure: true, pub: true });
    if (deja) {
      setC(deja);
      charger(deja);
    } else if (SITE.gaId || SITE.ads.id || essai()) setEtat("attend");
    const ouvrir = () => ouvrirFenetre(choix.current);
    window.addEventListener("ouvrir-cookies", ouvrir);
    return () => window.removeEventListener("ouvrir-cookies", ouvrir);
  }, []);

  useEffect(() => {
    setCalme(false);
    if (etat !== "attend" || SANS.test(ici)) return;
    const vus = new Set<Element>();
    const o = new IntersectionObserver(
      (l) => {
        l.forEach((e) => (e.isIntersecting ? vus.add(e.target) : vus.delete(e.target)));
        setCalme(!vus.size);
      },
      { root: document, rootMargin: "-64px 0px 0px 0px" }, // 64 : l'en-tête
    );
    // le temps que la nouvelle page soit dessinée
    const t = setTimeout(() => document.querySelectorAll(SCENES).forEach((x) => o.observe(x)), 250);
    return () => {
      clearTimeout(t);
      o.disconnect();
    };
  }, [ici, etat]);

  const repondre = (n: Choix) => {
    const avant = lire();
    try {
      localStorage.setItem(CLE, JSON.stringify({ ...n, t: Date.now() }));
    } catch {
      /* navigation privée : on redemandera */
    }
    setC(n);
    setEtat((x) => (x ? "fait" : ""));
    choix.current?.close();
    if (avant && ((avant.mesure && !n.mesure) || (avant.pub && !n.pub))) {
      effacer();
      if (!MAQUETTE) location.reload(); // la seule façon sûre d'arrêter Google tout de suite
    } else charger(n);
  };
  const rien = { mesure: false, pub: false },
    la = etat === "attend" && calme;

  return (
    <>
      <i className="cookies-haut" aria-hidden="true" />
      {etat && (
        <section className={"cookies" + (la ? " la" : "")} inert={!la} aria-label="Cookies">
          <svg viewBox="0 0 390 50" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path className="v-or" d={TITRE.or} />
            <path className="v-bleu" d={TITRE.bleu} />
          </svg>
          <p>
            <strong>Cookies.</strong> Avec votre accord, on compte les visites et on suit nos annonces.
          </p>
          <div>
            <button type="button" onClick={() => repondre(rien)}>
              Refuser
            </button>
            <button type="button" onClick={() => repondre(demande)}>
              Accepter
            </button>
            <button type="button" className="lien" onClick={() => ouvrirFenetre(choix.current)}>
              Choisir
            </button>
          </div>
        </section>
      )}

      <dialog
        ref={choix}
        className="feuille cookies-choix"
        aria-labelledby="cookies-titre"
        onClick={(e) => e.target === choix.current && choix.current?.close()}
      >
        <div className="feuille-in">
          <header>
            <h2 id="cookies-titre">Vos cookies</h2>
            <button type="button" className="rond" onClick={() => choix.current?.close()} aria-label="Fermer">
              <X size={22} aria-hidden />
            </button>
          </header>
          <ul>
            <li>
              <div>
                <strong>Nécessaires</strong>
                <span>Votre panier, votre taille de lit et votre commande en cours.</span>
              </div>
              <em>Toujours actifs</em>
            </li>
            {demande.mesure && (
              <li>
                <label htmlFor="c-mesure">
                  <strong>Mesure des visites</strong>
                  <span>Google Analytics compte les visites, pour améliorer le site.</span>
                </label>
                <input id="c-mesure" type="checkbox" role="switch" checked={c.mesure} onChange={(e) => setC({ ...c, mesure: e.target.checked })} />
              </li>
            )}
            {demande.pub && (
              <li>
                <label htmlFor="c-pub">
                  <strong>Publicité</strong>
                  <span>Google Ads nous dit si une annonce a amené une commande.</span>
                </label>
                <input id="c-pub" type="checkbox" role="switch" checked={c.pub} onChange={(e) => setC({ ...c, pub: e.target.checked })} />
              </li>
            )}
          </ul>
          {demande.mesure || demande.pub ? (
            <div className="cookies-boutons">
              <button type="button" className="bouton" onClick={() => repondre(c)}>
                Garder mon choix
              </button>
              <button type="button" className="bouton bouton-ligne" onClick={() => repondre(rien)}>
                Tout refuser
              </button>
              <button type="button" className="bouton bouton-ligne" onClick={() => repondre(demande)}>
                Tout accepter
              </button>
              <Link href="/cookies" onClick={() => choix.current?.close()}>
                En savoir plus
              </Link>
            </div>
          ) : (
            <>
              <p>Le site n'utilise aucun autre cookie pour le moment.</p>
              <button type="button" className="bouton" onClick={() => choix.current?.close()}>
                Fermer
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
