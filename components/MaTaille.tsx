"use client";
// « Ma taille » : le client choisit la taille de son lit une seule fois, toute la boutique la garde.
// Les prix des cases, l'ajout au panier et les fiches produit la suivent.
import { createContext, useContext, useEffect, useState } from "react";
import { TAILLES_LIT } from "@/lib/boutique";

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

/** Les boutons de taille au-dessus des cases. */
export function ChoixMaTaille() {
  const { taille, choisir } = useMaTaille();
  return (
    <div className="ma-taille" role="group" aria-labelledby="ma-taille-titre">
      <p id="ma-taille-titre">La taille de votre lit</p>
      <button type="button" aria-pressed={!taille} onClick={() => choisir("")}>
        Toutes
      </button>
      {TAILLES_LIT.map((t) => (
        <button key={t.dim} type="button" aria-pressed={taille === t.dim} onClick={() => choisir(t.dim)}>
          {t.dim}
        </button>
      ))}
    </div>
  );
}
