"use client";
// La petite feuille qui monte du bas : « Quelle taille ? ». Le client touche sa taille, c'est dans le panier.
import { createContext, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X } from "@phosphor-icons/react/dist/ssr";
import { euros, type Produit, type Taille } from "@/data/catalogue";
import { VUES } from "@/data/images";
import { TAILLES_LIT, enCm } from "@/lib/boutique";
import { usePanier } from "./boutique/Panier";
import { useMaTaille } from "./MaTaille";

const Contexte = createContext<(p: Produit) => void>(() => {});
/** Ouvre la feuille des tailles pour un produit. */
export const useFeuilleTaille = () => useContext(Contexte);

export function FeuilleTailleFournisseur({ children }: { children: React.ReactNode }) {
  const [p, setP] = useState<Produit | null>(null);
  const { ajouter } = usePanier();
  const { choisir } = useMaTaille();
  const feuille = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (p && feuille.current && !feuille.current.open) feuille.current.showModal();
  }, [p]);
  const fermer = () => feuille.current?.close();
  const prendre = (t: Taille) => {
    if (TAILLES_LIT.some((x) => x.dim === t.dimensions)) choisir(t.dimensions);
    fermer();
    ajouter([{ slug: p!.slug, dim: t.dimensions, qte: 1 }]);
  };
  const couleurs = p?.rayon === "fauteuils-releveurs";
  return (
    <Contexte.Provider value={setP}>
      {children}
      <dialog
        ref={feuille}
        className="feuille"
        aria-labelledby="feuille-titre"
        onClose={() => setP(null)}
        onClick={(e) => e.target === feuille.current && fermer()}
      >
        {p && (
          <div className="feuille-in">
            <header>
              <div>
                <h2 id="feuille-titre">{couleurs ? "Quelle couleur ?" : "Quelle taille ?"}</h2>
                <p>{p.nom}</p>
              </div>
              <button type="button" className="rond" onClick={fermer} aria-label="Fermer">
                <X size={22} aria-hidden />
              </button>
            </header>
            <ul>
              {p.tailles.map((t) => {
                const lit = TAILLES_LIT.find((x) => x.dim === t.dimensions);
                const vue = couleurs ? VUES[p.slug].find((v) => v.couleur === t.dimensions) : undefined;
                const contenu = (
                  <>
                    {vue && <img src={vue.petite} alt="" width={72} height={54} />}
                    <span className="feuille-nom">
                      <strong>{enCm(t.dimensions)}</strong>
                      {lit && <small>{lit.nom}</small>}
                    </span>
                    <span className="feuille-prix">
                      {t.prix !== null ? euros(t.prix) : "Prix sur demande"}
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
        )}
      </dialog>
    </Contexte.Provider>
  );
}
