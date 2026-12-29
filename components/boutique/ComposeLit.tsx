"use client";
// « Composez votre lit » : le lit change sous les yeux à chaque choix. Une question à la fois, le prix toujours visible.
// Tout est fait d'images préparées (public/lit-net) : aussi net sur un téléphone que sur un grand écran, et rien à calculer.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Bed, Check, MagnifyingGlassPlus } from "@phosphor-icons/react/dist/ssr";
import { euros, sansPrix } from "@/data/catalogue";
import { apresLesPhotos } from "@/lib/avance";
import { TAILLES_LIT, taille } from "@/lib/boutique";
import { DEPART, MATELAS, enImages, OREILLER, SOMMIER, SUR, lignesDe, normaliser, ticketDe, type Config } from "@/lib/lits";
import { volerPhoto } from "@/lib/voler";
import { FormulaireRappel } from "../Rappel";
import { usePanier } from "./Panier";
import LitStudio from "./net/LitStudio";
import { COUETTE, IMG, PRES, ZOOM, type EtatLit, type Studio } from "./net/studio";
import Prix from "./Prix";
import Eco from "./Eco";
import Titre, { Ruban } from "../Titre";
import Vague from "../Vague";

const ETAPES = ["Taille", "Matelas", "Sommier", "Surmatelas", "Oreillers"] as const;
const QUESTION = ["Quelle taille ?", "Quel matelas ?", "Avec un sommier ?", "Encore plus moelleux ?", "Combien d'oreillers ?"];
const AIDE = [
  "À deux, prenez au moins 140 de large.",
  "Deux modèles ici, les autres sont dans le catalogue.",
  "Livré monté, pieds vissés.",
  "7 cm de mémoire de forme par-dessus.",
  "Livrés avec le lit, le même jour.",
];
// ce que dit le bouton jaune : la question d'après, jamais autre chose
const SUITE = ["le matelas", "le sommier", "le surmatelas", "les oreillers"];
const etatDe = (c: Config, fait: boolean): EtatLit => ({
  T: +c.dim.split(" ")[0] as EtatLit["T"],
  mat: c.mat.includes("premium") ? "lat" : "mou",
  som: c.som,
  sur: c.sur,
  ore: c.ore,
  fait,
});

export default function ComposeLit({ depart, titre: H = "h2" }: { depart?: string; titre?: "h1" | "h2" }) {
  const { ajouter } = usePanier();
  const debut = useMemo(() => normaliser({ ...DEPART, mat: depart || DEPART.mat, ore: depart ? 0 : DEPART.ore }), [depart]);
  const [cf, setCf] = useState<Config>(debut),
    [et, setEt] = useState(0),
    [fait, setFait] = useState(false),
    [pres, setPres] = useState(false),
    [vu, setVu] = useState(false),
    [part, setPart] = useState(false),
    [pret, setPret] = useState(false),
    [demande, setDemande] = useState(false); // la question d'après les oreillers : le prénom et le téléphone
  const boite = useRef<HTMLElement>(null),
    cadre = useRef<HTMLDivElement>(null),
    st = useRef<Studio | null>(null),
    panneau = useRef<HTMLDivElement>(null);
  const t = TAILLES_LIT.find((x) => x.dim === cf.dim)!,
    surOk = !!taille(SUR, cf.dim) && enImages(SUR.slug, cf.dim),
    lignes = useMemo(() => lignesDe(cf), [cf]),
    tk = useMemo(() => ticketDe(lignes), [lignes]);
  const change = useCallback((x: Partial<Config>) => {
    setPres(false);
    setDemande(false);
    setCf((c) => normaliser({ ...c, ...x }));
  }, []);
  const prixDe = (p: typeof SUR, d = cf.dim, q = 1) => {
    const x = taille(p, d)?.prix;
    return x == null ? sansPrix(p) : euros(x * q);
  };

  // les autres tailles se préparent quand la section approche, après les photos de la page
  useEffect(() => {
    const b = boite.current;
    if (!b) return;
    let annuler = () => {};
    const o = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        o.disconnect();
        annuler = apresLesPhotos(() => st.current?.prevoir(TAILLES_LIT.map((x) => etatDe(normaliser({ ...debut, dim: x.dim }), false))));
      },
      { rootMargin: "500px" },
    );
    o.observe(b);
    // le tissu de près ne se charge que quand le lit est à l'écran
    const v = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.disconnect();
          setVu(true);
        }
      },
      { threshold: 0.25 },
    );
    v.observe(cadre.current!);
    return () => {
      annuler();
      o.disconnect();
      v.disconnect();
    };
  }, [debut]);
  // les images des choix de la question en cours sont prêtes avant qu'on appuie
  useEffect(() => {
    const s = st.current;
    if (!s || !et) return;
    const c = (x: Partial<Config>) => etatDe(normaliser({ ...cf, ...x }), fait);
    s.prevoir(
      et === 1
        ? MATELAS.map((p) => c({ mat: p.slug }))
        : et === 2
          ? [c({ som: !cf.som })]
          : et === 3
            ? [c({ sur: !cf.sur })]
            : ([0, 1, 2] as const).map((n) => c({ ore: n })),
    );
    if (et === 4) s.prevoir([etatDe(cf, true)]); // la couette, pour le dernier bouton
  }, [et, cf, fait]);
  useEffect(() => {
    const f = (e: Event) => {
      setEt(0);
      change((e as CustomEvent<Config>).detail);
    };
    window.addEventListener("lca-lit", f);
    return () => window.removeEventListener("lca-lit", f);
  }, [change]);

  const photo = () => {
    try {
      return st.current?.photo();
    } catch {
      return undefined; // sans photo
    }
  };
  /** Le dernier bouton : la couette tombe sur le lit, « Votre lit est prêt », et la suite s'ouvre. */
  async function coucher() {
    const s = st.current,
      c = cadre.current,
      dort = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
    setPres(false);
    if (!s || !c) return;
    if (s.reduit) return setFait(true);
    // au téléphone, le lit est au-dessus du bouton : on le remet sous les yeux
    const r = c.getBoundingClientRect(),
      vu = Math.min(r.bottom, innerHeight) - Math.max(r.top, 70);
    const charge = s.pret(etatDe(cf, true));
    if (vu < r.height * 0.75) {
      scrollBy({ top: r.top - Math.max(70, (innerHeight - r.height) / 2), behavior: "smooth" });
      await dort(480);
    }
    await charge;
    if (!fait) {
      setFait(true);
      await dort(160 + COUETTE * 0.8);
    }
    setPret(true);
    await dort(1050);
  }
  async function finir(suite: () => void | Promise<void>) {
    if (part) return;
    setPart(true);
    try {
      await coucher();
      await suite();
    } finally {
      setPart(false);
      setPret(false);
    }
  }
  // les cadres laissent la place au prénom et au téléphone, au même endroit
  function demander() {
    setDemande(true);
    setTimeout(() => {
      const p = panneau.current,
        b = p?.getBoundingClientRect();
      p?.querySelector("h2")?.focus({ preventScroll: true });
      if (b && b.bottom > innerHeight - 16) scrollBy({ top: Math.min(b.bottom - innerHeight + 24, b.top - 80), behavior: "smooth" });
    }, 60);
  }
  // la photo du panier montre le lit choisi, sans la couette, qui n'est pas vendue avec
  const acheter = () => {
    const ph = fait ? undefined : photo();
    return finir(async () => {
      const beau = photo();
      await volerPhoto(beau, cadre.current?.getBoundingClientRect());
      ajouter(lignes, ph ?? beau);
      setEt(0);
      setFait(false);
    });
  };
  const macro = et === 2 && cf.som ? "som" : et === 4 && cf.ore ? "ore" : cf.sur ? "sur" : cf.mat.includes("premium") ? "lat" : "mou",
    [px, py] = PRES[`${macro}-${t.l}`],
    z = (ZOOM as unknown as Record<string, number>)[macro];
  const nomLit = `${tk.lignes.map((l) => l.nom).join(", ")}, en ${cf.dim} cm`,
    exemple = tk.lignes.some((l) => l.exemple);
  const resume = [
    `lit ${cf.dim}`,
    cf.mat.includes("premium") ? "matelas Confort Premium" : "matelas mousse 19 cm",
    cf.som && "sommier",
    cf.sur && "surmatelas Royal Palace",
    cf.ore > 0 && `${cf.ore} oreiller${cf.ore > 1 ? "s" : ""}`,
  ]
    .filter(Boolean)
    .join(", ");
  const vig = (n: string) => `${IMG}v/${n}.webp`;
  return (
    <>
      <section className={"pl cn" + (pres ? " pres" : "")} id="lit-complet" ref={boite}>
        <div className="in cn-h sur-bleu">
          <Titre niveau={H}>Composez votre lit{H === "h1" && <span className="visually-hidden">, livré et monté à Nantes</span>}</Titre>
        </div>
        <div className="cn-scene">
          <div className="cn-cadre" ref={cadre} style={{ "--px": px, "--py": py, "--z": z } as React.CSSProperties}>
            <div className="cn-large" aria-hidden="true" style={{ backgroundImage: `url(${IMG}piece.webp)` }} />
            <LitStudio
              etat={etatDe(cf, fait)}
              nom={`Votre lit : ${nomLit}`}
              cotes={et === 0 && !fait && !pres}
              entree
              studio={st}
              mur={<Ruban className="cn-ruban" />}
            />
          </div>
          {(vu || pres) && (
            <img
              className="cn-macro"
              src={`${IMG}pres-${macro}.webp`}
              alt={pres ? "Le tissu et les coutures, de près" : ""}
              aria-hidden={!pres}
              draggable={false}
            />
          )}
          <p className={"cn-pret" + (pret ? " la" : "")} role="status">
            {pret && (
              <>
                <Check size={22} weight="bold" aria-hidden /> Votre lit est prêt
              </>
            )}
          </p>
          <div className="cn-vues">
            <button
              type="button"
              aria-pressed={fait}
              onClick={() => {
                setPres(false);
                setFait(!fait);
              }}
            >
              <Bed size={20} aria-hidden />
              {fait ? "Défaire le lit" : "Faire le lit"}
            </button>
            <button type="button" aria-pressed={pres} onClick={() => setPres(!pres)}>
              {pres ? <ArrowLeft size={20} aria-hidden /> : <MagnifyingGlassPlus size={20} aria-hidden />}
              {pres ? "Tout le lit" : "Voir de près"}
            </button>
          </div>
        </div>
        <div className="in cn-in">
          <div className="cn-p">
            <ol className="cn-et">
              {ETAPES.map((e, k) => (
                <li key={e}>
                  <button
                    type="button"
                    aria-current={et === k && !demande ? "step" : undefined}
                    className={k < et || demande ? "fait" : ""}
                    onClick={() => {
                      setPres(false);
                      setDemande(false);
                      setEt(k);
                    }}
                  >
                    <b aria-hidden="true">{k < et || demande ? <Check size={15} weight="bold" /> : k + 1}</b>
                    <span>{e}</span>
                  </button>
                </li>
              ))}
            </ol>
            {demande ? (
              <div className="cn-q cn-demande" ref={panneau}>
                <h2 tabIndex={-1}>On vous donne le prix</h2>
                <p>{resume[0].toUpperCase() + resume.slice(1)}. Livré, monté, ancien lit repris.</p>
                <FormulaireRappel
                  id="lit"
                  message={`Demande de prix depuis « Composez votre lit » : ${resume}`}
                  bouton="Recevoir le prix"
                  merci="C'est noté, on vous rappelle avec le prix."
                />
                <button type="button" className="cn-retour" onClick={() => setDemande(false)}>
                  <ArrowLeft size={17} weight="bold" aria-hidden /> Changer mon lit
                </button>
              </div>
            ) : (
              <>
                <div className={"cn-q" + (et === 4 ? " cn-fin" : "")} key={et}>
                  <h2>{QUESTION[et]}</h2>
                  <p>{et === 3 && !surOk ? "Ici, en 140 ou en 160 de large." : AIDE[et]}</p>
                  <div className="cn-os" role="group" aria-label={ETAPES[et]}>
                    {et === 0 &&
                      TAILLES_LIT.map((x) => (
                        <Opt
                          key={x.dim}
                          on={cf.dim === x.dim}
                          clic={() => change({ dim: x.dim })}
                          titre={x.dim}
                          detail={x.places === 2 ? `${x.l / 2} cm chacun` : "Une personne"}
                          img={vig(`t-${x.l}`)}
                        />
                      ))}
                    {et === 1 &&
                      MATELAS.map((p) => {
                        const d = taille(p, cf.dim),
                          l = p.slug.includes("premium");
                        return (
                          <Opt
                            key={p.slug}
                            on={cf.mat === p.slug}
                            off={!d || !enImages(p.slug, cf.dim)}
                            clic={() => change({ mat: p.slug })}
                            titre={l ? "Premium, spécial dos" : "Mousse 19 cm"}
                            detail={d && enImages(p.slug, cf.dim) ? prixDe(p) : "À partir de 140"}
                            img={vig(l ? "m-lat" : "m-mou")}
                          />
                        );
                      })}
                    {et === 2 && (
                      <>
                        <Opt on={cf.som} clic={() => change({ som: true })} titre="Avec sommier" detail={prixDe(SOMMIER)} img={vig("s-1")} />
                        <Opt on={!cf.som} clic={() => change({ som: false })} titre="J'ai le mien" detail="Matelas seul" img={vig("s-0")} />
                      </>
                    )}
                    {et === 3 && (
                      <>
                        <Opt on={!cf.sur} clic={() => change({ sur: false })} titre="Non merci" detail="Le matelas suffit" img={vig("u-0")} />
                        {surOk && <Opt on={cf.sur} clic={() => change({ sur: true })} titre="Royal Palace" detail={prixDe(SUR)} img={vig("u-1")} />}
                      </>
                    )}
                    {et === 4 &&
                      ([0, 1, 2] as const)
                        .filter((n) => n <= t.places)
                        .map((n) => (
                          <Opt
                            key={n}
                            on={cf.ore === n}
                            clic={() => change({ ore: n })}
                            titre={n === 0 ? "Aucun" : n === 1 ? "1 oreiller" : "2 oreillers"}
                            detail={n && OREILLER.tailles[0].prix !== null ? prixDe(OREILLER, OREILLER.tailles[0].dimensions, n) : undefined}
                            img={vig(`o-${n}`)}
                          />
                        ))}
                  </div>
                </div>
                {et === 4 && (
                  <p className="cn-resume">
                    Votre lit : <strong>{resume}</strong>.
                  </p>
                )}
                <div className={"cn-bas" + (tk.complet ? "" : " sans-prix")}>
                  {tk.complet && (
                    <div className="cn-prix">
                      <span>
                        Livré et installé{exemple && <small>Prix d'exemple</small>}
                        <Eco n={tk.eco} />
                      </span>
                      <strong>
                        <Prix n={tk.total} />
                      </strong>
                    </div>
                  )}
                  {et < 4 ? (
                    <button
                      type="button"
                      className="bouton bouton-or"
                      onClick={() => {
                        setPres(false);
                        setEt(et + 1);
                      }}
                    >
                      Suivant : {SUITE[et]}
                    </button>
                  ) : tk.complet ? (
                    <button type="button" className="bouton bouton-or" onClick={acheter} disabled={part}>
                      Ajouter ce lit au panier
                    </button>
                  ) : (
                    <button type="button" className="bouton bouton-or" onClick={() => finir(demander)}>
                      Recevoir le prix de ce lit
                    </button>
                  )}
                </div>
              </>
            )}
            {fait && !demande && (
              <p className="cn-note">
                {cf.ore < t.places
                  ? "La couette et les oreillers sont là pour l'image, ils ne sont pas comptés."
                  : "La couette est là pour l'image, elle n'est pas vendue avec."}
              </p>
            )}
          </div>
        </div>
        <Vague bas />
      </section>
    </>
  );
}
function Opt({ on, off, clic, titre, detail, img }: { on: boolean; off?: boolean; clic: () => void; titre: string; detail?: string; img: string }) {
  return (
    <button type="button" className="cn-o" aria-pressed={on} disabled={off} onClick={clic}>
      <img src={img} alt="" width={336} height={252} />
      <strong>{titre}</strong>
      {detail && <span>{detail}</span>}
      {on && <Check size={16} weight="bold" aria-hidden />}
    </button>
  );
}
