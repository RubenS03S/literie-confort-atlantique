"use client";
// Rétractation en ligne, obligatoire en France depuis le 19 juin 2026 (art. L221-21 et D221-5 du Code de la consommation).
// Deux temps : le client remplit, puis confirme. L'accusé de réception part par e-mail avec la date et l'heure.
import { useState } from "react";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { envoyer } from "@/lib/boutique";

export default function Retractation() {
  const [d, setD] = useState({ nom: "", email: "", commande: "", produits: "" });
  const [etat, setEtat] = useState<"saisie" | "relire" | "envoi" | "ok" | "erreur">("saisie");
  const [err, setErr] = useState("");
  const [quand, setQuand] = useState("");
  const ch = (k: keyof typeof d, l: string, p: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label htmlFor={"r-" + k} className="ch">
      {l}
      <input id={"r-" + k} name={k} value={d[k]} onChange={(e) => setD({ ...d, [k]: e.target.value })} {...p} />
    </label>
  );
  async function confirmer() {
    setEtat("envoi");
    const f = new FormData();
    f.set("type", "retractation");
    f.set("cgv", "oui");
    Object.entries(d).forEach(([k, v]) => f.set(k, v));
    const ok = await envoyer(f);
    setQuand(new Date().toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" }));
    setEtat(ok ? "ok" : "erreur");
  }
  return (
    <section className="pl ret" id="retractation">
      <div className="in ret-g">
        <div>
          <h1>Renoncer à une commande</h1>
          <p className="chapo">Vous avez 14 jours après la livraison pour changer d'avis, sans donner de raison. Même si le matelas est déballé.</p>
          <ul className="ret-l">
            <li>Vous remplissez ce formulaire.</li>
            <li>Vous recevez tout de suite un accusé de réception par e-mail.</li>
            <li>On vous appelle pour organiser le retour, à vos frais. Si le produit a un défaut, il est gratuit.</li>
          </ul>
        </div>
        <div className="ret-f">
          {etat === "ok" ? (
            <div className="fini" role="status">
              <CheckCircle size={44} weight="fill" aria-hidden />
              <h2>Votre rétractation est enregistrée</h2>
              <p>
                Envoyée le {quand}. L'accusé de réception est parti à {d.email}.
              </p>
            </div>
          ) : etat === "saisie" ? (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                if (d.nom.trim().length < 3) return setErr("Écrivez votre nom et votre prénom.");
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return setErr("Vérifiez l'adresse e-mail.");
                if (!d.commande.trim()) return setErr("Écrivez le numéro ou la date de la commande.");
                setErr("");
                setEtat("relire");
              }}
            >
              {ch("nom", "Prénom et nom", { autoComplete: "name" })}
              {ch("email", "E-mail pour l'accusé de réception", { type: "email", autoComplete: "email", spellCheck: false })}
              {ch("commande", "Numéro ou date de la commande")}
              {ch("produits", "Produits à rendre (si ce n'est pas toute la commande)")}
              <p className="err" role="alert">
                {err}
              </p>
              <button className="bouton">Continuer</button>
            </form>
          ) : (
            <div className="ret-c">
              <h2>Vérifiez avant de confirmer</h2>
              <p>
                Je soussigné(e) <b>{d.nom}</b> renonce à la commande <b>{d.commande}</b>
                {d.produits ? (
                  <>
                    , pour : <b>{d.produits}</b>
                  </>
                ) : (
                  ", en entier"
                )}
                . Accusé de réception à envoyer à <b>{d.email}</b>.
              </p>
              <button type="button" className="bouton bouton-or" disabled={etat === "envoi"} onClick={confirmer}>
                {etat === "envoi" ? "Envoi…" : "Confirmer la rétractation"}
              </button>
              <button type="button" className="bouton bouton-ligne" onClick={() => setEtat("saisie")}>
                Modifier
              </button>
              {etat === "erreur" && (
                <p className="err" role="alert">
                  L'envoi n'est pas parti. Réessayez dans une minute.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
