"use client";
// L'envoi d'un formulaire sans quitter la page : si ça ne part pas, le client garde ce qu'il a écrit et on lui donne le numéro.
import { useState } from "react";
import { SITE } from "@/data/site";
import { envoyer } from "@/lib/boutique";
import { aller } from "@/lib/nav";

export type EtatEnvoi = "" | "envoi" | "tel" | "erreur";

export function useEnvoi() {
  const [etat, setEtat] = useState<EtatEnvoi>("");
  async function valider(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget,
      d = new FormData(f);
    if (String(d.get("telephone")).replace(/\D/g, "").length < 10) {
      setEtat("tel");
      (f.elements.namedItem("telephone") as HTMLInputElement).focus();
      return;
    }
    setEtat("envoi");
    if (await envoyer(d)) aller("/merci?message=1");
    else setEtat("erreur");
  }
  /** le message d'erreur s'en va dès que le client corrige */
  const corrige = () => etat === "tel" && setEtat("");
  return { etat, valider, corrige };
}

export function Erreur({ id, etat }: { id: string; etat: EtatEnvoi }) {
  return (
    <p id={id} className="err large" aria-live="polite">
      {etat === "tel" ? (
        "Il manque des chiffres dans le numéro."
      ) : etat === "erreur" ? (
        <>
          L'envoi n'est pas parti. Votre message est toujours là : réessayez dans une minute, ou appelez le{" "}
          <a href={`tel:${SITE.telephoneLien}`}>{SITE.telephone}</a>.
        </>
      ) : null}
    </p>
  );
}
