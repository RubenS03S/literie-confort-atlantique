"use client";
// Après l'achat : c'est commandé, voilà la suite, et voilà votre bon de commande. Sert aussi au retour de la page de paiement (?paye=numéro).
import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle, Phone } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { fr } from "@/lib/typo";
import { dateJour, dateLongue, disponible, type Commande } from "@/lib/bon";
import { derniere, garder, garderCoord, preparerBon } from "@/lib/commander";
import { mesurer } from "@/lib/mesure";
import { requete } from "@/lib/nav";
import BonDeCommande, { BoutonBon } from "./BonDeCommande";
import { usePanier } from "./Panier";

/** Où en est la commande : fait, en cours, à venir. */
export function etapesDe(c: Commande): [string, string, "ok" | "la" | ""][] {
  if (c.etat === "annulee") return [["Commande annulée", "Vous n'avez rien à faire. Une question ? Appelez-nous.", "la"]];
  const fini = c.etat === "livree",
    jour = !!c.livraison,
    paye = !!c.paye;
  return [
    ["Commande reçue", `Le ${dateLongue(c.le)}`, "ok"],
    paye
      ? ["Paiement reçu", `Par carte bancaire, le ${dateLongue(c.paye!)}`, "ok"]
      : ["On confirme ensemble", "On vous appelle pour confirmer la commande et le paiement", jour || fini ? "ok" : "la"],
    jour
      ? ["La date est fixée", `${dateJour(c.livraison!.jour)}, ${c.livraison!.creneau}`, "ok"]
      : ["On fixe la date ensemble", `On vous appelle. Vous êtes disponible ${disponible(c)}`, fini ? "ok" : paye ? "la" : ""],
    [
      "On livre et on installe",
      c.reprise ? "Dans la chambre, et on repart avec l'ancienne literie" : "Dans la chambre, et on repart avec les emballages",
      fini ? "ok" : jour ? "la" : "",
    ],
    ["Bonne nuit", "Vous avez 14 jours pour changer d'avis", fini ? "la" : ""],
  ];
}
export const Suite = ({ c }: { c: Commande }) => (
  <ol className="suivi">
    {etapesDe(c).map(([t, d, e]) => (
      <li key={t} className={e}>
        <strong>{t}</strong>
        <span>{d}</span>
      </li>
    ))}
  </ol>
);

export default function Merci() {
  const { vider } = usePanier(),
    [c, setC] = useState<Commande | null | undefined>(undefined), // undefined : on ne sait pas encore, null : ce n'est pas une commande
    [n, setN] = useState("");
  useEffect(() => {
    const paye = requete().get("paye") || "",
      d = derniere();
    if (paye) {
      setN(paye);
      vider();
      garderCoord(null);
    }
    if (requete().get("message") === "1") {
      mesurer("demande");
      history.replaceState(history.state, "", "/merci?message=lu"); // recharger la page ne compte pas une deuxième fois
    }
    if (d && !requete().get("message") && (!paye || paye === d.n)) {
      const x: Commande = paye && !d.paye ? { ...d, etat: "payee", paye: new Date().toISOString() } : d;
      if (x !== d) garder(x);
      if (x.etat !== "attente") mesurer("commande", x.total, x.n);
      setC(x);
      preparerBon().catch(() => {});
    } else setC(null);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (c === undefined)
    return (
      // le temps de retrouver la commande : rien, plutôt qu'un message remplacé par un autre
      <section className="pl fin-att">
        <h1 className="visually-hidden">Merci</h1>
        <noscript>
          <p className="in">Merci, c'est bien reçu ! On vous rappelle rapidement pour tout confirmer avec vous.</p>
        </noscript>
      </section>
    );
  if (!c)
    return (
      // un message envoyé depuis la page contact, ou un paiement terminé sur un autre appareil
      <header className="entete-page fin-doux">
        <h1>{n ? "C'est payé, merci !" : "Merci, c'est bien reçu !"}</h1>
        <p className="intro">
          {n ? (
            <>
              Commande <strong>{n}</strong>. Votre bon de commande est dans l'e-mail de confirmation.
            </>
          ) : (
            <>
              On vous rappelle rapidement, depuis le <strong style={{ whiteSpace: "nowrap" }}>{SITE.telephone}</strong>. Enregistrez ce numéro : vous saurez que
              c'est nous.
            </>
          )}
        </p>
        <p className="appel">
          {n && (
            <Link href="/suivi" className="bouton">
              Suivre ma commande
            </Link>
          )}
          <Link href="/" className={"bouton" + (n ? " bouton-ligne" : "")}>
            Retour à l'accueil
          </Link>
        </p>
      </header>
    );
  const p = c.nom.split(" ")[0];
  return (
    <section className="pl fin fin-doux">
      <div className="in fin-g">
        <div className="fin-t">
          <CheckCircle size={46} weight="fill" aria-hidden />
          <h1>{c.paye ? `C'est payé, merci ${p} !` : `C'est commandé, merci ${p} !`}</h1>
          <p className="chapo">
            {c.email && !c.sansMail ? (
              <>
                Votre bon de commande est là, et il part aussi à <b>{c.email}</b>.
              </>
            ) : (
              "Votre bon de commande est là : téléchargez-le et gardez-le."
            )}
          </p>
          <div className="fin-b">
            <BoutonBon c={c} />
            <Link href={`/suivi?n=${c.n}`} className="bouton bouton-ligne">
              Suivre ma commande
            </Link>
          </div>
        </div>
        <BonDeCommande c={c} />
        <div className="fin-s">
          <h2>Et maintenant ?</h2>
          <Suite c={c} />
          {SITE.telephone && (
            <p className="petit">
              <Phone size={17} aria-hidden /> Une question : <a href={`tel:${SITE.telephoneLien}`}>{SITE.telephone}</a>, {fr(SITE.horaires.toLowerCase())}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
