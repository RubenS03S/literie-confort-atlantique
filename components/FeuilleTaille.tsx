"use client";
// La petite feuille qui monte du bas. D'abord « Quelle taille ? » : on touche sa taille.
// Puis la même feuille confirme « C'est dans votre panier », avec un seul bouton doré : Commander. Rien d'autre ne s'ouvre.
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Truck, X } from "@phosphor-icons/react/dist/ssr";
import { euros, sansPrix, type Produit, type Taille } from "@/data/catalogue";
import { articleDe } from "@/data/vitrine";
import { TAILLES_LIT, enCm, oreillersSeuls, taille, trouver } from "@/lib/boutique";
import { ouvrirFenetre } from "@/lib/fenetre";
import { AvecSommier, usePanier } from "./boutique/Panier";
import { useMaTaille } from "./MaTaille";
import Vignette from "./Vignette";

const Contexte = createContext<(p: Produit) => void>(() => {});
/** Ouvre la feuille des tailles pour un produit. */
export const useFeuilleTaille = () => useContext(Contexte);
// côté serveur, useLayoutEffect ne sert à rien et React le signale
const useAvantDessin = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function FeuilleTailleFournisseur({ children }: { children: React.ReactNode }) {
  const [p, setP] = useState<Produit | null>(null);
  const { ajouter, ajout, finAjout, ouvrir, lignes, nombre, total } = usePanier();
  const { choisir } = useMaTaille();
  const feuille = useRef<HTMLDialogElement>(null);
  const hauteur = useRef(0);
  const ouverte = !!(p || ajout);
  useEffect(() => {
    if (ouverte) ouvrirFenetre(feuille.current);
  }, [ouverte]);
  // des tailles à la confirmation, la feuille change de hauteur en douceur
  useAvantDessin(() => {
    const f = feuille.current,
      avant = hauteur.current;
    if (!f?.open || !avant || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const apres = f.offsetHeight;
    if (Math.abs(apres - avant) > 4) f.animate([{ height: `${avant}px` }, { height: `${apres}px` }], { duration: 300, easing: "cubic-bezier(.2, .8, .2, 1)" });
  }, [ajout]);
  const fermer = () => feuille.current?.close();
  const prendre = (t: Taille) => {
    if (TAILLES_LIT.some((x) => x.dim === t.dimensions)) choisir(t.dimensions);
    hauteur.current = feuille.current?.offsetHeight || 0;
    ajouter([{ slug: p!.slug, dim: t.dimensions, qte: 1 }]);
  };
  const couleurs = p?.rayon === "fauteuils-releveurs";
  const pris = ajout && trouver(ajout.slug);
  return (
    <Contexte.Provider value={setP}>
      {children}
      <dialog
        ref={feuille}
        className="feuille"
        aria-labelledby="feuille-titre"
        onClose={() => {
          hauteur.current = 0;
          setP(null);
          finAjout();
        }}
        onClick={(e) => e.target === feuille.current && fermer()}
      >
        {ajout && pris ? (
          <div className="feuille-in ajoute" key="ajoute">
            <header>
              <i className="ajoute-ok" aria-hidden="true">
                <Check size={22} weight="bold" />
              </i>
              <h2 id="feuille-titre">C'est dans votre panier</h2>
              <button type="button" className="rond" onClick={fermer} aria-label="Fermer">
                <X size={22} aria-hidden />
              </button>
            </header>
            <div className="ajoute-article">
              <Vignette slug={ajout.slug} dim={ajout.dim} />
              <p>
                <strong>{articleDe(ajout.slug).nom}</strong>
                <span>{enCm(ajout.dim)}</span>
              </p>
              <b>{euros(taille(pris, ajout.dim)?.prix || 0)}</b>
            </div>
            <p className="ajoute-total">
              {nombre > 1 && (
                <>
                  {nombre} articles, <strong>{euros(total)}</strong>.{" "}
                </>
              )}
              <Truck size={22} aria-hidden /> <b>Livraison gratuite</b>
              {pris.rayon === "fauteuils-releveurs" ? ", installation et branchement compris." : ", installation et reprise de l'ancien comprises."}
            </p>
            <AvecSommier />
            {oreillersSeuls(lignes) ? (
              <button
                type="button"
                className="bouton bouton-or large"
                onClick={() => {
                  fermer();
                  ouvrir(true);
                }}
              >
                Voir mon panier
              </button>
            ) : (
              <Link className="bouton bouton-or large" href="/commander" onClick={fermer}>
                Commander
              </Link>
            )}
            <button type="button" className="bouton bouton-ligne large" onClick={fermer}>
              Continuer mes achats
            </button>
          </div>
        ) : (
          p && (
            <div className="feuille-in" key="tailles">
              <header>
                <Vignette slug={p.slug} />
                <div>
                  <h2 id="feuille-titre">{couleurs ? "Quelle couleur\u00a0?" : "Quelle taille\u00a0?"}</h2>
                  <p>{articleDe(p.slug).nom}</p>
                </div>
                <button type="button" className="rond" onClick={fermer} aria-label="Fermer">
                  <X size={22} aria-hidden />
                </button>
              </header>
              <ul className={p.tailles.length > 5 ? "deux" : ""}>
                {p.tailles.map((t) => {
                  const lit = TAILLES_LIT.find((x) => x.dim === t.dimensions);
                  const contenu = (
                    <>
                      {couleurs && <Vignette slug={p.slug} dim={t.dimensions} />}
                      <span className="feuille-nom">
                        <strong>{enCm(t.dimensions)}</strong>
                        {lit && <small>{lit.nom}</small>}
                      </span>
                      <span className="feuille-prix">
                        {t.prix !== null ? euros(t.prix) : sansPrix(p)}
                        {t.exemple && <small>prix d'exemple</small>}
                      </span>
                    </>
                  );
                  return (
                    <li key={t.dimensions}>
                      {t.prix !== null ? (
                        <button type="button" onClick={() => prendre(t)}>
                          {contenu}
                        </button>
                      ) : (
                        <Link href={`/commander?produit=${p.slug}&taille=${encodeURIComponent(t.dimensions)}`} onClick={fermer}>
                          {contenu}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
              {!couleurs && <p className="feuille-aide">À deux, prenez au moins 140 de large.</p>}
            </div>
          )
        )}
      </dialog>
    </Contexte.Provider>
  );
}
