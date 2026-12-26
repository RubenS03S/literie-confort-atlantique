"use client";
// « Ma taille » : le client choisit la taille de son lit une seule fois, toute la boutique la garde.
// Le haut de l'accueil, les affiches, l'ajout au panier et les pages des articles la suivent.
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { Produit } from "@/data/catalogue";
import { TAILLES_LIT } from "@/lib/boutique";
import { requete } from "@/lib/nav";

const CLE = "lca-taille";
const Contexte = createContext<{ taille: string; choisir: (t: string) => void }>({ taille: "", choisir: () => {} });
export const useMaTaille = () => useContext(Contexte);

export function MaTailleFournisseur({ children }: { children: React.ReactNode }) {
  const [taille, setTaille] = useState("");
  useEffect(() => {
    try {
      const t = localStorage.getItem(CLE);
      if (t && TAILLES_LIT.some((x) => x.dim === t)) setTaille(t);
    } catch {
      /* navigation privée : la taille n'est pas gardée */
    }
  }, []);
  const choisir = (t: string) => {
    setTaille(t);
    try {
      if (t) localStorage.setItem(CLE, t);
      else localStorage.removeItem(CLE);
    } catch {
      /* idem */
    }
  };
  return <Contexte.Provider value={{ taille, choisir }}>{children}</Contexte.Provider>;
}

/** La taille (ou la couleur) choisie sur la page d'un article : celle de l'adresse, sinon celle déjà donnée ailleurs, sinon la première. */
export function useDimension(p: Produit) {
  const { taille, choisir } = useMaTaille();
  const [dim, setDim] = useState(p.depart || p.tailles[0].dimensions);
  const decide = useRef(false); // elle vient de l'adresse ou d'un appui : on ne la change plus tout seul
  useEffect(() => {
    if (decide.current) return;
    const existe = (x: string | null) => !!x && p.tailles.some((y) => y.dimensions === x);
    const demandee = requete().get("taille");
    if (existe(demandee)) {
      decide.current = true;
      setDim(demandee!);
    } else if (existe(taille)) setDim(taille);
  }, [p, taille]);
  const prendre = (d: string) => {
    decide.current = true;
    setDim(d);
    if (TAILLES_LIT.some((x) => x.dim === d)) choisir(d);
  };
  return { dim, prendre };
}
export type Dimension = ReturnType<typeof useDimension>;
