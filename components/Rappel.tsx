"use client";
// Joindre la boutique : dans l'or, le numéro ; dans la vague bleue, le formulaire le plus court possible. Un prénom, un numéro, on rappelle.
// Cette case vient tout de suite après les articles, sur toutes les pages. De partout ailleurs, on a la même chose en un geste : Joindre.tsx.
import { useState } from "react";
import { CheckCircle, Phone } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { envoyer } from "@/lib/boutique";
import { mesurer } from "@/lib/mesure";
import { fr } from "@/lib/typo";
import { DEBOUT, MER } from "@/lib/vague";

type Props = { sujet?: string; message: string; bouton?: string; merci?: string; id?: string };

/** Un prénom, un numéro. Sert dans cette case, dans la feuille « Une question ? » et dans « Composez votre lit ». */
export function FormulaireRappel({ sujet, message, bouton = "Être rappelé", merci = "C'est noté, on vous rappelle.", id = "rappel" }: Props) {
  const [etat, setEtat] = useState<"" | "envoi" | "ok" | "erreur" | "tel">("");
  async function valider(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const d = new FormData(f);
    if (String(d.get("telephone")).replace(/\D/g, "").length < 10) {
      setEtat("tel");
      (f.elements.namedItem("telephone") as HTMLInputElement).focus();
      return;
    }
    setEtat("envoi");
    const ok = await envoyer(d);
    if (ok) mesurer("demande");
    setEtat(ok ? "ok" : "erreur");
  }
  if (etat === "ok")
    return (
      <p className="rappel-ok" role="status">
        <CheckCircle size={30} weight="fill" aria-hidden />
        <span>
          {merci} <small>Depuis le {SITE.telephone}.</small>
        </span>
      </p>
    );
  return (
    <form method="post" action="/api/commande" onSubmit={valider} noValidate>
      <input type="hidden" name="type" value="contact" />
      <input type="hidden" name="message" value={message} />
      <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="cache" aria-hidden="true" />
      {sujet && (
        <p className="rappel-sujet">
          Pour : <strong>{sujet}</strong>
        </p>
      )}
      <label htmlFor={`${id}-nom`}>
        Votre prénom
        <input id={`${id}-nom`} name="nom" autoComplete="given-name" />
      </label>
      <label htmlFor={`${id}-tel`}>
        Votre téléphone
        <input id={`${id}-tel`} name="telephone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={etat === "tel"} aria-describedby={`${id}-err`} />
      </label>
      <button className="bouton bouton-or" disabled={etat === "envoi"}>
        {etat === "envoi" ? "Envoi…" : bouton}
      </button>
      <p id={`${id}-err`} className="err" aria-live="polite">
        {etat === "tel" ? "Il manque des chiffres dans le numéro." : etat === "erreur" ? "L'envoi n'est pas parti. Réessayez dans une minute." : ""}
      </p>
    </form>
  );
}

type Case = { titre?: string; texte?: string; /** sur les pages des fauteuils */ fauteuil?: boolean };
export default function Rappel({ titre = "Une question ?", texte, fauteuil }: Case) {
  return (
    <aside className="rappel" id="rappel" aria-labelledby="rappel-titre">
      <div className="rappel-or">
        <h2 id="rappel-titre">{fr(titre)}</h2>
        <p>
          {texte ||
            (fauteuil ? "Dites-nous pour qui il est, on vous dit quel fauteuil prendre." : "Dites-nous comment vous dormez, on vous dit quel matelas prendre.")}
        </p>
        {SITE.telephone && (
          <a className="bouton rappel-tel" href={`tel:${SITE.telephoneLien}`}>
            <Phone size={22} weight="fill" aria-hidden /> {SITE.telephone}
          </a>
        )}
        <small>{fr(SITE.horaires)}</small>
      </div>
      <div className="rappel-bleu">
        <svg className="rappel-vague" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="v-or" d={MER.or} />
          <path className="v-filet" d={MER.filet} />
          <path className="v-corps" d={MER.corps} />
        </svg>
        <svg className="rappel-debout" viewBox="340 0 60 1200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="v-or" d={DEBOUT.or} />
          <path className="v-filet" d={DEBOUT.filet} />
          <path className="v-corps" d={DEBOUT.bleu} />
        </svg>
        <h3>Ou on vous rappelle</h3>
        <FormulaireRappel message="Demande de rappel depuis le site" />
      </div>
    </aside>
  );
}
