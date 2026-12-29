"use client";
// L'onglet « Boutique » de /gestion : William change ses prix, met un article en épuisé, écrit un message en haut du site, change ses horaires.
// Rien ne part au premier toucher : il voit d'abord « avant → après », puis il valide. Le site se refait ensuite tout seul (.github/workflows/reglages.yml).
import { useCallback, useEffect, useState } from "react";
import { CaretRight, Check, ClockCounterClockwise, Clock, LockKey, Megaphone } from "@phosphor-icons/react/dist/ssr";
import { euros, tarifs, type Produit } from "@/data/catalogue";
import { HORAIRES } from "@/data/site";
import { articleDe } from "@/data/vitrine";
import { enCm } from "@/lib/boutique";
import { DEMO } from "@/lib/commander";
import { requete } from "@/lib/nav";
import { direHoraires, heure, JOURS, MESSAGE_MAX, PRIX_MAX, type Horaires, type Reglages } from "@/lib/reglages";
import { fr } from "@/lib/typo";
import { type Api, ERR, Haut, Photo, Sur } from "./outils";

type Corps = Record<string, unknown>;
const ENSEMBLE = "ensemble-mousse-sommier",
  DEUX = ["matelas-mousse-19-cm", "sommier-cadre-a-lattes"];
const TOUS = tarifs(),
  nomDe = (s: string) => articleDe(s).nom;
const prixDe = (r: Reglages, p: Produit, dim: string) => {
  const l = r.prix?.[p.slug];
  return l && dim in l ? l[dim] : p.tailles.find((t) => t.dimensions === dim)!.prix;
};
const dire = (n: number | null) => (n === null ? "sur demande" : euros(n));

export default function Boutique({ api, onglets }: { api: Api; onglets: React.ReactNode }) {
  const [r, setR] = useState<Reglages | null>(null),
    [enLigne, setEnLigne] = useState(""),
    [ecran, setEcran] = useState(""), // un article, « message », « horaires » ou « acces »
    [annule, setAnnule] = useState<Corps | null>(null), // après un changement : de quoi le défaire
    [vite, setVite] = useState(false),
    [att, setAtt] = useState(false),
    [err, setErr] = useState("");
  const lit = useCallback(async () => {
    const x = await api(undefined, "?reglages");
    if (x.reglages) {
      setR(x.reglages);
      setEnLigne(x.enLigne || "");
      setErr("");
    } else setErr(x.erreur || "reseau");
  }, [api]);
  const attend = !!r?.v && r.v > enLigne;
  useEffect(() => {
    lit();
    const recule = () => {
      setAnnule(null);
      setErr("");
      setEcran(requete().get("b") || "");
    };
    if (!DEMO) addEventListener("popstate", recule);
    return () => removeEventListener("popstate", recule);
  }, [lit]);
  useEffect(() => {
    if (!attend) return;
    const i = setInterval(() => document.visibilityState === "visible" && lit(), 30000);
    return () => clearInterval(i);
  }, [attend, lit]);

  const va = (x: string) => {
      if (!DEMO) {
        const q = requete();
        q.delete("b");
        if (x) q.set("b", x);
        history[x ? "pushState" : "replaceState"](history.state, "", location.pathname + (q.size ? "?" + q : ""));
      }
      setAnnule(null);
      setErr("");
      setEcran(x);
      scrollTo(0, 0);
    },
    retour = () => va("");
  /** envoie le changement ; `defaire` : le même, à l'envers */
  const garde = async (corps: Corps, defaire: Corps | null) => {
    setAtt(true);
    const x = await api({ action: "reglages", ...corps });
    setAtt(false);
    if (!x.reglages) return setErr(x.erreur || "reseau");
    setR(x.reglages);
    setEnLigne(x.enLigne || "");
    setVite(!!x.vite);
    setErr("");
    if (defaire) setAnnule(defaire);
    else retour();
    scrollTo(0, 0);
  };
  const erreur = (
    <p className="pa-err" role="alert">
      {ERR[err] || (err && ERR.reseau)}
    </p>
  );

  if (!r)
    return (
      <>
        <Haut titre="Votre boutique" sous={err ? "" : "Un instant…"} />
        <div className="pa-corps">
          {erreur}
          {err && (
            <button type="button" className="pa-b bleu" onClick={lit}>
              Réessayer
            </button>
          )}
        </div>
        {onglets}
      </>
    );
  if (annule)
    return (
      <>
        <Haut titre="C'est enregistré" />
        <div className="pa-corps centre">
          <span className="pa-rond">
            <Check size={52} weight="bold" aria-hidden />
          </span>
          <p className="pa-grand" role="status">
            {fr(
              `${vite ? "Ce sera sur le site dans 3 minutes environ." : "Ce sera sur le site dans la journée."} L'onglet Boutique vous dit quand c'est fait.`,
            )}
          </p>
          {erreur}
          <button type="button" className="pa-b bleu" onClick={retour}>
            Retour à la boutique
          </button>
          <button type="button" className="pa-lien" disabled={att} onClick={() => garde(annule, null)}>
            Annuler ce changement
          </button>
        </div>
      </>
    );
  const p = TOUS.find((x) => x.slug === ecran);
  if (p) return <Article key={p.slug} p={p} r={r} att={att} erreur={erreur} garde={garde} retour={retour} />;
  if (ecran === "message") return <Message r={r} att={att} erreur={erreur} garde={garde} retour={retour} />;
  if (ecran === "horaires") return <Heures r={r} att={att} erreur={erreur} garde={garde} retour={retour} />;
  if (ecran === "acces") return <Acces api={api} retour={retour} />;

  return (
    <>
      <Haut titre="Votre boutique" sous="Touchez ce que vous voulez changer." />
      <div className="pa-corps">
        {r.v && (
          <p className={"pa-etat" + (attend ? "" : " ok")} role="status">
            {attend ? <ClockCounterClockwise size={22} weight="bold" aria-hidden /> : <Check size={22} weight="bold" aria-hidden />}
            {attend ? "Votre changement arrive sur le site." : "Le site est à jour."}
          </p>
        )}
        {erreur}
        <section className="pa-jour">
          <h2>Vos prix</h2>
          {TOUS.map((x) => {
            const l = x.tailles.flatMap((t) => prixDe(r, x, t.dimensions) ?? []),
              [a, b] = [Math.min(...l), Math.max(...l)];
            return (
              <Carte key={x.slug} ouvre={() => va(x.slug)} image={<Photo slug={x.slug} />} titre={nomDe(x.slug)}>
                {r.epuise?.[x.slug] ? <i className="non">Épuisé</i> : !l.length ? "Prix sur demande" : a === b ? euros(a) : `De ${euros(a)} à ${euros(b)}`}
              </Carte>
            );
          })}
        </section>
        <section className="pa-jour">
          <h2>Le reste</h2>
          <Carte ouvre={() => va("message")} image={<Megaphone size={34} aria-hidden />} titre="Message en haut du site">
            {r.message || "Congés, offre du moment…"}
          </Carte>
          <Carte ouvre={() => va("horaires")} image={<Clock size={34} aria-hidden />} titre="Vos horaires">
            {direHoraires(r.horaires || HORAIRES)}
          </Carte>
          <Carte ouvre={() => va("acces")} image={<LockKey size={34} aria-hidden />} titre="Votre accès">
            Vous seul avez le lien
          </Carte>
        </section>
      </div>
      {onglets}
    </>
  );
}

const Carte = ({ ouvre, image, titre, children }: { ouvre: () => void; image: React.ReactNode; titre: string; children: React.ReactNode }) => (
  <article className="pa-client">
    <button type="button" onClick={ouvre}>
      <span className="pa-image">{image}</span>
      <span>
        <strong>{titre}</strong>
        {children}
      </span>
      <CaretRight size={22} weight="bold" aria-hidden />
    </button>
  </article>
);

type Ecran = { r: Reglages; att: boolean; erreur: React.ReactNode; garde: (c: Corps, d: Corps | null) => void; retour: () => void };

function Article({ p, r, att, erreur, garde, retour }: Ecran & { p: Produit }) {
  const avant = Object.fromEntries(p.tailles.map((t) => [t.dimensions, prixDe(r, p, t.dimensions)])),
    fini = !!r.epuise?.[p.slug],
    [v, setV] = useState<Record<string, string>>(() => Object.fromEntries(Object.entries(avant).map(([d, n]) => [d, n === null ? "" : String(n)]))),
    [epuise, setEpuise] = useState(fini),
    [relit, setRelit] = useState(false);
  const change = Object.keys(avant).flatMap((d) => {
      const n = v[d] === "" ? null : Number(v[d]);
      return n === avant[d] ? [] : [{ d, x: avant[d], n }];
    }),
    faux = change.some(({ n }) => n !== null && (n < 1 || n > PRIX_MAX));
  // un zéro en trop ou en moins se voit ici, pas chez le client
  const gros = change.filter(({ x, n }) => x && n && (n > x * 1.4 || n < x * 0.6));
  // l'ensemble doit rester moins cher que ses deux articles
  const nouveau = (s: string, d: string) => {
      if (s === p.slug) return v[d] ? Number(v[d]) : null;
      const a = TOUS.find((x) => x.slug === s)!;
      return a.tailles.some((t) => t.dimensions === d) ? prixDe(r, a, d) : null;
    },
    cher = [ENSEMBLE, ...DEUX].includes(p.slug)
      ? change.filter(({ d }) => {
          const [e, m, s] = [ENSEMBLE, ...DEUX].map((x) => nouveau(x, d));
          return e && m && s && e > m + s;
        })
      : [];
  const envoyer = () => {
    const corps: Corps = {},
      defaire: Corps = {};
    if (change.length) {
      corps.prix = { [p.slug]: Object.fromEntries(change.map(({ d, n }) => [d, n])) };
      defaire.prix = { [p.slug]: Object.fromEntries(change.map(({ d, x }) => [d, x])) };
    }
    if (epuise !== fini) {
      corps.epuise = { [p.slug]: epuise };
      defaire.epuise = { [p.slug]: fini };
    }
    garde(corps, defaire);
  };
  if (relit)
    return (
      <>
        <Haut titre="C'est bien ça ?" sous={nomDe(p.slug)} retour={() => setRelit(false)} />
        <div className="pa-corps">
          <ul className="pa-avant">
            {epuise !== fini && <li>{epuise ? "Épuisé : on ne pourra plus l'acheter." : "De nouveau en vente."}</li>}
            {change.map(({ d, x, n }) => (
              <li key={d}>
                {enCm(d)}
                <span>
                  <s>{dire(x)}</s> <b>{dire(n)}</b>
                </span>
              </li>
            ))}
          </ul>
          {gros.length > 0 && (
            <p className="pa-attention">
              {fr(`Gros changement pour ${gros.map((x) => enCm(x.d)).join(", ")}. Vérifiez qu'il n'y a pas un chiffre en trop ou en moins.`)}
            </p>
          )}
          {cher.length > 0 && (
            <p className="pa-attention">
              {fr(`En ${cher.map((x) => enCm(x.d)).join(", ")}, l'ensemble matelas + sommier devient plus cher que les deux achetés séparément.`)}
            </p>
          )}
          {erreur}
          <button type="button" className="pa-b bleu" disabled={att} onClick={envoyer}>
            {att ? "Un instant…" : "Oui, changer sur le site"}
          </button>
          <button type="button" className="pa-b" disabled={att} onClick={() => setRelit(false)}>
            Corriger
          </button>
        </div>
      </>
    );
  return (
    <>
      <Haut titre={nomDe(p.slug)} retour={retour} />
      <form
        className="pa-corps"
        onSubmit={(e) => {
          e.preventDefault();
          setRelit(true);
          scrollTo(0, 0);
        }}
      >
        <label className="pa-bascule">
          <input type="checkbox" role="switch" checked={!epuise} onChange={(e) => setEpuise(!e.target.checked)} />
          <span>
            <b>{epuise ? "Épuisé" : "En vente"}</b>
            {epuise ? "On ne peut pas l'acheter sur le site." : "Touchez si vous n'en avez plus."}
          </span>
        </label>
        <div className={"pa-prix" + (epuise ? " pale" : "")}>
          {p.tailles.map(({ dimensions: d }) => (
            <label key={d}>
              {enCm(d)}
              <span>
                <input
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={4}
                  value={v[d]}
                  placeholder="?"
                  aria-invalid={v[d] !== "" && Number(v[d]) < 1}
                  className={change.some((x) => x.d === d) ? "neuf" : ""}
                  onFocus={(e) => e.target.select()}
                  onChange={(e) => setV({ ...v, [d]: e.target.value.replace(/\D/g, "") })}
                />
                €
              </span>
            </label>
          ))}
        </div>
        <p className="pa-petit">{fr("Une case vide : le site écrit « Prix sur demande ».")}</p>
        {erreur}
        <div className="pa-garder">
          <button className="pa-b bleu" disabled={faux || (!change.length && epuise === fini)}>
            Enregistrer
          </button>
        </div>
      </form>
    </>
  );
}

function Message({ r, att, erreur, garde, retour }: Ecran) {
  const [t, setT] = useState(r.message || "");
  const net = t.trim();
  return (
    <>
      <Haut titre="Message en haut du site" retour={retour} />
      <form
        className="pa-corps"
        onSubmit={(e) => {
          e.preventDefault();
          garde({ message: net }, { message: r.message || "" });
        }}
      >
        <p className="pa-grand">{fr("Tout le monde le voit, sur toutes les pages, dans la bande jaune.")}</p>
        <label className="pa-champ">
          Votre message
          <input value={t} maxLength={MESSAGE_MAX} onChange={(e) => setT(e.target.value)} placeholder="Fermé du 1er au 15 août" autoComplete="off" />
        </label>
        <p className="pa-apercu">{net ? fr(net) : "Matelas français. Livraison et installation gratuites"}</p>
        <p className="pa-petit">{fr("Laissez vide pour remettre la phrase d'origine. Pensez à l'enlever quand c'est fini.")}</p>
        {erreur}
        <button className="pa-b bleu" disabled={att || net === (r.message || "")}>
          {att ? "Un instant…" : net ? "Mettre sur le site" : "Enlever le message"}
        </button>
      </form>
    </>
  );
}

const LISTE_HEURES = Array.from({ length: 35 }, (_, i) => 6 + i / 2); // de 6 h à 23 h
function Heures({ r, att, erreur, garde, retour }: Ecran) {
  const avant = r.horaires || HORAIRES,
    [h, setH] = useState<Horaires>(avant),
    ok = h.au >= h.du && h.a > h.de;
  const choix = (k: keyof Horaires, nom: string, l: [number, string][]) => (
    <label className="pa-champ">
      {nom}
      <select value={h[k]} onChange={(e) => setH({ ...h, [k]: Number(e.target.value) })}>
        {l.map(([n, t]) => (
          <option key={n} value={n}>
            {t}
          </option>
        ))}
      </select>
    </label>
  );
  const jours = JOURS.map((j, i) => [i, j] as [number, string]),
    heures = LISTE_HEURES.map((n) => [n, heure(n)] as [number, string]);
  return (
    <>
      <Haut titre="Vos horaires" retour={retour} />
      <form
        className="pa-corps"
        onSubmit={(e) => {
          e.preventDefault();
          garde({ horaires: h }, { horaires: avant });
        }}
      >
        <div className="pa-deux">
          {choix("du", "Du", jours)}
          {choix("au", "Au", jours)}
          {choix("de", "De", heures)}
          {choix("a", "À", heures)}
        </div>
        <p className="pa-resume" role="status">
          {ok ? <b>{direHoraires(h)}</b> : "La fin doit venir après le début."}
        </p>
        {erreur}
        <button className="pa-b bleu" disabled={att || !ok || JSON.stringify(h) === JSON.stringify(avant)}>
          {att ? "Un instant…" : "Mettre sur le site"}
        </button>
      </form>
    </>
  );
}

function Acces({ api, retour }: { api: Api; retour: () => void }) {
  const [att, setAtt] = useState(false),
    [fait, setFait] = useState(false),
    [err, setErr] = useState("");
  return (
    <>
      <Haut titre="Votre accès" retour={retour} />
      <div className="pa-corps">
        <p className="pa-grand" role="status">
          {fr(
            fait
              ? "C'est coupé. Votre nouveau lien est dans votre boîte e-mail : ouvrez-le, puis remettez la page sur votre écran d'accueil. L'ancienne icône ne marche plus."
              : "Cette page s'ouvre avec votre lien, et rien d'autre. Ne le donnez à personne.",
          )}
        </p>
        {!fait && (
          <>
            <p>{fr("Téléphone perdu, ou lien vu par quelqu'un ? Coupez tout : l'ancien lien ne marche plus, et vous en recevez un nouveau par e-mail.")}</p>
            <Sur
              att={att}
              classe="rouge"
              oui="Oui, tout couper"
              faire={async () => {
                setAtt(true);
                const x = await api({ action: "couper" });
                setAtt(false);
                setFait(!!x.ok);
                setErr(x.ok ? "" : x.erreur || "reseau");
              }}
            >
              Couper les autres accès
            </Sur>
          </>
        )}
        <p className="pa-err" role="alert">
          {ERR[err] || (err && ERR.reseau)}
        </p>
      </div>
    </>
  );
}
