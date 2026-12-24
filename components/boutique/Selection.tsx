"use client";
// Tous les produits, filtrés par rayon. Sert sur l'accueil et sur chaque rayon (prop `rayon`).
import { useEffect, useState } from "react";
import { PRODUITS } from "@/data/catalogue";
import { TAILLES_LIT } from "@/lib/boutique";
import { requete } from "@/lib/nav";
import Link from "next/link";
import CarteAchat from "./CarteAchat";

const FILTRES = [["", "Tout"], ["matelas", "Matelas"], ["sommiers", "Sommiers"], ["oreillers-couettes", "Oreillers"], ["accessoires-literie", "Surmatelas"], ["fauteuils-releveurs", "Fauteuils"]];

export default function Selection({ rayon, titre = "Choisissez, on s'occupe du reste", children }: { rayon?: string; titre?: string; children?: React.ReactNode }) {
  const [f, setF] = useState("");
  const [dim, setDim] = useState("");
  useEffect(() => { const t = requete().get("taille"); if (t && TAILLES_LIT.some((x) => x.dim === t)) setDim(t); }, []);
  const actif = rayon ?? f;
  const produits = PRODUITS.filter((p) => !actif || p.rayon === actif);
  const avecTailles = produits.some((p) => p.tailles.some((t) => TAILLES_LIT.some((x) => x.dim === t.dimensions)));
  return (
    <section className="pl sel" id="produits">
      <div className="in">
        <h2>{titre}</h2>
        <div className="sel-barre">
          {!rayon && <div className="puces" role="group" aria-label="Rayon">{FILTRES.map(([k, n]) => <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>{n}</button>)}</div>}
          {avecTailles && (
            <label className="sel-taille">Ma taille
              <select value={dim} onChange={(e) => setDim(e.target.value)}><option value="">Toutes les tailles</option>{TAILLES_LIT.map((t) => <option key={t.dim} value={t.dim}>{t.dim} cm</option>)}</select>
            </label>
          )}
        </div>
        <div className={"grille n" + Math.min(produits.length, 4) + (actif ? "" : " tout")}>{produits.map((p) => <CarteAchat key={p.slug} p={p} dimVoulue={dim} />)}
          {children}
          {!actif && <Link className="ca-lit" href="/#lit-complet"><strong>Composez votre lit complet</strong><span>Matelas, sommier et oreillers dans la même taille. Tout arrive le même jour.</span><span className="bouton bouton-or">Composer mon lit</span></Link>}
        </div>
        <p className="visually-hidden" aria-live="polite">{produits.length} produit{produits.length > 1 ? "s" : ""}</p>
      </div>
    </section>
  );
}
