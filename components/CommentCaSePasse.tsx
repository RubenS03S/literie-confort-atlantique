"use client";
// « Comment ça se passe » : la même chambre, du vieux lit creusé au premier soir. À chaque étape, la vague du logo la traverse,
// et derrière elle tout a changé, même la couleur du titre. Les étapes s'enchaînent toutes seules une fois ; on peut aussi toucher celle qu'on veut voir.
// Les images sont calculées (public/jour), les styles sont dans app/jour.css. Rien que des déplacements : fluide sur tous les téléphones.
import { useCallback, useEffect, useRef, useState } from "react";
import { fr } from "@/lib/typo";
import { MER, TRAVERSE } from "@/lib/vague";
import Titre, { Trait } from "./Titre";
import Vague from "./Vague";

const TITRE = "Comment ça se passe";
const ETAPES = [
  {
    img: "avant",
    alt: "Une chambre avec un vieux lit au matelas creusé",
    titre: "On fixe la date ensemble",
    texte: "On vous appelle pour choisir le jour.",
  },
  {
    img: "depart",
    alt: "Le vieux matelas, sanglé debout sur un diable",
    titre: "On enlève l'ancien lit",
    texte: "On l'emporte, avec les cartons.",
  },
  {
    img: "neuf",
    alt: "Le nouveau matelas sur son sommier, à la même place",
    titre: "On monte le nouveau",
    texte: "Dans la chambre, même à l'étage.",
  },
  {
    img: "soir",
    alt: "Le soir, le lit est fait et les lampes de chevet sont allumées",
    titre: "Le soir, vous dormez dedans",
    texte: "14 jours pour changer d'avis.",
  },
];
const COURBE = "cubic-bezier(0.5, 0.05, 0.25, 1)";

export default function CommentCaSePasse() {
  const [etape, setEtape] = useState(0);
  const scene = useRef<HTMLDivElement>(null);
  const ruban = useRef<HTMLDivElement>(null);
  const ici = useRef(0); // l'étape à l'écran
  const enRoute = useRef<Animation[]>([]);
  const choisie = useRef(false); // le client a touché une étape : on ne continue plus tout seul

  /** la vague traverse la chambre ; derrière elle, l'étape `k` */
  const montrer = useCallback(async (k: number) => {
    const etats = scene.current?.querySelectorAll<HTMLElement>(".jour-etat");
    if (!etats || k === ici.current) return;
    enRoute.current.forEach((a) => a.finish());
    const avant = etats[ici.current],
      apres = etats[k],
      photo = apres.querySelector("img")!;
    ici.current = k;
    setEtape(k);
    photo.loading = "eager";
    await Promise.race([photo.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]);
    if (ici.current !== k) return; // une autre étape a été touchée pendant ce temps
    const fini = () => {
      etats.forEach((x) => x.classList.toggle("la", x === apres));
      apres.classList.remove("arrive");
      ruban.current?.classList.remove("la");
    };
    if (!apres.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return fini();
    avant.classList.add("la");
    apres.classList.add("arrive");
    ruban.current!.classList.add("la");
    const t: KeyframeAnimationOptions = { duration: innerWidth < 900 ? 950 : 1200, easing: COURBE, fill: "both" };
    // l'étape glisse avec la vague, son image glisse d'autant dans l'autre sens : elle ne bouge pas, elle se découvre
    const a = [
      apres.animate({ transform: ["translate3d(-100%, 0, 0)", "translate3d(0, 0, 0)"] }, t),
      apres.firstElementChild!.animate({ transform: ["translate3d(100%, 0, 0)", "translate3d(0, 0, 0)"] }, t),
      ruban.current!.animate({ transform: ["translate3d(-100%, 0, 0)", "translate3d(0, 0, 0)"] }, t),
    ];
    enRoute.current = a;
    await a[0].finished.catch(() => {});
    if (enRoute.current === a) enRoute.current = [];
    if (ici.current === k) fini();
    a.forEach((x) => x.cancel());
  }, []);

  // quand la chambre est à l'écran, les étapes se suivent une fois
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t = 0;
    const suite = (attente: number) => {
      clearTimeout(t);
      t = window.setTimeout(() => {
        if (choisie.current || ici.current >= ETAPES.length - 1) return;
        montrer(ici.current + 1);
        suite(3500);
      }, attente);
    };
    const o = new IntersectionObserver(([e]) => (e.isIntersecting ? suite(ici.current ? 2200 : 1500) : clearTimeout(t)), { threshold: 0.6 });
    o.observe(scene.current!);
    return () => {
      o.disconnect();
      clearTimeout(t);
    };
  }, [montrer]);

  return (
    <section className="jour" aria-labelledby="jour-titre">
      <Vague sens={-1} />
      <div className="jour-scene" ref={scene}>
        {ETAPES.map((e, i) => (
          <div key={e.img} className={`jour-etat ${e.img}` + (i ? "" : " la")}>
            <div>
              <picture>
                <source media="(min-width: 620px)" srcSet={`/jour/g/${e.img}.webp 1500w, /jour/${e.img}.webp 2600w`} sizes="100vw" width={2600} height={1016} />
                <img src={`/jour/m/${e.img}.webp`} alt={e.alt} width={1180} height={1228} loading="lazy" draggable={false} />
              </picture>
              <div className="in jour-tete">
                {/* le titre est dans chaque étape : il change de couleur quand la vague passe dessus. Le vrai est dans la première. */}
                {i ? (
                  <p className="titre" data-titre={TITRE} aria-hidden="true">
                    <Trait />
                  </p>
                ) : (
                  <Titre id="jour-titre">{TITRE}</Titre>
                )}
              </div>
            </div>
          </div>
        ))}
        <div className="jour-ruban" ref={ruban} aria-hidden="true">
          <svg viewBox="0 0 200 1200" preserveAspectRatio="none" focusable="false">
            <path className="v-mer" d={TRAVERSE.bleu} />
            <path className="v-or" d={TRAVERSE.or} />
            <path className="v-filet" d={TRAVERSE.filet} />
          </svg>
        </div>
      </div>
      <div className="jour-bas">
        <svg className="jour-vague" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="v-or" d={MER.or} />
          <path className="v-filet" d={MER.filet} />
          <path className="v-corps" d={MER.corps} />
        </svg>
        <ol className="in">
          {ETAPES.map((e, i) => (
            <li key={e.img} className={i < etape ? "faite" : ""}>
              <button
                type="button"
                aria-current={i === etape ? "step" : undefined}
                onClick={() => {
                  choisie.current = true;
                  montrer(i);
                }}
              >
                <b aria-hidden="true">{i + 1}</b>
                <span>
                  <strong>{e.titre}</strong>
                  {fr(e.texte)}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
