"use client";
// « Laissez un message », sur la page Contact. Sans JavaScript, le formulaire part quand même vers /api/commande.
import { Erreur, useEnvoi } from "./useEnvoi";

export default function FormulaireContact() {
  const { etat, valider, corrige } = useEnvoi();
  return (
    <form method="post" action="/api/commande" className="formulaire" onSubmit={valider}>
      <h2>Ou laissez un message</h2>
      <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="cache" aria-hidden="true" />
      <input type="hidden" name="type" value="contact" />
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
          aria-describedby="contact-err"
        />
      </label>
      <label className="large">
        Votre e-mail, pour garder une trace (facultatif)
        <input name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="off" spellCheck={false} />
      </label>
      <label className="large">
        Votre message
        <textarea name="message" rows={4} />
      </label>
      <Erreur id="contact-err" etat={etat} />
      <button type="submit" className="bouton" disabled={etat === "envoi"}>
        {etat === "envoi" ? "Envoi…" : "Envoyer"}
      </button>
    </form>
  );
}
