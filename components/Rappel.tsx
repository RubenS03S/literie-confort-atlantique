"use client";
// Le client hésite : un prénom, un numéro, on le rappelle. Un bouton qui porte data-sujet="…" dit de quoi il s'agit.
import { useEffect, useState } from "react";
import { CheckCircle, Phone } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { envoyer } from "@/lib/boutique";
import Titre from "./Titre";
import Vague from "./Vague";

/** Un prénom, un numéro : le formulaire le plus court possible. Sert en bas des pages et dans « Composez votre lit ». */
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
    setEtat((await envoyer(d)) ? "ok" : "erreur");
  }
  if (etat === "ok")
    return (
      <p className="rappel-ok" role="status">
        <CheckCircle size={30} weight="fill" aria-hidden /> {merci}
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
type Props = { sujet?: string; message: string; bouton?: string; merci?: string; id?: string };

export default function Rappel({ titre = "Un doute ? On vous rappelle.", fauteuil = false }: { titre?: string; fauteuil?: boolean }) {
  const [sujet, setSujet] = useState("");
  useEffect(() => {
    const noter = (e: MouseEvent) => {
      const x = (e.target as Element).closest<HTMLElement>("[data-sujet]")?.dataset.sujet;
      if (x) setSujet(x);
    };
    document.addEventListener("click", noter);
    return () => document.removeEventListener("click", noter);
  }, []);
  return (
    <section className="bloc rappel avec-vague sur-bleu" id="rappel">
      <Vague sens={-1} />
      <div className="in">
        <div>
          <Titre>{titre}</Titre>
          <p>
            {fauteuil
              ? "Dites-nous pour qui il est, on vous dit quel fauteuil prendre."
              : "Dites-nous comment vous dormez, on vous dit quel matelas prendre et à quel prix."}
          </p>
          {SITE.telephone && (
            <a className="bouton bouton-ligne" href={`tel:${SITE.telephoneLien}`}>
              <Phone size={20} aria-hidden /> {SITE.telephone}
            </a>
          )}
        </div>
        <FormulaireRappel sujet={sujet} message={"Demande de rappel depuis le site" + (sujet ? " : " + sujet : "")} />
      </div>
      <Vague bas />
    </section>
  );
}
