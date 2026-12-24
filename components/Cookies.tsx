"use client";
// Les cookies, selon les règles de la CNIL :
// - rien de Google ne se charge avant un « oui » ; refuser est aussi simple qu'accepter ;
// - le choix est gardé 6 mois, puis redemandé ; « Gérer les cookies » (pied de page, page Cookies) rouvre le choix à tout moment ;
// - sans numéro Google Analytics ni Google Ads (data/site.ts), le bandeau ne s'affiche pas : il n'y a rien à demander.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SITE } from "@/data/site";

const CLE = "consentement-cookies";
const DUREE = 1000 * 60 * 60 * 24 * 182; // 6 mois
const MAQUETTE = process.env.NEXT_PUBLIC_DEMO === "1"; // la maquette montre le bandeau, mais ne charge jamais rien
const MESURE = MAQUETTE || !!SITE.gaId;
const PUB = MAQUETTE || !!SITE.ads.id;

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
  if (MAQUETTE || !(c.mesure || c.pub) || document.getElementById("google")) return;
  const w = window as Fenetre;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () {
    w.dataLayer!.push(arguments);
  };
  const oui = (x: boolean) => (x ? "granted" : "denied");
  w.gtag("consent", "default", { analytics_storage: oui(c.mesure), ad_storage: oui(c.pub), ad_user_data: oui(c.pub), ad_personalization: oui(c.pub) });
  w.gtag("js", new Date());
  if (c.mesure && SITE.gaId) w.gtag("config", SITE.gaId, { cookie_expires: 60 * 60 * 24 * 395 }); // 13 mois
  if (c.pub && SITE.ads.id) w.gtag("config", SITE.ads.id);
  const s = document.createElement("script");
  s.id = "google";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${(c.mesure && SITE.gaId) || SITE.ads.id}`;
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
  const [bandeau, setBandeau] = useState(false);
  const [c, setC] = useState<Choix>({ mesure: false, pub: false });
  const choix = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const deja = lire();
    if (deja) {
      setC(deja);
      charger(deja);
    } else if (MESURE || PUB) setBandeau(true);
    const ouvrir = () => choix.current?.showModal();
    window.addEventListener("ouvrir-cookies", ouvrir);
    return () => window.removeEventListener("ouvrir-cookies", ouvrir);
  }, []);

  const repondre = (n: Choix) => {
    const avant = lire();
    try {
      localStorage.setItem(CLE, JSON.stringify({ ...n, t: Date.now() }));
    } catch {
      /* navigation privée : on redemandera */
    }
    setC(n);
    setBandeau(false);
    choix.current?.close();
    if (avant && ((avant.mesure && !n.mesure) || (avant.pub && !n.pub))) {
      effacer();
      if (!MAQUETTE) location.reload(); // la seule façon sûre d'arrêter Google tout de suite
    } else charger(n);
  };
  const tout = { mesure: MESURE, pub: PUB };
  const rien = { mesure: false, pub: false };

  return (
    <>
      {bandeau && (
        <section className="cookies" aria-label="Cookies">
          <div>
            <h2>Vos cookies</h2>
            <p>
              Votre panier marche sans rien demander. Avec votre accord, on compte aussi les visites et on vérifie si nos annonces servent.{" "}
              <Link href="/cookies">En savoir plus</Link>
            </p>
          </div>
          <div className="cookies-boutons">
            <button type="button" className="bouton bouton-ligne" onClick={() => repondre(rien)}>
              Tout refuser
            </button>
            <button type="button" className="bouton bouton-ligne" onClick={() => repondre(tout)}>
              Tout accepter
            </button>
            <button type="button" className="lien" onClick={() => choix.current?.showModal()}>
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
          </header>
          <ul>
            <li>
              <div>
                <strong>Nécessaires</strong>
                <span>Votre panier, votre taille de lit et votre commande en cours.</span>
              </div>
              <em>Toujours actifs</em>
            </li>
            {MESURE && (
              <li>
                <label htmlFor="c-mesure">
                  <strong>Mesure des visites</strong>
                  <span>Google Analytics compte les visites, pour améliorer le site.</span>
                </label>
                <input id="c-mesure" type="checkbox" role="switch" checked={c.mesure} onChange={(e) => setC({ ...c, mesure: e.target.checked })} />
              </li>
            )}
            {PUB && (
              <li>
                <label htmlFor="c-pub">
                  <strong>Publicité</strong>
                  <span>Google Ads nous dit si une annonce a amené une commande.</span>
                </label>
                <input id="c-pub" type="checkbox" role="switch" checked={c.pub} onChange={(e) => setC({ ...c, pub: e.target.checked })} />
              </li>
            )}
          </ul>
          {MESURE || PUB ? (
            <div className="cookies-boutons">
              <button type="button" className="bouton" onClick={() => repondre(c)}>
                Enregistrer mon choix
              </button>
              <button type="button" className="bouton bouton-ligne" onClick={() => repondre(rien)}>
                Tout refuser
              </button>
              <button type="button" className="bouton bouton-ligne" onClick={() => repondre(tout)}>
                Tout accepter
              </button>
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
