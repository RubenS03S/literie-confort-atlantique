"use client";
// Le client hésite : un prénom, un numéro, on le rappelle. Un bouton qui porte data-sujet="…" dit de quoi il s'agit.
import { useEffect, useState } from "react";
import { CheckCircle, Phone } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { envoyer } from "@/lib/boutique";

export default function Rappel({ titre = "Un doute ? On vous rappelle.", fauteuil = false }: { titre?: string; fauteuil?: boolean }) {
  const [etat, setEtat] = useState<"" | "envoi" | "ok" | "erreur" | "tel">("");
  const [sujet, setSujet] = useState("");
  useEffect(() => {
    const noter = (e: MouseEvent) => {
      const x = (e.target as Element).closest<HTMLElement>("[data-sujet]")?.dataset.sujet;
      if (x) setSujet(x);
    };
    document.addEventListener("click", noter);
    return () => document.removeEventListener("click", noter);
  }, []);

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

  return (
    <section className="bloc rappel" id="rappel">
      <div className="in">
        <div>
          <h2>{titre}</h2>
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
        {etat === "ok" ? (
          <p className="rappel-ok" role="status">
            <CheckCircle size={30} weight="fill" aria-hidden /> C'est noté, on vous rappelle.
          </p>
        ) : (
          <form method="post" action="/api/commande" onSubmit={valider} noValidate>
            <input type="hidden" name="type" value="contact" />
            <input type="hidden" name="message" value={"Demande de rappel depuis le site" + (sujet ? " : " + sujet : "")} />
            <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="cache" aria-hidden="true" />
            {sujet && (
              <p className="rappel-sujet">
                Pour : <strong>{sujet}</strong>
              </p>
            )}
            <label htmlFor="rappel-nom">
              Votre prénom
              <input id="rappel-nom" name="nom" autoComplete="given-name" />
            </label>
            <label htmlFor="rappel-tel">
              Votre téléphone
              <input
                id="rappel-tel"
                name="telephone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                aria-invalid={etat === "tel"}
                aria-describedby="rappel-err"
              />
            </label>
            <button className="bouton bouton-or" disabled={etat === "envoi"}>
              {etat === "envoi" ? "Envoi…" : "Être rappelé"}
            </button>
            <p id="rappel-err" className="err" aria-live="polite">
              {etat === "tel" ? "Il manque des chiffres dans le numéro." : etat === "erreur" ? "L'envoi n'est pas parti. Réessayez dans une minute." : ""}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
