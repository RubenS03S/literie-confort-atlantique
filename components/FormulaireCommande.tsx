"use client";
// Demander un prix, avec le moins de questions possible (l'adresse et l'ancien lit se voient au téléphone) : pour un article sans prix affiché, ou quand le client ne sait pas encore quoi choisir.
import { useEffect, useState } from "react";
import { PRODUITS } from "@/data/catalogue";
import { Erreur, useEnvoi } from "./useEnvoi";

export default function FormulaireCommande() {
  const [produit, setProduit] = useState("");
  const [taille, setTaille] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setProduit(q.get("produit") || "");
    setTaille(q.get("taille") || "");
  }, []);
  const { etat, valider, corrige } = useEnvoi();
  const p = PRODUITS.find((x) => x.slug === produit);
  return (
    <form method="post" action="/api/commande" className="formulaire" id="commande" onSubmit={valider}>
      <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="cache" aria-hidden="true" />
      <input type="hidden" name="type" value="commande" />
      <label>
        Produit
        <select
          name="produit"
          value={produit}
          onChange={(e) => {
            setProduit(e.target.value);
            setTaille("");
          }}
        >
          <option value="">Je ne sais pas encore, j'ai besoin de conseils</option>
          {PRODUITS.map((x) => (
            <option key={x.slug} value={x.slug}>
              {x.nom}
            </option>
          ))}
        </select>
      </label>
      {p && (
        <label>
          Taille
          <select name="taille" value={taille} onChange={(e) => setTaille(e.target.value)} required>
            <option value="">Choisir une taille</option>
            {p.tailles.map((t) => (
              <option key={t.dimensions} value={t.dimensions}>
                {t.dimensions} cm
              </option>
            ))}
          </select>
        </label>
      )}
      <label>
        Votre prénom
        <input name="nom" autoComplete="given-name" required />
      </label>
      <label>
        Votre téléphone
        <input
          name="telephone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          onChange={corrige}
          aria-invalid={etat === "tel"}
          aria-describedby="demande-err"
        />
      </label>
      <label>
        Votre e-mail, pour garder une trace (facultatif)
        <input name="email" type="email" autoComplete="email" />
      </label>
      <label>
        Code postal de livraison
        <input name="cp" inputMode="numeric" pattern="[0-9]{5}" maxLength={5} autoComplete="postal-code" required />
      </label>
      <label>
        Vos précisions (facultatif)
        <textarea name="message" rows={3} />
      </label>
      <Erreur id="demande-err" etat={etat} />
      <button type="submit" className="bouton" disabled={etat === "envoi"}>
        {etat === "envoi" ? "Envoi…" : p?.epuise ? "Être rappelé" : "Demander le prix"}
      </button>
      <p className="mention">
        {p?.epuise
          ? "Cet article est épuisé pour le moment. On vous rappelle pour vous dire s'il revient, ou lequel lui ressemble."
          : "On vous rappelle avec le prix, livraison et installation comprises. Cette demande ne vous engage à rien."}
      </p>
    </form>
  );
}
