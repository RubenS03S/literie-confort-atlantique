"use client";
// Panier : gardé dans le navigateur du client (localStorage), tiroir latéral, vente complémentaire.
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ShoppingBag, X, Minus, Plus, Check } from "@phosphor-icons/react/dist/ssr";
import { ENSEMBLE, euros } from "@/data/catalogue";
import { articleDe } from "@/data/vitrine";
import { trouver, taille, enCm, oreillersSeuls, sommierPour } from "@/lib/boutique";
import { ouvrirFenetre } from "@/lib/fenetre";
import { SITE } from "@/data/site";
import { fr } from "@/lib/typo";
import Vignette from "../Vignette";
import Eco from "./Eco";

export type Ligne = { slug: string; dim: string; qte: number };
type Ctx = {
  lignes: Ligne[];
  total: number;
  nombre: number;
  ouvert: boolean;
  ouvrir: (v: boolean) => void;
  ajouter: (l: Ligne[], photo?: string) => void;
  /** l'article qu'on vient d'ajouter : la feuille du bas le confirme (FeuilleTaille.tsx) */ ajout: Ligne | null;
  finAjout: () => void;
  photo: string | null; // la photo du lit composé
  changer: (slug: string, dim: string, qte: number) => void;
  /** `ecran: false` vide le panier gardé sans toucher à l'écran : la page change juste après */ vider: (ecran?: boolean) => void;
};
const PanierCtx = createContext<Ctx | null>(null);
export const usePanier = () => {
  const c = useContext(PanierCtx);
  if (!c) throw new Error("usePanier doit être utilisé dans <PanierFournisseur>");
  return c;
};
const CLE = "lca-panier";
const prixLigne = (l: Ligne) => {
  const p = trouver(l.slug);
  return (p && taille(p, l.dim)?.prix) || 0;
};

export function PanierFournisseur({ children }: { children: React.ReactNode }) {
  const [lignes, setLignes] = useState<Ligne[]>([]);
  const [pret, setPret] = useState(false);
  const [ouvert, ouvrir] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [ajout, setAjout] = useState<Ligne | null>(null);
  useEffect(() => {
    try {
      setPhoto(sessionStorage.getItem("lca-photo"));
    } catch {
      /* pas grave */
    }
  }, []);
  useEffect(() => {
    const lire = () => {
      try {
        const v = JSON.parse(localStorage.getItem(CLE) || "[]");
        if (Array.isArray(v)) setLignes(v.filter((l) => l && l.qte > 0 && prixLigne(l) > 0));
      } catch {
        /* navigation privée : panier en mémoire seulement */
      }
    };
    lire();
    setPret(true);
    // la touche Retour peut ressortir la page telle qu'elle était : on relit le panier, il a pu être vidé par la commande
    const revient = (e: PageTransitionEvent) => e.persisted && lire();
    window.addEventListener("pageshow", revient);
    return () => window.removeEventListener("pageshow", revient);
  }, []);
  useEffect(() => {
    if (pret)
      try {
        localStorage.setItem(CLE, JSON.stringify(lignes));
      } catch {
        /* idem */
      }
  }, [lignes, pret]);
  useEffect(() => {
    if (pret && !lignes.length) {
      setPhoto(null);
      try {
        sessionStorage.removeItem("lca-photo");
      } catch {
        /* pas grave */
      }
    }
  }, [lignes, pret]); // panier vidé : la photo du lit s'en va avec

  const valeur = useMemo<Ctx>(
    () => ({
      lignes,
      ouvert,
      ouvrir,
      photo,
      ajout,
      finAjout: () => setAjout(null),
      nombre: lignes.reduce((n, l) => n + l.qte, 0),
      total: lignes.reduce((n, l) => n + l.qte * prixLigne(l), 0),
      ajouter: (nouv, ph) => {
        if (ph) {
          setPhoto(ph);
          try {
            sessionStorage.setItem("lca-photo", ph);
          } catch {
            /* pas grave */
          }
        }
        setLignes((av) => {
          const s = av.map((l) => ({ ...l }));
          for (const n of nouv) {
            if (!prixLigne(n)) continue;
            const e = s.find((l) => l.slug === n.slug && l.dim === n.dim);
            if (e) e.qte = Math.min(9, e.qte + n.qte);
            else s.push({ ...n });
          }
          return s;
        });
        // un article tout seul : la feuille du bas confirme. Un lit composé : le panier s'ouvre, on voit tout.
        if (nouv.length === 1 && !ph && !ouvert) setAjout(nouv[0]);
        else ouvrir(true);
      },
      changer: (slug, dim, qte) =>
        setLignes((av) => av.map((l) => (l.slug === slug && l.dim === dim ? { ...l, qte: Math.min(9, qte) } : l)).filter((l) => l.qte > 0)),
      vider: (ecran = true) => {
        try {
          localStorage.setItem(CLE, "[]"); // tout de suite : la page change juste après
          sessionStorage.removeItem("lca-photo");
        } catch {
          /* navigation privée */
        }
        if (ecran) setLignes([]);
      },
    }),
    [lignes, ouvert, photo, ajout],
  );
  return (
    <PanierCtx.Provider value={valeur}>
      {children}
      <TiroirPanier />
    </PanierCtx.Provider>
  );
}

export function BoutonPanier() {
  const { nombre, ouvrir } = usePanier();
  return (
    <button type="button" className="b-panier" onClick={() => ouvrir(true)} aria-haspopup="dialog">
      <ShoppingBag size={24} aria-hidden />
      <span className="b-panier-txt">Panier</span>
      {nombre > 0 && (
        <span className="b-panier-n">
          {nombre}
          <span className="visually-hidden"> article{nombre > 1 ? "s" : ""}</span>
        </span>
      )}
    </button>
  );
}

export function LignesPanier({ modifiable = true }: { modifiable?: boolean }) {
  const { lignes, changer } = usePanier();
  return (
    <ul className="pan-lignes">
      {lignes.map((l) => {
        const nom = articleDe(l.slug).nom;
        return (
          <li key={l.slug + l.dim}>
            <Vignette slug={l.slug} dim={l.dim} />
            <div>
              <strong>{nom}</strong>
              <span className="petit">
                {enCm(l.dim)}
                {!modifiable && ` × ${l.qte}`}
              </span>
              {modifiable && (
                <div className="qte">
                  <button type="button" onClick={() => changer(l.slug, l.dim, l.qte - 1)} aria-label={l.qte === 1 ? `Retirer ${nom}` : `Un ${nom} de moins`}>
                    <Minus size={16} aria-hidden />
                  </button>
                  <span aria-live="polite">{l.qte}</span>
                  <button type="button" onClick={() => changer(l.slug, l.dim, l.qte + 1)} disabled={l.qte >= 9} aria-label={`Un ${nom} de plus`}>
                    <Plus size={16} aria-hidden />
                  </button>
                </div>
              )}
            </div>
            <span className="pan-prix">{euros(prixLigne(l) * l.qte)}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function Recap() {
  const { total, lignes } = usePanier(),
    eco = lignes.reduce((n, l) => {
      const p = trouver(l.slug);
      return n + l.qte * ((p && taille(p, l.dim)?.eco) || 0);
    }, 0);
  return (
    <dl className="recap">
      {["Livraison à 100 km de Nantes", "Montage et installation", "Reprise de l'ancienne literie"].map((t) => (
        <div key={t}>
          <dt>{t}</dt>
          <dd>Gratuit</dd>
        </div>
      ))}
      <div className="recap-total">
        <dt>Total TTC</dt>
        <dd>
          {euros(total)}
          <Eco n={eco} />
        </dd>
      </div>
    </dl>
  );
}

/** Un matelas sans sommier : on propose le sommier de la même taille, une ligne et un bouton, rien de plus.
 *  Avec le matelas mousse, c'est l'offre matelas + sommier qui prend sa place : elle est moins chère que les deux séparés. */
export function AvecSommier() {
  const { lignes, ajouter, changer } = usePanier();
  if (lignes.some((l) => l.slug === ENSEMBLE.slug || trouver(l.slug)?.rayon === "sommiers")) return null;
  const m = lignes.findLast((l) => trouver(l.slug)?.rayon === "matelas");
  if (!m) return null;
  const s = sommierPour(m.slug),
    offre = s === ENSEMBLE.slug,
    p = trouver(s),
    prix = (p && taille(p, m.dim)?.prix) || 0,
    plus = offre ? prix - prixLigne(m) : prix;
  if (!prix || plus <= 0) return null;
  return (
    <div className="pan-idee">
      <Vignette slug={offre ? "sommier-cadre-a-lattes" : s} dim={m.dim} />
      <p>
        <strong>Avec le sommier ?</strong>
        <span>+ {euros(plus)}</span>
      </p>
      <button
        type="button"
        className="bouton bouton-ligne"
        aria-label={`Ajouter le sommier en ${enCm(m.dim)}, ${euros(plus)}`}
        onClick={() => {
          ajouter([{ slug: s, dim: m.dim, qte: m.qte }]);
          if (offre) changer(m.slug, m.dim, 0);
        }}
      >
        Ajouter
      </button>
    </div>
  );
}

function TiroirPanier() {
  const { lignes, ouvert, ouvrir, photo } = usePanier();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (ouvert) ouvrirFenetre(d);
    if (!ouvert && d.open) d.close();
  }, [ouvert]);
  const lit = lignes.some((l) => ["matelas", "sommiers"].includes(trouver(l.slug)!.rayon));
  return (
    <dialog
      ref={ref}
      className="tiroir"
      aria-labelledby="tiroir-titre"
      onClose={() => ouvrir(false)}
      onClick={(e) => e.target === ref.current && ouvrir(false)}
    >
      <div className="tiroir-in">
        <header>
          <h2 id="tiroir-titre">Votre panier</h2>
          <button type="button" className="rond" onClick={() => ouvrir(false)} aria-label="Fermer le panier">
            <X size={22} aria-hidden />
          </button>
        </header>
        {lignes.length === 0 ? (
          <div className="pan-vide">
            <p>Votre panier est vide.</p>
            <Link href="/matelas" className="bouton" onClick={() => ouvrir(false)}>
              Voir les matelas
            </Link>
          </div>
        ) : (
          <>
            <div className="tiroir-corps">
              {lit && photo && <img className="pan-photo" src={photo} alt="Le lit que vous avez composé" width={360} height={240} />}
              <LignesPanier />
              <AvecSommier />
            </div>
            <footer>
              {oreillersSeuls(lignes) ? (
                <OreillersSeuls />
              ) : (
                <>
                  <Recap />
                  <Link href="/commander" className="bouton bouton-or large" onClick={() => ouvrir(false)}>
                    Commander
                  </Link>
                  <p className="petit centre">
                    <Check size={16} aria-hidden /> 14 jours pour changer d'avis, retour à vos frais
                  </p>
                </>
              )}
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}

/** Des oreillers sans literie : on les apporte avec une livraison, alors on s'appelle. */
export function OreillersSeuls() {
  const { ouvrir } = usePanier();
  return (
    <div className="pan-seul">
      <p>
        <strong>Les oreillers arrivent avec votre literie</strong>Pour des oreillers seuls, appelez-nous.
      </p>
      {SITE.telephone && (
        <a className="bouton bouton-or large" href={`tel:${SITE.telephoneLien}`}>
          Appeler le {SITE.telephone.replace(/ /g, "\u00a0")}
        </a>
      )}
      <Link href="/matelas" className="bouton bouton-ligne large" onClick={() => ouvrir(false)}>
        Voir les matelas
      </Link>
    </div>
  );
}
