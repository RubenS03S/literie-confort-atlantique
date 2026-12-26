"use client";
// La page de la boutique (/gestion), faite pour le téléphone et pour quelqu'un de pressé. Elle s'installe sur l'écran d'accueil, sous le nom « Commandes ».
// Trois onglets : qui appeler, quoi livrer, ce qui est terminé. On touche un client, et l'écran ne montre que la prochaine chose à faire.
// `essai` (/gestion/essai) : les mêmes écrans avec des clients inventés, pour apprendre et pour montrer. Rien ne part. Styles : app/patron.css.
import { useCallback, useEffect, useMemo, useState } from "react";
import { CalendarCheck, CaretRight, CheckCircle, NavigationArrow, Phone } from "@phosphor-icons/react/dist/ssr";
import { dateJour, eur, SEMAINE, type Commande } from "@/lib/bon";
import type { Resume } from "@/lib/commandes";
import { DEMO, preparerBon } from "@/lib/commander";
import { requete } from "@/lib/nav";
import { fr } from "@/lib/typo";
import Entrer from "./Entrer";
import Fiche, { CestFait, type Fait } from "./Fiche";
import Installer, { enAppli, telephone } from "./Installer";
import { Appeler, carte, ERR, essai as fausse, garder, Haut, lire, Photo, vraie } from "./outils";

type Onglet = "appeler" | "livrer" | "fini";
const FINI = ["livree", "annulee"],
  jourDe = (j: number) => new Date(Date.now() + j * 864e5).toLocaleDateString("sv", { timeZone: "Europe/Paris" }),
  heure = (x: Resume) => Number(x.creneau?.match(/\d+/)?.[0] || 24),
  quandDe = (j: string) => (j === jourDe(0) ? "Aujourd'hui, " : j === jourDe(1) ? "Demain, " : j < jourDe(0) ? "Déjà passé, " : "") + dateJour(j);

export default function Patron({ essai = false }: { essai?: boolean }) {
  const api = essai ? fausse : vraie,
    [vue, setVue] = useState<"" | "installer" | "entrer" | "liste" | "panne">(""),
    [sur, setSur] = useState(""),
    [l, setL] = useState<Resume[]>([]),
    [c, setC] = useState<Commande | null>(null),
    [fait, setFait] = useState<{ f: Fait; c: Commande; envoye: boolean } | null>(null),
    [ong, setOng] = useState<Onglet>("appeler"),
    [libre, setLibre] = useState(""), // « qui est disponible le mardi ? »
    [avecMdp, setAvecMdp] = useState(false),
    [err, setErr] = useState(""),
    [att, setAtt] = useState(false);

  const charge = useCallback(async () => {
    if (essai && !lire("patron-essai")) return setVue("entrer");
    const r = await api();
    if (r.commandes) {
      setL(r.commandes);
      setErr("");
      setVue("liste");
    } else if (r.erreur === "connexion") {
      setAvecMdp(!!r.mdp);
      setVue("entrer");
    } else {
      setErr(r.erreur || "reseau");
      setVue((v) => (v === "liste" ? v : "panne"));
    }
  }, [api, essai]);
  const montre = useCallback(
    async (n: string) => {
      if (!n) return setC(null);
      const r = await api(undefined, "?n=" + encodeURIComponent(n));
      if (!r.commande) return setErr(r.erreur || "reseau");
      setErr("");
      setFait(null);
      setC(r.commande);
      scrollTo(0, 0);
      preparerBon().catch(() => {});
    },
    [api],
  );
  const entree = useCallback(async () => {
    await charge();
    const n = requete().get("n");
    if (n) montre(n);
  }, [charge, montre]);

  useEffect(() => {
    (async () => {
      // le lien de l'e-mail ouvre la page, puis disparaît de l'adresse
      const code = DEMO || essai ? undefined : location.hash.match(/^#(\d+\.[0-9a-f]+)$/)?.[1];
      if (code) {
        const r = await api({ code });
        history.replaceState(history.state, "", location.pathname + location.search);
        if (r.erreur) setErr(r.erreur);
      }
      const t = telephone();
      setSur(t);
      if (!DEMO && t && !enAppli() && !code && !requete().get("n") && !lire("patron-sans")) setVue("installer");
      else entree();
    })();
    // le bouton « retour » du téléphone ferme la commande, pas la page
    const recule = () => {
        setFait(null);
        montre(requete().get("n") || "");
      },
      revient = () => {
        if (document.visibilityState === "visible") setVue((v) => (v === "liste" && charge(), v));
      };
    if (!DEMO) addEventListener("popstate", recule);
    document.addEventListener("visibilitychange", revient);
    return () => {
      removeEventListener("popstate", recule);
      document.removeEventListener("visibilitychange", revient);
    };
  }, [api, charge, entree, essai, montre]);

  const ouvre = (n: string) => {
      if (!DEMO) history.pushState(history.state, "", `${location.pathname}?n=${n}`);
      montre(n);
    },
    ferme = () => {
      if (!DEMO) history.replaceState(history.state, "", location.pathname);
      setC(null);
      setFait(null);
      setErr("");
      scrollTo(0, 0);
    },
    agir = async (corps: Record<string, unknown>, f: Fait) => {
      if (!c) return;
      setAtt(true);
      const r = await api({ n: c.n, ...corps });
      setAtt(false);
      if (!r.commande) return setErr(ERR[r.erreur || ""] || "Ça n'a pas marché. Réessayez.");
      setErr("");
      setC(r.commande);
      setFait({ f, c: r.commande, envoye: !!r.envoye });
      if (corps.action === "jour") setOng("livrer");
      scrollTo(0, 0);
      charge();
    };

  const appeler = useMemo(() => l.filter((x) => !FINI.includes(x.etat) && x.etat !== "jour").reverse(), [l]),
    livrer = useMemo(() => l.filter((x) => x.etat === "jour").sort((a, b) => a.jour!.localeCompare(b.jour!) || heure(a) - heure(b)), [l]),
    fini = l.filter((x) => FINI.includes(x.etat)),
    dispo = appeler.filter((x) => !libre || !x.jours?.length || x.jours.includes(libre));

  const dedans = () => {
    if (!vue) return <Haut titre="Vos commandes" sous="Un instant…" />;
    if (vue === "installer")
      return (
        <Installer
          sur={sur}
          passer={() => {
            garder("patron-sans", "1");
            entree();
          }}
        />
      );
    if (vue === "entrer")
      return (
        <Entrer
          api={api}
          avecMdp={avecMdp}
          err0={err}
          essai={essai}
          n={requete().get("n") || ""}
          entrer={() => {
            if (essai) garder("patron-essai", "1");
            entree();
          }}
        />
      );
    if (vue === "panne")
      return (
        <>
          <Haut titre="Vos commandes" />
          <div className="pa-corps">
            <p className="pa-grand" role="alert">
              {ERR[err] || ERR.reseau}
            </p>
            {err !== "ferme" && (
              <button type="button" className="pa-b bleu" onClick={entree}>
                Réessayer
              </button>
            )}
          </div>
        </>
      );
    if (fait) return <CestFait {...fait} retour={ferme} />;
    if (c) return <Fiche key={c.n} c={c} att={att} err={ERR[err] || err} agir={agir} retour={ferme} />;
    const n = ong === "appeler" ? appeler.length : ong === "livrer" ? livrer.length : 0;
    return (
      <>
        <Haut
          titre={
            ong === "appeler"
              ? n
                ? `${n} client${n > 1 ? "s" : ""} à appeler`
                : "Personne à appeler"
              : ong === "livrer"
                ? n
                  ? `${n} livraison${n > 1 ? "s" : ""}`
                  : "Rien à livrer"
                : "Terminées"
          }
          sous={
            n ? "Touchez un client pour l'ouvrir." : ong === "fini" ? "" : ong === "appeler" ? "Tout est à jour." : "Fixez d'abord une date avec un client."
          }
        />
        <div className="pa-corps">
          <p className="pa-err" role="alert">
            {ERR[err] || ""}
          </p>
          {ong === "appeler" && (
            <>
              {appeler.length > 3 && (
                <label className="pa-champ">
                  Qui est disponible ?
                  <select value={libre} onChange={(e) => setLibre(e.target.value)}>
                    <option value="">Tous les clients</option>
                    {SEMAINE.map((j) => (
                      <option key={j} value={j}>
                        Le {j}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {dispo.map((x) => (
                <Client key={x.n} x={x} ouvre={ouvre}>
                  <Appeler tel={x.tel}>Appeler</Appeler>
                  <button type="button" className="pa-b bleu" onClick={() => ouvre(x.n)}>
                    <CalendarCheck size={22} weight="fill" aria-hidden /> Fixer la date
                  </button>
                </Client>
              ))}
              {libre && !dispo.length && <p className="pa-grand">Personne ce jour-là.</p>}
            </>
          )}
          {ong === "livrer" &&
            [...new Set(livrer.map((x) => x.jour!))].map((j) => {
              const a = livrer.filter((x) => x.jour === j);
              return (
                <section key={j} className="pa-jour">
                  <h2>{quandDe(j)}</h2>
                  {a.map((x) => (
                    <Client key={x.n} x={x} ouvre={ouvre} />
                  ))}
                  {a.length > 1 && a.every((x) => x.lieu) && (
                    <a className="pa-b" href={carte(a.map((x) => x.lieu!))} target="_blank" rel="noopener noreferrer">
                      <NavigationArrow size={22} weight="fill" aria-hidden /> Voir le trajet du jour
                    </a>
                  )}
                </section>
              );
            })}
          {ong === "fini" && (fini.length ? fini.map((x) => <Client key={x.n} x={x} ouvre={ouvre} />) : <p className="pa-grand">Rien pour le moment.</p>)}
        </div>
        <nav className="pa-onglets" aria-label="Vos commandes">
          {(
            [
              ["appeler", "À appeler", Phone, appeler.length],
              ["livrer", "À livrer", CalendarCheck, livrer.length],
              ["fini", "Terminées", CheckCircle, 0],
            ] as const
          ).map(([k, t, I, nb]) => (
            <button
              key={k}
              type="button"
              aria-current={ong === k ? "page" : undefined}
              onClick={() => {
                setOng(k);
                scrollTo(0, 0);
              }}
            >
              <span>
                <I size={26} weight={ong === k ? "fill" : "regular"} aria-hidden />
                {nb > 0 && <b>{nb}</b>}
              </span>
              {t}
            </button>
          ))}
        </nav>
      </>
    );
  };
  return (
    <section className={"patron" + (essai ? " essai" : "")}>
      {essai && <p className="pa-essai">{fr("Essai : faux clients, rien n'est envoyé.")}</p>}
      {dedans()}
    </section>
  );
}

/** Un client dans la liste. */
function Client({ x, ouvre, children }: { x: Resume; ouvre: (n: string) => void; children?: React.ReactNode }) {
  const clos = FINI.includes(x.etat),
    [genre, texte] =
      x.etat === "annulee"
        ? ["non", "Annulée"]
        : x.etat === "livree"
          ? ["oui", "Livrée"]
          : x.paye
            ? ["oui", "Payé"]
            : ["reste", `À encaisser : ${eur(x.total)}`];
  return (
    <article className="pa-client">
      <button type="button" onClick={() => ouvre(x.n)}>
        <Photo slug={x.slug} />
        <span>
          <strong>{x.nom}</strong>
          {x.ville}
          {x.creneau && !clos && <em>{x.creneau}</em>}
          {x.etat === "attente" ? <i className="reste">Paiement pas terminé</i> : <i className={genre}>{texte}</i>}
        </span>
        <CaretRight size={22} weight="bold" aria-hidden />
      </button>
      {children && <div className="pa-deux">{children}</div>}
    </article>
  );
}
