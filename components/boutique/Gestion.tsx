"use client";
// La page de la maison (/gestion, jamais dans Google, ouverte par un lien envoyé à la boîte de la boutique) : qui appeler, où livrer, et le bon à imprimer.
// Pensée pour le téléphone : on voit qui est disponible le mardi, on appelle, on fixe la date ensemble, le client est prévenu tout seul.
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Check, EnvelopeSimple, MapTrifold, Phone } from "@phosphor-icons/react/dist/ssr";
import { auPlusTard, dateCourte, dateJour, dateLongue, disponible, enCm, ETATS, eur, prochaines, SEMAINE, souhaits, type Commande } from "@/lib/bon";
import type { Resume } from "@/lib/commandes";
import { DEMO, preparerBon } from "@/lib/commander";
import { requete } from "@/lib/nav";
import BonDeCommande, { BoutonBon } from "./BonDeCommande";

type Rep = { commandes?: Resume[]; commande?: Commande; ok?: boolean; envoye?: boolean; erreur?: string; mdp?: boolean };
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
  lien: "Ce lien ne marche plus. Demandez-en un nouveau.",
  mail: "L'e-mail n'est pas parti. Réessayez dans une minute.",
  ferme: "La page n'est pas encore branchée : il manque la mémoire des commandes dans Cloudflare.",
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
    [avecMdp, setAvecMdp] = useState(false),
    [parti, setParti] = useState(false), // le lien est parti par e-mail
    [err, setErr] = useState(""),
    [att, setAtt] = useState(false),
    [fini, setFini] = useState(false),
    [tournee, setTournee] = useState(""), // « qui est disponible le mardi ? »
    [dit, setDit] = useState("");
  const charge = useCallback(async () => {
    const r = await api();
    if (r.commandes) {
      setL(r.commandes);
      setErr("");
    } else {
      setAvecMdp(!!r.mdp);
      setErr(r.erreur === "connexion" ? "" : r.erreur || "reseau");
    }
    return !!r.commandes;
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
    (async () => {
      // on arrive par le lien de l'e-mail : il ouvre la page, puis disparaît de l'adresse
      const code = DEMO ? undefined : location.hash.match(/^#(\d+\.[0-9a-f]+)$/)?.[1];
      const r = code ? await api({ code }) : null;
      if (code) history.replaceState(history.state, "", location.pathname + location.search);
      const n = requete().get("n");
      if ((await charge()) && n) ouvre(n);
      else if (r?.erreur) setErr(r.erreur);
    })();
  }, [charge, ouvre]);
  const agir = async (corps: Record<string, unknown>, texte: string) => {
    if (!c) return;
    setAtt(true);
    const r = await api({ n: c.n, ...corps });
    setAtt(false);
    if (r.commande) {
      setC(r.commande);
      setDit(
        texte +
          (r.envoye
            ? " Le client est prévenu par e-mail."
            : ["livree", "rouvrir"].includes(String(corps.action))
              ? ""
              : " L'e-mail au client n'est pas parti : prévenez-le au téléphone."),
      );
      charge();
    } else setDit(ERR[r.erreur || ""] || "Ça n'a pas marché. Réessayez.");
  };
  const groupes = useMemo(() => {
    const a = (l || []).filter((x) => (fini ? ["livree", "annulee"].includes(x.etat) : !["livree", "annulee"].includes(x.etat))),
      j = [...new Set(a.filter((x) => x.etat === "jour").map((x) => x.jour!))].sort();
    return fini
      ? [["", a] as const]
      : [
          [
            tournee ? `Disponibles le ${tournee}` : "À appeler",
            a.filter((x) => x.etat !== "jour" && (!tournee || !x.jours?.length || x.jours.includes(tournee))),
          ] as const,
          ...j.map((d) => [dateJour(d), a.filter((x) => x.etat === "jour" && x.jour === d)] as const),
        ];
  }, [l, fini, tournee]);

  if (!l)
    return (
      <section className="pl ges">
        <div className="in sui-f">
          <h1>Vos commandes</h1>
          {parti ? (
            <p className="ges-lien" role="status">
              <EnvelopeSimple size={26} aria-hidden />
              <span>
                <strong>Le lien est parti à l'adresse de la boutique.</strong> Ouvrez l'e-mail sur cet appareil et touchez « Ouvrir mes commandes ». Il marche
                un quart d'heure.
              </span>
            </p>
          ) : (
            <>
              <p>Rien à retenir : on envoie un lien à l'adresse e-mail de la boutique. Touchez-le, et la page reste ouverte sur cet appareil.</p>
              <button
                type="button"
                className="bouton bouton-or large"
                disabled={att}
                onClick={async () => {
                  setAtt(true);
                  const r = await api({ lien: true, n: requete().get("n") || "" });
                  setAtt(false);
                  setParti(!!r.ok);
                  setErr(r.ok ? "" : r.erreur || "reseau");
                }}
              >
                {att ? "Un instant…" : "Recevoir mon lien"}
              </button>
            </>
          )}
          {avecMdp && (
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
                Ou le mot de passe
                <input id="g-mdp" type="password" autoComplete="current-password" value={mdp} onChange={(e) => setMdp(e.target.value)} />
              </label>
              <button className="bouton large" disabled={att || !mdp}>
                Entrer
              </button>
            </form>
          )}
          <p className="err" role="alert">
            {ERR[err] || ""}
          </p>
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
  const faire = l.filter((x) => !["livree", "annulee"].includes(x.etat)).length,
    aAppeler = l.filter((x) => !["livree", "annulee", "jour"].includes(x.etat)).length;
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
        {!fini && aAppeler > 1 && (
          <div className="ges-q">
            <p id="ges-q">Pour préparer une tournée : qui est disponible le…</p>
            <div className="jours" role="group" aria-labelledby="ges-q">
              {SEMAINE.map((j) => (
                <button key={j} type="button" aria-pressed={tournee === j} onClick={() => setTournee(tournee === j ? "" : j)}>
                  {j}
                </button>
              ))}
            </div>
          </div>
        )}
        {groupes.map(
          ([t, a], i) =>
            (a.length > 0 || (!fini && !i)) && (
              <div key={t} className="ges-g">
                {t && <h2>{t}</h2>}
                {a.length === 0 ? (
                  <p className="ges-v">
                    <Check size={20} aria-hidden /> {tournee ? "Personne ce jour-là." : "Personne à appeler, tout est à jour."}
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
                              {x.dispo && <span className="ges-dispo">Disponible {x.dispo}</span>}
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
    [cr, setCr] = useState(c.livraison?.creneau || CRENEAUX[c.moments[0] === "soir" ? 3 : c.moments[0] === "après-midi" ? 2 : 0]),
    possibles = prochaines(c),
    avant = possibles.filter((d) => d <= auPlusTard(c)), // jamais après les 30 jours promis, sauf si la commande est déjà en retard
    dates = avant.length ? avant : possibles,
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
            {souhaits(c, true).map(([t, v]) => (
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
                if (jour) agir({ action: "jour", jour, creneau: cr }, "La date est enregistrée.");
              }}
            >
              <h2>{c.livraison ? "Changer la date" : "Fixer la date"}</h2>
              <p>
                Disponible <b>{disponible(c)}</b>. Choisissez la date ensemble au téléphone, puis touchez-la ici.
                {!c.livraison && <> À livrer au plus tard le {dateLongue(auPlusTard(c))}.</>}
              </p>
              <div className="jours dates" role="group" aria-label="Les prochaines dates possibles">
                {dates.map((d) => (
                  <button key={d} type="button" aria-pressed={jour === d} aria-label={dateJour(d)} onClick={() => setJour(d)}>
                    {dateCourte(d)}
                  </button>
                ))}
              </div>
              <div className="cmd-2">
                <label className="ch" htmlFor="g-j">
                  Ou une autre date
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
