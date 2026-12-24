"use client";
// « Où en est ma commande ? » Le numéro et l'e-mail suffisent ; le lien reçu par e-mail ouvre directement la commande.
import { useEffect, useState } from "react";
import { Phone } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { dateJour, ETATS, type Commande } from "@/lib/bon";
import { DEMO, derniere, preparerBon, retrouver } from "@/lib/commander";
import { requete } from "@/lib/nav";
import BonDeCommande, { BoutonBon } from "./BonDeCommande";
import { Suite } from "./Merci";

export default function Suivi() {
  const [n, setN] = useState(""),
    [mail, setMail] = useState(""),
    [c, setC] = useState<Commande | null>(null),
    [e, setE] = useState<"" | "attente" | "inconnue" | "reseau">("");
  const cherche = async (a: string, b: string, code = "") => {
    setE("attente");
    const r = await retrouver(a, b, code);
    if (typeof r === "string") setE(r);
    else {
      setE("");
      setC(r);
      preparerBon().catch(() => {});
      window.scrollTo(0, 0);
    }
  };
  useEffect(() => {
    const q = requete(),
      a = q.get("n") || "",
      d = derniere();
    setN(a || d?.n || "");
    if (d?.email) setMail(d.email);
    if (a && q.get("c")) cherche(a, "", q.get("c")!);
    else if (DEMO && a) cherche(a, "");
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const aide = SITE.telephone && (
    <p className="petit">
      <Phone size={17} aria-hidden /> Vous ne trouvez pas ? Appelez-nous au <a href={`tel:${SITE.telephoneLien}`}>{SITE.telephone}</a>.
    </p>
  );
  if (!c)
    return (
      <section className="pl sui">
        <div className="in sui-f">
          <h1>Suivre ma commande</h1>
          <p>Le numéro est en rouge en haut de votre bon de commande. Il commence par LCA.</p>
          <form
            noValidate
            onSubmit={(x) => {
              x.preventDefault();
              if (n.replace(/\D/g, "").length !== 10 || !/@.+\./.test(mail)) setE("inconnue");
              else cherche(n, mail);
            }}
          >
            <label className="ch" htmlFor="s-n">
              Numéro de commande
              <input
                id="s-n"
                value={n}
                onChange={(x) => setN(x.target.value)}
                placeholder="LCA-261223-4821"
                autoCapitalize="characters"
                autoComplete="off"
                spellCheck={false}
              />
            </label>
            <label className="ch" htmlFor="s-m">
              E-mail donné à la commande
              <input id="s-m" type="email" autoComplete="email" value={mail} onChange={(x) => setMail(x.target.value)} spellCheck={false} />
            </label>
            <button className="bouton bouton-or large" disabled={e === "attente"}>
              {e === "attente" ? "On cherche…" : "Voir ma commande"}
            </button>
            <p className="err" role="alert">
              {e === "inconnue"
                ? "On ne trouve pas cette commande. Vérifiez le numéro et l'adresse e-mail."
                : e === "reseau"
                  ? "La recherche n'a pas marché. Réessayez dans une minute."
                  : ""}
            </p>
          </form>
          {aide}
        </div>
      </section>
    );
  return (
    <section className="pl fin">
      <div className="in fin-g">
        <div className="fin-t">
          <h1>{c.etat === "jour" && c.livraison ? `On vient ${dateJour(c.livraison.jour)}` : ETATS[c.etat]}</h1>
          <p className="chapo">
            {c.livraison && c.etat === "jour" ? (
              <>
                Passage {c.livraison.creneau}, au {c.adresse}, {c.ville}.
              </>
            ) : (
              <>
                Commande <b>{c.n}</b>
              </>
            )}
          </p>
          <div className="fin-b">
            <BoutonBon c={c} />
          </div>
        </div>
        <BonDeCommande c={c} />
        <div className="fin-s">
          <h2>Où ça en est</h2>
          <Suite c={c} />
          {aide}
        </div>
      </div>
    </section>
  );
}
