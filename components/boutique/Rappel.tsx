"use client";
// Le client hésite : deux champs, on le rappelle. Le numéro s'affiche dès qu'il est rempli dans data/site.ts.
import { useEffect, useState } from "react";
import { Phone, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { envoyer } from "@/lib/boutique";
import { usePanier } from "./Panier";

export default function Rappel() {
  const [etat, setEtat] = useState<"" | "envoi" | "ok" | "erreur" | "tel">(""), [sujet, setSujet] = useState("");
  usePanier();
  // un bouton « Être rappelé » avec data-sujet : la demande dit de quoi il s'agit
  useEffect(() => { const f = (e: MouseEvent) => { const x = (e.target as Element).closest<HTMLElement>("[data-sujet]")?.dataset.sujet; if (x) setSujet(x); }; document.addEventListener("click", f); return () => document.removeEventListener("click", f); }, []);
  async function valider(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget, d = new FormData(f);
    if (String(d.get("telephone")).replace(/\D/g, "").length < 10) { setEtat("tel"); (f.elements.namedItem("telephone") as HTMLInputElement).focus(); return; }
    setEtat("envoi"); setEtat((await envoyer(d)) ? "ok" : "erreur");
  }
  return (
    <section className="pl rap" id="rappel">
      <div className="in rap-g">
        <div><h2>Vous hésitez ? On vous rappelle.</h2><p>Dites-nous comment vous dormez, on vous dit quel matelas prendre et à quel prix. Sans pousser au plus cher.</p>
          {SITE.telephone && <a className="bouton bouton-ligne" href={`tel:${SITE.telephoneLien}`}><Phone size={20} aria-hidden /> {SITE.telephone}</a>}</div>
        {etat === "ok" ? <p className="rap-ok" role="status"><CheckCircle size={30} weight="fill" aria-hidden /> C'est noté, on vous rappelle.</p> : (
          <form method="post" action="/api/commande" onSubmit={valider} noValidate>
            <input type="hidden" name="type" value="contact" /><input type="hidden" name="message" value={"Demande de rappel depuis le site" + (sujet ? " : " + sujet : "")} />
            <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="cache" aria-hidden="true" />
            {sujet && <p className="rap-s">Pour : <strong>{sujet}</strong></p>}
            <label htmlFor="rap-nom">Votre prénom<input id="rap-nom" name="nom" autoComplete="given-name" /></label>
            <label htmlFor="rap-tel">Votre téléphone<input id="rap-tel" name="telephone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={etat === "tel"} aria-describedby="rap-err" /></label>
            <button className="bouton bouton-or" disabled={etat === "envoi"}>{etat === "envoi" ? "Envoi…" : "Être rappelé"}</button>
            <p id="rap-err" className="err" aria-live="polite">{etat === "tel" ? "Il manque des chiffres dans le numéro." : etat === "erreur" ? "L'envoi n'est pas parti. Réessayez dans une minute." : ""}</p>
          </form>)}
      </div>
    </section>
  );
}
