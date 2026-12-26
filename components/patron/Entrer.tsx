"use client";
// La connexion : pas de mot de passe à retenir. Un code à 6 chiffres part à la boîte de la boutique, on le tape, et le téléphone reste connecté.
// Un code plutôt qu'un lien : sur iPhone, un lien s'ouvre dans Safari, pas dans l'appli de l'écran d'accueil.
import { useEffect, useRef, useState } from "react";
import { ERR, garder, Haut, lire, type Api } from "./outils";

const CLE = "patron-jeton";
export default function Entrer({
  api,
  entrer,
  avecMdp,
  err0,
  n,
  essai,
}: {
  api: Api;
  entrer: () => void;
  avecMdp: boolean;
  err0: string;
  n: string;
  essai?: boolean;
}) {
  const [jeton, setJeton] = useState(""),
    [vers, setVers] = useState(""),
    [code, setCode] = useState(""),
    [mdp, setMdp] = useState(""),
    [att, setAtt] = useState(false),
    [err, setErr] = useState(err0),
    champ = useRef<HTMLInputElement>(null);
  // l'iPhone peut fermer l'appli pendant qu'on lit l'e-mail : on retrouve la demande en cours
  useEffect(() => {
    const [j, v] = lire(CLE).split("|");
    if (j && Number(j.slice(0, 13)) > Date.now()) {
      setJeton(j);
      setVers(v);
    }
  }, []);
  useEffect(() => {
    if (jeton) champ.current?.focus();
  }, [jeton]);
  const demander = async () => {
      setAtt(true);
      setErr("");
      setCode("");
      const r = await api({ lien: true, n });
      setAtt(false);
      if (!r.ok || !r.jeton) return setErr(r.erreur || "reseau");
      garder(CLE, `${r.jeton}|${r.vers || ""}`);
      setVers(r.vers || "");
      setJeton(r.jeton);
    },
    verifier = async (corps: Record<string, unknown>) => {
      setAtt(true);
      setErr("");
      const r = await api(corps);
      setAtt(false);
      if (!r.ok) {
        setCode("");
        setErr(r.erreur || "reseau");
        return champ.current?.focus();
      }
      garder(CLE, "");
      entrer();
    };
  return (
    <>
      <Haut titre={jeton ? "Tapez votre code" : "Vos commandes"} sous={jeton ? "" : "Une seule fois sur ce téléphone."} />
      <div className="pa-corps">
        {jeton ? (
          <>
            <p className="pa-grand">
              {essai
                ? "Pour l'essai, tapez 6 chiffres au hasard."
                : `Un e-mail avec un code à 6 chiffres vient de partir à ${vers || "la boîte de la boutique"}.`}
            </p>
            <label className="pa-code">
              Votre code
              <input
                ref={champ}
                value={code}
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={7}
                disabled={att}
                aria-invalid={!!err}
                onChange={(e) => {
                  const c = e.target.value.replace(/\D/g, "").slice(0, 6);
                  setCode(c);
                  if (c.length === 6) verifier({ code: c, jeton });
                }}
              />
            </label>
            <p className="pa-err" role="alert">
              {ERR[err] || ""}
            </p>
            {!essai && <p className="pa-petit">Rien reçu ? Regardez dans les courriers indésirables.</p>}
            <button type="button" className="pa-lien" disabled={att} onClick={demander}>
              Renvoyer un code
            </button>
          </>
        ) : (
          <>
            <p className="pa-grand">Pas de mot de passe à retenir. On envoie un code à l'adresse e-mail de la boutique.</p>
            <button type="button" className="pa-b or" disabled={att} onClick={demander}>
              {att ? "Un instant…" : "Recevoir mon code"}
            </button>
            <p className="pa-err" role="alert">
              {ERR[err] || ""}
            </p>
          </>
        )}
        {avecMdp && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              verifier({ mdp });
            }}
          >
            <label className="pa-champ">
              Ou le mot de passe
              <input type="password" autoComplete="current-password" value={mdp} onChange={(e) => setMdp(e.target.value)} />
            </label>
            <button className="pa-b" disabled={att || !mdp}>
              Entrer
            </button>
          </form>
        )}
      </div>
    </>
  );
}
