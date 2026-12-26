"use client";
// Seulement si on ouvre /gestion sans son lien : le lien de la boutique repart à sa boîte. Aucun mot de passe, aucun code.
import { useState } from "react";
import { ERR, Haut, type Api } from "./outils";

export default function Entrer({ api, err0 }: { api: Api; err0: string }) {
  const [att, setAtt] = useState(false),
    [parti, setParti] = useState(false),
    [err, setErr] = useState(err0);
  return (
    <>
      <Haut titre="Vos commandes" />
      <div className="pa-corps">
        <p className="pa-grand" role="status">
          {parti
            ? "C'est parti. Ouvrez l'e-mail et touchez le bouton."
            : "Ouvrez cette page avec votre lien. Vous ne l'avez plus ? On vous le renvoie par e-mail."}
        </p>
        {!parti && (
          <button
            type="button"
            className="pa-b or"
            disabled={att}
            onClick={async () => {
              setAtt(true);
              const r = await api({ lien: true });
              setAtt(false);
              setParti(!!r.ok);
              setErr(r.ok ? "" : r.erreur || "reseau");
            }}
          >
            {att ? "Un instant…" : "Recevoir mon lien"}
          </button>
        )}
        <p className="pa-err" role="alert">
          {ERR[err] || ""}
        </p>
      </div>
    </>
  );
}
