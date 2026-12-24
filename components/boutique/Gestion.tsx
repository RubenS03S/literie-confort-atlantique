"use client";
// La page de la maison (/gestion, jamais dans Google, fermée par un mot de passe) : qui appeler, où livrer, et le bon à imprimer.
// Pensée pour le téléphone : on appelle, on fixe le jour, le client est prévenu tout seul.
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Check, MapTrifold, Phone } from "@phosphor-icons/react/dist/ssr";
import { dateJour, dateLongue, enCm, ETATS, eur, souhaits, type Commande } from "@/lib/bon";
import type { Resume } from "@/lib/commandes";
import { DEMO, preparerBon } from "@/lib/commander";
import { requete } from "@/lib/nav";
import BonDeCommande, { BoutonBon } from "./BonDeCommande";

type Rep = { commandes?: Resume[]; commande?: Commande; ok?: boolean; envoye?: boolean; erreur?: string };
async function api(corps?: Record<string, unknown>, q = ""): Promise<Rep> {
  if (DEMO) return (window as unknown as { __gestion: (c?: Record<string, unknown>, q?: string) => Rep }).__gestion(corps, q);
  try {
    const r = await fetch(
      "/api/gestion" + q,
      corps ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corps) } : undefined,
    );
    return await r.json();
  } catch {
    return { erreur: "reseau" };
  }
}
const ERR: Record<string, string> = {
  mdp: "Ce n'est pas le bon mot de passe.",
  attendre: "Trop d'essais. Attendez un quart d'heure.",
  ferme: "La page n'est pas encore branchée : il manque le stockage des commandes ou le mot de passe dans Cloudflare.",
  reseau: "Pas de connexion. Réessayez.",
};
const CRENEAUX = ["entre 9\u00a0h et 12\u00a0h", "entre 12\u00a0h et 15\u00a0h", "entre 15\u00a0h et 18\u00a0h", "entre 18\u00a0h et 21\u00a0h"];
const Puce = ({ e, vieux }: { e: Resume["etat"]; vieux?: boolean }) => (
  <span className={"ges-e e-" + e}>
    {e === "recue" ? "À confirmer" : e === "attente" ? (vieux ? "Pas payée" : "Paiement en cours") : e === "payee" ? "Payée" : ETATS[e]}
  </span>
);
const ligneTel = (t: string) => `tel:${t.replace(/[^\d+]/g, "")}`;

const recue = (le: string) => {
  const j = Math.floor((Date.parse(new Date().toISOString().slice(0, 10)) - Date.parse(le.slice(0, 10))) / 864e5);
  return j <= 0 ? "aujourd'hui" : j === 1 ? "hier" : j < 7 ? `il y a ${j} jours` : `le ${dateLongue(le).replace(/ \d{4}$/, "")}`;
};

export default function Gestion() {
  const [l, setL] = useState<Resume[] | null>(null),
    [c, setC] = useState<Commande | null>(null),
    [mdp, setMdp] = useState(""),
    [err, setErr] = useState(""),
    [att, setAtt] = useState(false),
    [fini, setFini] = useState(false),
    [dit, setDit] = useState("");
  const charge = useCallback(async () => {
    const r = await api();
    if (r.commandes) {
      setL(r.commandes);
      setErr("");
    } else setErr(r.erreur === "connexion" ? "" : r.erreur || "reseau");
  }, []);
  const ouvre = useCallback(async (n: string) => {
    setAtt(true);
    const r = await api(undefined, "?n=" + encodeURIComponent(n));
    setAtt(false);
    if (r.commande) {
      setC(r.commande);
      setDit("");
      window.scrollTo(0, 0);
      preparerBon().catch(() => {});
    }
  }, []);
  useEffect(() => {
    charge().then(() => {
      const n = requete().get("n");
      if (n) ouvre(n);
    });
  }, [charge, ouvre]);
  const agir = async (corps: Record<string, unknown>, texte: string) => {
    if (!c) return;
    setAtt(true);
    const r = await api({ n: c.n, ...corps });
    setAtt(false);
    if (r.commande) {
      setC(r.commande);
      setDit(texte + (r.envoye ? " Le client est prévenu par e-mail." : ""));
      charge();
    } else setDit(ERR[r.erreur || ""] || "Ça n'a pas marché. Réessayez.");
  };
  const groupes = useMemo(() => {
    const a = (l || []).filter((x) => (fini ? ["livree", "annulee"].includes(x.etat) : !["livree", "annulee"].includes(x.etat))),
      j = [...new Set(a.filter((x) => x.etat === "jour").map((x) => x.jour!))].sort();
    return fini
      ? [["", a] as const]
      : [
          ["À appeler", a.filter((x) => x.etat !== "jour")] as const,
          ...j.map((d) => [dateJour(d), a.filter((x) => x.etat === "jour" && x.jour === d)] as const),
        ];
  }, [l, fini]);

  if (!l)
    return (
      <section className="pl ges">
        <div className="in sui-f">
          <h1>Vos commandes</h1>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setAtt(true);
              const r = await api({ mdp });
              setAtt(false);
              if (r.ok) {
                setMdp("");
                charge();
              } else setErr(r.erreur || "reseau");
            }}
          >
            <label className="ch" htmlFor="g-mdp">
              Mot de passe
              <input id="g-mdp" type="password" autoComplete="current-password" value={mdp} onChange={(e) => setMdp(e.target.value)} />
            </label>
            <button className="bouton large" disabled={att || !mdp}>
              {att ? "Un instant…" : "Entrer"}
            </button>
            <p className="err" role="alert">
              {ERR[err] || ""}
            </p>
          </form>
        </div>
      </section>
    );
  if (c)
    return (
      <Fiche
        c={c}
        att={att}
        dit={dit}
        agir={agir}
        retour={() => {
          setC(null);
          window.scrollTo(0, 0);
        }}
      />
    );
  const faire = l.filter((x) => !["livree", "annulee"].includes(x.etat)).length;
  return (
    <section className="pl ges">
      <div className="in">
        <h1>Vos commandes</h1>
        <div className="puces" role="group" aria-label="Quelles commandes">
          <button type="button" aria-pressed={!fini} onClick={() => setFini(false)}>
            À faire ({faire})
          </button>
          <button type="button" aria-pressed={fini} onClick={() => setFini(true)}>
            Terminées ({l.length - faire})
          </button>
        </div>
        {groupes.map(
          ([t, a]) =>
            (a.length > 0 || t === "À appeler") && (
              <div key={t} className="ges-g">
                {t && <h2>{t}</h2>}
                {a.length === 0 ? (
                  <p className="ges-v">
                    <Check size={20} aria-hidden /> Personne à appeler, tout est à jour.
                  </p>
                ) : (
                  <ul>
                    {a.map((x) => {
                      const vieux = Date.now() - Date.parse(x.le) > 36e5;
                      return (
                        <li key={x.n}>
                          <button type="button" onClick={() => ouvre(x.n)}>
                            <span>
                              <strong>{x.nom}</strong>
                              <span>
                                {x.ville}, {eur(x.total)}
                                {x.creneau ? `, ${x.creneau}` : ""}
                              </span>
                              <small>
                                {x.n}, {recue(x.le)}
                              </small>
                            </span>
                            <Puce e={x.etat} vieux={vieux} />
                          </button>
                          {!fini && (
                            <a href={ligneTel(x.tel)} className="rond" aria-label={`Appeler ${x.nom}`}>
                              <Phone size={22} weight="fill" aria-hidden />
                            </a>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            ),
        )}
        {fini && !l.some((x) => ["livree", "annulee"].includes(x.etat)) && <p>Rien pour le moment.</p>}
      </div>
    </section>
  );
}

function Fiche({
  c,
  att,
  dit,
  agir,
  retour,
}: {
  c: Commande;
  att: boolean;
  dit: string;
  agir: (x: Record<string, unknown>, t: string) => void;
  retour: () => void;
}) {
  const [jour, setJour] = useState(c.livraison?.jour || ""),
    [cr, setCr] = useState(c.livraison?.creneau || CRENEAUX[0]),
    [sur, setSur] = useState(false),
    clos = c.etat === "livree" || c.etat === "annulee";
  return (
    <section className="pl ges">
      <div className="in ges-f">
        <div>
          <button type="button" className="lien-bouton ges-r" onClick={retour}>
            <ArrowLeft size={18} aria-hidden /> Toutes les commandes
          </button>
          <div className="ges-t">
            <h1>{c.nom}</h1>
            <Puce e={c.etat} vieux={Date.now() - Date.parse(c.le) > 36e5} />
          </div>
          <p>
            {c.adresse}
            <br />
            {c.cp} {c.ville}
          </p>
          <div className="fin-b">
            <a className="bouton bouton-or" href={ligneTel(c.telephone)}>
              <Phone size={20} aria-hidden /> {c.telephone}
            </a>
            <a
              className="bouton bouton-ligne"
              target="_blank"
              rel="noopener noreferrer"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.adresse}, ${c.cp} ${c.ville}`)}`}
            >
              <MapTrifold size={20} aria-hidden /> Itinéraire
            </a>
          </div>
          <ul className="ges-a">
            {c.lignes.map((l) => (
              <li key={l.nom + l.dim}>
                <b>
                  {l.qte} × {l.nom}
                </b>
                <span>{enCm(l.dim)}</span>
              </li>
            ))}
          </ul>
          <dl className="ges-d">
            {souhaits(c).map(([t, v]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            {c.detail && (
              <div>
                <dt>À savoir</dt>
                <dd>{c.detail}</dd>
              </div>
            )}
            <div>
              <dt>Total</dt>
              <dd>
                {eur(c.total)}
                {c.paye ? `, payé le ${dateLongue(c.paye)}` : ", à encaisser"}
              </dd>
            </div>
          </dl>
          {!clos && (
            <form
              className="ges-j"
              onSubmit={(e) => {
                e.preventDefault();
                if (jour) agir({ action: "jour", jour, creneau: cr }, "Le jour est enregistré.");
              }}
            >
              <h2>{c.livraison ? "Changer le jour" : "Fixer le jour"}</h2>
              <div className="cmd-2">
                <label className="ch" htmlFor="g-j">
                  Jour
                  <input id="g-j" type="date" required value={jour} onChange={(e) => setJour(e.target.value)} />
                </label>
                <label className="ch" htmlFor="g-c">
                  Passage
                  <select id="g-c" value={cr} onChange={(e) => setCr(e.target.value)}>
                    {[...new Set([...CRENEAUX, cr])].map((x) => (
                      <option key={x} value={x}>
                        {x.replace(/^entre (.+) et (.+)$/, "$1 à $2")}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <button className="bouton large" disabled={att || !jour}>
                Enregistrer et prévenir le client
              </button>
            </form>
          )}
          <p className="ges-ok" role="status">
            {dit && (
              <>
                <Check size={20} aria-hidden /> {dit}
              </>
            )}
          </p>
          <div className="fin-b">
            {!clos && !c.paye && (
              <button type="button" className="bouton bouton-ligne" disabled={att} onClick={() => agir({ action: "payee" }, "La commande est marquée payée.")}>
                C'est payé
              </button>
            )}
            {!clos && (
              <button
                type="button"
                className="bouton bouton-ligne"
                disabled={att}
                onClick={() => agir({ action: "livree" }, "La commande est rangée dans les livrées.")}
              >
                C'est livré
              </button>
            )}
            {clos ? (
              <button type="button" className="bouton bouton-ligne" disabled={att} onClick={() => agir({ action: "rouvrir" }, "La commande est rouverte.")}>
                Rouvrir
              </button>
            ) : sur ? (
              <button
                type="button"
                className="bouton ges-n"
                disabled={att}
                onClick={() => {
                  setSur(false);
                  agir({ action: "annulee" }, "La commande est annulée.");
                }}
              >
                Oui, annuler et prévenir
              </button>
            ) : (
              <button type="button" className="lien-bouton" onClick={() => setSur(true)}>
                Annuler la commande
              </button>
            )}
          </div>
        </div>
        <div className="ges-b">
          <BonDeCommande c={c} />
          <div className="fin-b">
            <BoutonBon c={c} classe="bouton" />
          </div>
        </div>
      </div>
    </section>
  );
}
