"use client";
// Une commande. On ne montre que la prochaine chose à faire : appeler et fixer la date, ou livrer. Le reste est rangé en bas.
import { useState } from "react";
import { CaretDown, ChatCircleText, Check, NavigationArrow } from "@phosphor-icons/react/dist/ssr";
import { auPlusTard, dateCourte, dateJour, dateLongue, disponible, enCm, eur, prochaines, souhaits, type Commande } from "@/lib/bon";
import { fr } from "@/lib/typo";
import { BoutonBon } from "../boutique/BonDeCommande";
import { Appeler, carte, Haut, lienTel, Photo, prenom, Sur } from "./outils";

const HEURES = ["entre 9\u00a0h et 12\u00a0h", "entre 12\u00a0h et 15\u00a0h", "entre 15\u00a0h et 18\u00a0h", "entre 18\u00a0h et 21\u00a0h"],
  MOMENT: Record<string, number> = { matin: 0, soir: 3 };
export type Fait = { titre: string; texte: string; sms?: string };

export default function Fiche({
  c,
  att,
  err,
  agir,
  retour,
}: {
  c: Commande;
  att: boolean;
  err: string;
  agir: (corps: Record<string, unknown>, fait: Fait) => void;
  retour: () => void;
}) {
  const p = prenom(c.nom),
    clos = c.etat === "livree" || c.etat === "annulee",
    lieu = `${c.adresse}, ${c.cp} ${c.ville}`,
    [changer, setChanger] = useState(false),
    fixer = !clos && (!c.livraison || changer);
  return (
    <>
      <Haut
        titre={c.nom}
        sous={
          c.etat === "livree"
            ? "Livré."
            : c.etat === "annulee"
              ? "Commande annulée."
              : changer
                ? "On change la date."
                : c.livraison
                  ? "Il reste à livrer."
                  : c.etat === "attente"
                    ? "Le paiement n'est pas terminé."
                    : "Il reste à appeler et à fixer la date."
        }
        retour={changer ? () => setChanger(false) : retour}
      />
      <div className="pa-corps">
        <p className="pa-err" role="alert">
          {err}
        </p>
        {fixer && <Date_ c={c} p={p} att={att} agir={agir} />}
        {!fixer && !clos && c.livraison && (
          <>
            <div className="pa-date">
              <strong>{dateJour(c.livraison.jour)}</strong>
              {c.livraison.creneau}
              <span>
                {c.adresse}
                <br />
                {c.cp} {c.ville}
              </span>
            </div>
            <div className="pa-deux">
              <a className="pa-b" href={carte([lieu])} target="_blank" rel="noopener noreferrer">
                <NavigationArrow size={22} weight="fill" aria-hidden /> Y aller
              </a>
              <Appeler tel={c.telephone}>Appeler</Appeler>
            </div>
          </>
        )}
        {!clos && !changer && (
          <Argent c={c}>
            <Sur
              att={att}
              oui={`Oui, j'ai reçu ${eur(c.total)}`}
              faire={() => agir({ action: "payee" }, { titre: "C'est noté, payé", texte: `${p} reçoit un e-mail qui le confirme.` })}
            >
              C'est payé
            </Sur>
          </Argent>
        )}
        <section className="pa-boite">
          <h2>Sa commande</h2>
          <ul className="pa-articles">
            {c.lignes.map((l) => (
              <li key={l.nom + l.dim}>
                <Photo slug={l.slug} />
                <span>
                  <b>
                    {l.qte > 1 && `${l.qte} × `}
                    {l.nom}
                  </b>
                  {enCm(l.dim)}
                </span>
              </li>
            ))}
          </ul>
          <dl>
            {souhaits(c, true)
              .filter(([t]) => t === "Étage" || t === "Ancienne literie")
              .map(([t, v]) => (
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
            {(!c.livraison || clos) && (
              <div>
                <dt>Adresse</dt>
                <dd>
                  {c.adresse}, {c.cp} {c.ville}
                </dd>
              </div>
            )}
          </dl>
        </section>
        {!fixer && !clos && (
          <Sur
            att={att}
            classe="bleu"
            oui="Oui, c'est livré"
            faire={() => agir({ action: "livree" }, { titre: "Livré, bravo !", texte: "La commande est rangée dans « Terminées »." })}
          >
            <Check size={24} weight="bold" aria-hidden /> C'est livré
          </Sur>
        )}
        {!changer && (
          <details className="pa-plus">
            <summary>
              {fr("Autre chose ?")} <CaretDown size={20} weight="bold" aria-hidden />
            </summary>
            <div>
              {!clos && c.livraison && (
                <button
                  type="button"
                  className="pa-b"
                  onClick={() => {
                    setChanger(true);
                    scrollTo(0, 0);
                  }}
                >
                  Changer la date
                </button>
              )}
              <BoutonBon c={c} classe="pa-b" nom="Voir le bon de commande" />
              {clos ? (
                <Sur
                  att={att}
                  oui="Oui, la remettre à faire"
                  faire={() => agir({ action: "rouvrir" }, { titre: "C'est rouvert", texte: "La commande est revenue dans les commandes à faire." })}
                >
                  Remettre à faire
                </Sur>
              ) : (
                <Sur
                  att={att}
                  classe="rouge"
                  oui="Oui, annuler la commande"
                  faire={() => agir({ action: "annulee" }, { titre: "C'est annulé", texte: `${p} est prévenu par e-mail.` })}
                >
                  Annuler la commande
                </Sur>
              )}
              <p>
                {c.n}, du {dateLongue(c.le)}
                <br />
                <a href={lienTel(c.telephone)}>{c.telephone}</a>
                <br />
                {c.email}
              </p>
            </div>
          </details>
        )}
      </div>
    </>
  );
}

const Argent = ({ c, children }: { c: Commande; children: React.ReactNode }) =>
  c.paye ? (
    <p className="pa-paye">
      <Check size={22} weight="bold" aria-hidden /> Déjà payé : {eur(c.total)}
    </p>
  ) : (
    <div className="pa-argent">
      <p>
        À encaisser <strong>{eur(c.total)}</strong>
      </p>
      {children}
    </div>
  );

/** Appeler, toucher le jour, toucher l'heure, prévenir. */
function Date_({ c, p, att, agir }: { c: Commande; p: string; att: boolean; agir: (x: Record<string, unknown>, f: Fait) => void }) {
  const [jour, setJour] = useState(c.livraison?.jour || ""),
    [h, setH] = useState(c.livraison?.creneau || (c.moments.length === 1 ? HEURES[MOMENT[c.moments[0]] ?? 2] : "")),
    [autre, setAutre] = useState(false),
    toutes = prochaines(c),
    avant = toutes.filter((d) => d <= auPlusTard(c)), // jamais après les 30 jours promis, sauf si la commande est déjà en retard
    dates = avant.length ? avant : toutes,
    pret = !!jour && !!h;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (pret)
          agir(
            { action: "jour", jour, creneau: h },
            {
              titre: "La date est fixée",
              texte: `${dateJour(jour)}, ${h}. ${p} vient de la recevoir par e-mail.`,
              sms: `Bonjour ${p}, c'est Literie Confort Atlantique. On vous livre ${dateJour(jour)}, ${h}. À bientôt !`,
            },
          );
      }}
    >
      <ol className="pa-etapes">
        <li>
          <h2>Appelez {p}</h2>
          <Appeler tel={c.telephone}>{c.telephone}</Appeler>
        </li>
        <li>
          <h2 id="pa-jour">Quel jour ?</h2>
          <p>
            Disponible <b>{disponible(c)}</b>.
          </p>
          <div className="pa-jours" role="group" aria-labelledby="pa-jour">
            {dates.map((d) => {
              const [a, b, m] = dateCourte(d).split(" ");
              return (
                <button
                  key={d}
                  type="button"
                  aria-pressed={jour === d}
                  aria-label={dateJour(d)}
                  onClick={() => {
                    setJour(d);
                    setAutre(false);
                  }}
                >
                  {a}
                  <b>{b}</b>
                  {m}
                </button>
              );
            })}
          </div>
          {autre || (jour && !dates.includes(jour)) ? (
            <label className="pa-champ">
              Une autre date
              <input type="date" value={jour} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setJour(e.target.value)} />
            </label>
          ) : (
            <button type="button" className="pa-lien" onClick={() => setAutre(true)}>
              Une autre date
            </button>
          )}
          {!c.livraison && <p className="pa-petit">À livrer avant le {dateLongue(auPlusTard(c))}.</p>}
        </li>
        <li>
          <h2 id="pa-heure">À quelle heure ?</h2>
          <div className="pa-heures" role="group" aria-labelledby="pa-heure">
            {[...new Set([...HEURES, ...(h ? [h] : [])])].map((x) => (
              <button key={x} type="button" aria-pressed={h === x} onClick={() => setH(x)}>
                {x.replace(/^entre (.+) et (.+)$/, "$1 à $2")}
              </button>
            ))}
          </div>
        </li>
      </ol>
      <p className="pa-resume" role="status">
        {pret ? (
          <>
            <b>{dateJour(jour)}</b>, {h}
          </>
        ) : (
          `Touchez ${!jour ? "un jour" : ""}${!jour && !h ? " et " : ""}${!h ? "une heure" : ""}.`
        )}
      </p>
      <button className="pa-b bleu" disabled={att || !pret}>
        {att ? "Un instant…" : `Valider et prévenir ${p}`}
      </button>
    </form>
  );
}

/** Après chaque action : ce qui vient de se passer, et une seule sortie. */
export function CestFait({ f, c, envoye, retour }: { f: Fait; c: Commande; envoye: boolean; retour: () => void }) {
  return (
    <>
      <Haut titre={f.titre} />
      <div className="pa-corps centre">
        <span className="pa-rond">
          <Check size={52} weight="bold" aria-hidden />
        </span>
        <p className="pa-grand" role="status">
          {fr(
            envoye || !/e-mail/.test(f.texte)
              ? f.texte[0].toUpperCase() + f.texte.slice(1)
              : `Mais l'e-mail n'est pas parti : prévenez ${prenom(c.nom)} vous-même.`,
          )}
        </p>
        {f.sms && (
          <a
            className="pa-b"
            href={`sms:${c.telephone.replace(/[^\d+]/g, "")}${/iPhone|iPad/.test(navigator.userAgent) ? "&" : "?"}body=${encodeURIComponent(f.sms)}`}
          >
            <ChatCircleText size={22} weight="fill" aria-hidden /> {envoye ? "Lui envoyer aussi un SMS" : "Lui envoyer un SMS"}
          </a>
        )}
        <button type="button" className="pa-b bleu" onClick={retour}>
          Retour aux commandes
        </button>
      </div>
    </>
  );
}
