"use client";
// Formulaire de commande. Tant que myPOS n'est pas branché (SITE.paiementEnLigne = false),
// la commande part par e-mail à William, qui rappelle le client pour confirmer et faire payer.
import { useEffect, useState } from "react";
import { PRODUITS } from "@/data/catalogue";

export default function FormulaireCommande() {
  const [produit, setProduit] = useState("");
  const [taille, setTaille] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setProduit(q.get("produit") || "");
    setTaille(q.get("taille") || "");
  }, []);
  const p = PRODUITS.find((x) => x.slug === produit);
  return (
    <form method="post" action="/api/commande" className="formulaire" id="commande">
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
        Nom
        <input name="nom" autoComplete="name" required />
      </label>
      <label>
        Téléphone
        <input name="telephone" type="tel" autoComplete="tel" required />
      </label>
      <label>
        E-mail (pour recevoir la confirmation)
        <input name="email" type="email" autoComplete="email" />
      </label>
      <label>
        Adresse de livraison
        <input name="adresse" autoComplete="street-address" required />
      </label>
      <label>
        Code postal
        <input name="cp" inputMode="numeric" pattern="[0-9]{5}" autoComplete="postal-code" required />
      </label>
      <label>
        Ville
        <input name="ville" autoComplete="address-level2" required />
      </label>
      <label>
        Reprise de l'ancienne literie
        <select name="reprise" defaultValue="oui">
          <option value="oui">Oui, reprenez mon ancienne literie</option>
          <option value="non">Non merci</option>
        </select>
      </label>
      <label>
        Précisions (étage, ascenseur, jours où vous êtes chez vous…)
        <textarea name="message" rows={4} />
      </label>
      <button type="submit" className="bouton">
        Envoyer ma commande
      </button>
      <p className="mention">
        On vous rappelle rapidement pour confirmer votre commande, le paiement et la date de livraison. Livraison gratuite à 100 km autour de Nantes.
      </p>
    </form>
  );
}
