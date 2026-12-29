"use client";
// La commande : trois écrans sur téléphone (un à la fois, sans rien faire défiler), une seule page sur ordinateur.
// Ce que le client écrit est gardé dans l'onglet : un retour en arrière ou un paiement annulé ne lui fait rien retaper.
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { CaretDown, Check, CheckCircle, CreditCard, Lock, MapPin, Phone, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { disponible, MOMENTS, SEMAINE } from "@/lib/bon";
import { oreillersSeuls, payer } from "@/lib/boutique";
import { chercherAdresse, commander, coordGardees, DEMO, garder, garderCoord, VIDE, type Adresse, type Coord } from "@/lib/commander";
import { aller, requete } from "@/lib/nav";
import { fondre } from "@/lib/passage";
import { phraseZone, verifierCp } from "@/lib/zone";
import { euros } from "@/data/catalogue";
import FormulaireCommande from "@/components/FormulaireCommande";
import { LignesPanier, OreillersSeuls, Recap, usePanier } from "./Panier";

const ETAPES = ["Votre adresse", "La livraison", "Le paiement"];
const ETAGES = ["Rez-de-chaussée", "1er étage", "2e étage", "3e étage", "4e étage", "5e étage ou plus"];
const TEXTE = {
  nom: "Écrivez votre prénom et votre nom.",
  telephone: "Il manque des chiffres dans le numéro.",
  email: "Vérifiez l'adresse e-mail, par exemple marie@orange.fr.",
  adresse: "Écrivez le numéro et la rue.",
  cp: "Le code postal a 5 chiffres.",
  ville: "Écrivez la ville.",
};
type K = keyof typeof TEXTE;
const bon = (k: K, v: string) =>
  k === "telephone"
    ? v.replace(/\D/g, "").length >= 10
    : k === "email"
      ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
      : k === "cp"
        ? /^\d{5}$/.test(v)
        : v.trim().length > 1;
const tel = (v: string) => {
  const d = v.replace(/[^\d+]/g, "");
  return /^0\d{0,9}$/.test(d) ? d.replace(/(\d{2})(?=\d)/g, "$1 ") : v;
};

export default function Commande() {
  const { lignes, total, nombre, vider } = usePanier();
  const [c, setC] = useState<Coord>(VIDE),
    [et, setEt] = useState(0),
    [err, setErr] = useState<Record<string, string>>({}),
    [cgv, setCgv] = useState(false);
  const [etat, setEtat] = useState<"" | "envoi" | "reseau" | "zone" | "champs" | "prix">(""),
    [demande, setDemande] = useState(false),
    [annule, setAnnule] = useState(false),
    [sugg, setSugg] = useState<Adresse[]>([]);
  const haut = useRef<HTMLDivElement>(null),
    form = useRef<HTMLFormElement>(null),
    stop = useRef<AbortController | null>(null),
    attente = useRef(0);
  useEffect(() => {
    const g = coordGardees();
    if (g) setC({ ...VIDE, ...g });
    setDemande(!!requete().get("produit"));
    if (requete().get("annule")) {
      setAnnule(true);
      if (g) setEt(2);
    }
  }, []);
  // la touche Retour depuis la page de paiement : le bouton doit remarcher
  useEffect(() => {
    const f = (e: PageTransitionEvent) => e.persisted && setEtat("");
    window.addEventListener("pageshow", f);
    return () => window.removeEventListener("pageshow", f);
  }, []);
  // d'un écran à l'autre, un fondu
  const etape = useRef(0);
  etape.current = et;
  const montre = (k: number, enHaut = false) => {
    if (k === etape.current) return;
    fondre(haut.current, () => {
      flushSync(() => setEt(k));
      if (enHaut) haut.current?.scrollIntoView({ block: "start" });
    });
  };
  // la touche Retour du téléphone revient à l'écran d'avant, pas à la page d'avant
  useEffect(() => {
    const f = (e: PopStateEvent) => montre(Math.min(2, Number(e.state?.etape) || 0));
    window.addEventListener("popstate", f);
    return () => window.removeEventListener("popstate", f);
  }, []);
  const z = c.cp.length === 5 ? verifierCp(c.cp) : null,
    loin = z?.etat === "non",
    carte = SITE.paiementEnLigne && z?.etat === "oui";
  // une erreur s'efface dès que c'est bon, pendant qu'on écrit : si elle s'effaçait au moment de toucher le bouton, le bouton bougerait sous le doigt
  const met = (x: Partial<Coord>) => {
    setC((a) => {
      const n = { ...a, ...x };
      garderCoord(n);
      return n;
    });
    setErr((e) => Object.fromEntries(Object.entries(e).filter(([k]) => !(k in x) || !bon(k as K, String(x[k as K])))));
  };
  // des jours de la semaine, jamais une date ; tout coché revient à « tous les jours »
  const bascule = (k: "jours" | "moments", v: string) => {
    const tout = k === "jours" ? SEMAINE : MOMENTS,
      l = tout.filter((y) => (y === v) !== c[k].includes(y));
    met({ [k]: l.length === tout.length ? [] : l });
  };

  function manque() {
    const e: Record<string, string> = {};
    for (const k of Object.keys(TEXTE) as K[]) if (!bon(k, c[k])) e[k] = TEXTE[k];
    setErr(e);
    const p = Object.keys(e)[0];
    if (p) setTimeout(() => (form.current?.elements.namedItem(p) as HTMLInputElement | null)?.focus());
    return !!p;
  }
  function va(k: number, sauter = false) {
    if (k > 0 && (manque() || loin)) {
      setEt(0);
      return;
    }
    if (!sauter && k > et) history.pushState({ ...history.state, etape: k }, "");
    montre(k, true);
  }
  // les adresses se proposent pendant qu'on tape, pas quand le téléphone remplit tout seul
  function ecrit(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    met({ adresse: v });
    clearTimeout(attente.current);
    stop.current?.abort();
    if (!(e.nativeEvent as InputEvent).inputType || v.trim().length < 5) {
      setSugg([]);
      return;
    }
    attente.current = window.setTimeout(() => {
      const a = (stop.current = new AbortController());
      chercherAdresse(v, a.signal)
        .then(setSugg)
        .catch(() => {});
    }, 220);
  }
  async function valider(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    if (matchMedia("(max-width: 860px)").matches && et < 2) {
      va(et + 1);
      return;
    }
    if (manque() || loin) {
      setEt(0);
      return;
    }
    if (!cgv) {
      setErr({ cgv: "Cochez la case pour continuer." });
      document.getElementById("c-cgv")?.focus();
      return;
    }
    const d = new FormData(f);
    d.set("panier", JSON.stringify(lignes));
    d.set("total", String(total)); // le prix qu'il a sous les yeux : si la boutique vient de le changer, on le prévient au lieu de facturer l'autre
    for (const [k, v] of Object.entries(c)) d.set(k, Array.isArray(v) ? v.join(",") : v);
    setEtat("envoi");
    const r = await commander(d, c, lignes, carte);
    if ("erreur" in r) {
      setEtat(r.erreur);
      return;
    }
    garder(r.confirme === false ? { ...r.commande, sansMail: true } : r.commande);
    if (r.paiement) {
      if (r.paiement.champs.length) payer(r.paiement);
      else aller(r.paiement.url);
      return;
    } // le panier reste gardé jusqu'au retour de la page de paiement
    // l'écran reste comme il est jusqu'à la page Merci : sinon le client lirait « Votre panier est vide » juste après avoir commandé
    vider(false);
    garderCoord(null);
    aller("/merci");
    if (DEMO) setTimeout(vider, 300);
  }
  if (demande || !lignes.length)
    return (
      <section className="pl">
        <div className="in cmd-dem">
          <h1>{demande ? "Demander un prix" : "Commander votre literie"}</h1>
          <p className="chapo">
            {demande ? (
              "Laissez vos coordonnées, on vous rappelle avec le prix."
            ) : (
              <>
                Votre panier est vide. <Link href="/matelas">Voir les matelas</Link>, ou dites-nous ce que vous cherchez.
              </>
            )}
          </p>
          <FormulaireCommande />
        </div>
      </section>
    );

  if (oreillersSeuls(lignes))
    return (
      <section className="pl">
        <div className="in cmd-dem">
          <h1>Commander votre literie</h1>
          <LignesPanier />
          <OreillersSeuls />
        </div>
      </section>
    );

  const champ = (k: K, l: string, p: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label htmlFor={"c-" + k} className={"ch ch-" + k}>
      {l}
      <input id={"c-" + k} name={k} value={c[k]} onChange={(e) => met({ [k]: e.target.value })} aria-invalid={!!err[k]} aria-describedby={`e-${k}`} {...p} />
      <span className="err" id={`e-${k}`}>
        {err[k]}
      </span>
    </label>
  );
  return (
    <section className="pl cmd" id="commande">
      <div className="in" ref={haut}>
        <h1>Votre commande</h1>
        {annule && (
          <p className="cmd-non" role="alert">
            <strong>Le paiement n'est pas passé.</strong> Rien n'a été débité, et tout est gardé. Vous pouvez réessayer
            {SITE.telephone && (
              <>
                , ou nous appeler au <a href={`tel:${SITE.telephoneLien}`}>{SITE.telephone}</a>
              </>
            )}
            .
          </p>
        )}
        <ol className="cmd-et">
          {ETAPES.map((t, k) => (
            <li key={t}>
              <button type="button" aria-current={et === k ? "step" : undefined} className={k < et ? "fait" : ""} onClick={() => va(k)}>
                {t}
              </button>
            </li>
          ))}
        </ol>
        <form ref={form} className="cmd-g" method="post" action="/api/commande" onSubmit={valider} noValidate>
          <input type="hidden" name="type" value="commande" />
          <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="cache" aria-hidden="true" />
          <details className="cmd-res">
            <summary>
              <span>
                {nombre} article{nombre > 1 ? "s" : ""}, livré{nombre > 1 ? "s" : ""} et installé{nombre > 1 ? "s" : ""}
              </span>
              <strong>{euros(total)}</strong>
              <CaretDown size={18} aria-hidden />
            </summary>
            <LignesPanier />
          </details>
          <div className="cmd-f">
            <div className={"cmd-b" + (et === 0 ? " la" : "")}>
              <h2>Où est-ce qu'on livre ?</h2>
              <div className="champs">
                {champ("nom", "Prénom et nom", { autoComplete: "name", autoCapitalize: "words" })}
                {champ("telephone", "Téléphone", {
                  type: "tel",
                  inputMode: "tel",
                  autoComplete: "tel",
                  onChange: (e) => met({ telephone: tel(e.target.value) }),
                })}
                {champ("email", "E-mail, pour recevoir votre bon de commande", {
                  type: "email",
                  autoComplete: "email",
                  spellCheck: false,
                  autoCapitalize: "off",
                })}
                <div className="ch-adr">
                  {champ("adresse", "Adresse", {
                    autoComplete: "street-address",
                    onChange: ecrit,
                    onKeyDown: (e) => {
                      if (e.key === "Escape") setSugg([]);
                    },
                  })}
                  {sugg.length > 0 && (
                    <ul id="c-sugg" className="sugg">
                      {sugg.map((a) => (
                        <li key={a.rue + a.cp}>
                          <button
                            type="button"
                            onClick={() => {
                              met({ adresse: a.rue, cp: a.cp, ville: a.ville });
                              setSugg([]);
                            }}
                          >
                            <MapPin size={18} aria-hidden />
                            <span>
                              {a.rue}
                              <small>
                                {a.cp} {a.ville}
                              </small>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {champ("cp", "Code postal", {
                  inputMode: "numeric",
                  autoComplete: "postal-code",
                  maxLength: 5,
                  onChange: (e) => {
                    const v = e.target.value.replace(/\D/g, ""),
                      r = v.length === 5 ? verifierCp(v) : null;
                    met({ cp: v, ...(r && !c.ville && r.km !== undefined && r.km < 3 ? { ville: "Nantes" } : {}) });
                  },
                })}
                {champ("ville", "Ville", { autoComplete: "address-level2", autoCapitalize: "words" })}
              </div>
              <p className={"zone-r " + (z?.etat || "")} aria-live="polite">
                {z && (
                  <>
                    {z.etat === "oui" ? <CheckCircle size={22} weight="fill" aria-hidden /> : <WarningCircle size={22} weight="fill" aria-hidden />}
                    <span>{phraseZone(z)}</span>
                  </>
                )}
              </p>
              {loin ? (
                <Link href="/contact" className="bouton large cmd-s">
                  Demander à être rappelé
                </Link>
              ) : (
                <button type="button" className="bouton large cmd-s" onClick={() => va(1)}>
                  Continuer
                </button>
              )}
            </div>
            <div className={"cmd-b" + (et === 1 ? " la" : "")}>
              <h2>{"Quels jours êtes-vous chez vous\u00a0?"}</h2>
              <p className="cmd-a">Dites-nous vos jours en général, pas une date.</p>
              <div className="jours" role="group" aria-label="Les jours où vous êtes chez vous, en général">
                <button type="button" className="tous" aria-pressed={!c.jours.length} onClick={() => met({ jours: [] })}>
                  Tous les jours
                </button>
                {SEMAINE.map((j) => (
                  <button key={j} type="button" aria-pressed={c.jours.includes(j)} onClick={() => bascule("jours", j)}>
                    {j}
                  </button>
                ))}
              </div>
              <div className="jours moments" role="group" aria-label="Le moment de la journée">
                <button type="button" aria-pressed={!c.moments.length} onClick={() => met({ moments: [] })}>
                  Peu importe
                </button>
                {MOMENTS.map((j) => (
                  <button key={j} type="button" aria-pressed={c.moments.includes(j)} onClick={() => bascule("moments", j)}>
                    {j}
                  </button>
                ))}
              </div>
              <p className="cmd-tel">
                <Phone size={20} aria-hidden />
                <span>
                  On vous appelle pour <strong>fixer la date ensemble</strong>, au plus tard 30 jours après la commande.
                </span>
              </p>
              <fieldset className="choix-taille">
                <legend>Votre ancienne literie</legend>
                {[
                  ["oui", "Vous l'emportez"],
                  ["non", "Je la garde"],
                ].map(([v, t]) => (
                  <label key={v}>
                    <input type="radio" name="reprise" value={v} checked={c.reprise === v} onChange={() => met({ reprise: v })} />
                    <span>
                      <strong>{t}</strong>
                    </span>
                  </label>
                ))}
              </fieldset>
              {/* rien d'obligatoire ici : on vous appelle de toute façon */}
              <details className="cmd-plus" open={!!(c.etage || c.detail) || undefined}>
                <summary>
                  Étage, ascenseur, portail… <span>facultatif</span>
                </summary>
                <div className="cmd-2">
                  <label className="ch" htmlFor="c-etage">
                    Étage
                    <select id="c-etage" name="etage" value={c.etage} onChange={(e) => met({ etage: e.target.value })}>
                      <option value="">À préciser</option>
                      {ETAGES.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  <fieldset className="choix-taille" disabled={c.etage === ETAGES[0]}>
                    <legend>Ascenseur</legend>
                    {[
                      ["oui", "Oui"],
                      ["non", "Non"],
                    ].map(([v, t]) => (
                      <label key={v}>
                        <input type="radio" name="ascenseur" value={v} checked={c.ascenseur === v} onChange={() => met({ ascenseur: v })} />
                        <span>
                          <strong>{t}</strong>
                        </span>
                      </label>
                    ))}
                  </fieldset>
                </div>
                <label className="ch" htmlFor="c-detail">
                  Quelque chose à savoir ? (facultatif)
                  <input
                    id="c-detail"
                    name="detail"
                    value={c.detail}
                    maxLength={240}
                    placeholder="Code du portail, escalier étroit…"
                    onChange={(e) => met({ detail: e.target.value })}
                  />
                </label>
              </details>
              <button type="button" className="bouton large cmd-s" onClick={() => va(2)}>
                Continuer
              </button>
            </div>
            <div className={"cmd-b" + (et === 2 ? " la" : "")}>
              <h2>Paiement</h2>
              <dl className="cmd-v">
                <div>
                  <dt>Livré chez</dt>
                  <dd>
                    {c.nom || "…"}
                    <span>{[c.adresse, `${c.cp} ${c.ville}`].filter((x) => x.trim()).join(", ")}</span>
                    <button type="button" className="lien-bouton" onClick={() => va(0)} aria-label="Modifier l'adresse">
                      Modifier
                    </button>
                  </dd>
                </div>
                <div>
                  <dt>Vos jours</dt>
                  <dd>
                    {disponible(c).replace(/^./, (x) => x.toUpperCase())}
                    <span>Date fixée ensemble, sous 30 jours.</span>
                    <button type="button" className="lien-bouton" onClick={() => va(1)} aria-label="Modifier la livraison">
                      Modifier
                    </button>
                  </dd>
                </div>
                <div className="cmd-tt">
                  <dt>À payer</dt>
                  <dd>
                    <strong>{euros(total)}</strong>
                    <span>{c.reprise === "non" ? "TTC, livraison comprise" : "TTC, livraison et reprise comprises"}</span>
                  </dd>
                </div>
              </dl>
              <p className="cmd-pay">
                <CreditCard size={26} weight="light" aria-hidden />
                <span>
                  {carte
                    ? "Par carte bancaire, sur la page sécurisée de myPOS. Le site ne voit jamais votre numéro de carte."
                    : z && z.etat !== "oui"
                      ? "Rien à payer maintenant : on vérifie d'abord qu'on peut vous livrer, puis on vous appelle."
                      : "Rien à payer maintenant : on vous appelle pour confirmer, puis vous réglez par carte."}
                </span>
              </p>
              {/* le lien est à côté de la case : en la cochant, personne ne quitte sa commande par erreur */}
              <div className="case">
                <label htmlFor="c-cgv">
                  <input
                    id="c-cgv"
                    type="checkbox"
                    name="cgv"
                    value="oui"
                    checked={cgv}
                    onChange={(e) => {
                      setCgv(e.target.checked);
                      setErr({});
                    }}
                    aria-invalid={!!err.cgv}
                    aria-describedby="e-cgv"
                  />
                  <span>J'ai lu et j'accepte les conditions générales de vente.</span>
                </label>
                <Link href="/conditions-generales-de-vente" target="_blank">
                  Les lire<span className="visually-hidden"> : conditions générales de vente, dans un nouvel onglet</span>
                </Link>
              </div>
              <span className="err" id="e-cgv">
                {err.cgv}
              </span>
              <button className="bouton bouton-or large" disabled={etat === "envoi"}>
                {etat === "envoi" ? (
                  "Un instant…"
                ) : carte ? (
                  <>
                    <Lock size={20} aria-hidden /> Commander et payer {euros(total)}
                  </>
                ) : (
                  "Commander avec obligation de paiement"
                )}
              </button>
              <p className="err" role="alert">
                {etat === "prix" && (
                  <>
                    Un prix vient de changer.{" "}
                    <button type="button" onClick={() => location.reload()}>
                      Voir le nouveau prix
                    </button>
                  </>
                )}
                {etat === "reseau"
                  ? "La commande n'est pas partie. Réessayez dans une minute, tout est gardé."
                  : etat === "zone"
                    ? "On ne livre pas encore à cette adresse. Appelez-nous, on regarde ensemble."
                    : etat === "champs"
                      ? "Il manque une information dans l'adresse. Vérifiez la première étape."
                      : ""}
              </p>
              <p className="petit centre">
                <Check size={16} aria-hidden /> 14 jours pour changer d'avis, retour à vos frais.{" "}
                <Link href="/garantie-legale" target="_blank">
                  Garantie légale de 2 ans
                </Link>
              </p>
            </div>
          </div>
          <aside className="cmd-r" aria-label="Votre panier">
            <h2>Votre panier</h2>
            <LignesPanier />
            <Recap />
          </aside>
        </form>
      </div>
    </section>
  );
}
