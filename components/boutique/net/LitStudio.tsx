"use client";
// Un lit dans le studio bleu nuit : des images empilées, aussi nettes que l'écran. Quand `etat` change, le lit change en mouvement.
import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { COTES, IMG, Studio, calques, largeur, place, type EtatLit } from "./studio";

const L: Record<number, number> = { 90: 190, 140: 190, 160: 200 };
type Props = {
  etat: EtatLit;
  nom: string;
  /** affiche la largeur et la longueur */ cotes?: boolean;
  /** le lit se monte la première fois qu'on le voit */ entree?: boolean;
  /** pour prendre la photo du lit ou préparer les choix suivants */ studio?: MutableRefObject<Studio | null>;
  /** largeur du cadre à l'écran, pour choisir la bonne finesse d'image */ sizes?: (part: number) => string;
  /** posé sur le mur, derrière le lit */ mur?: React.ReactNode;
};

export default function LitStudio({
  etat,
  nom,
  cotes,
  entree,
  studio,
  sizes = (p) => `(max-width: 620px) ${Math.round(100 * p)}vw, ${Math.round(780 * p)}px`,
  mur,
}: Props) {
  const [e0] = useState(etat),
    plan = useRef<HTMLDivElement>(null),
    ici = useRef<Studio | null>(null),
    st = studio ?? ici;
  useEffect(() => {
    const p = plan.current;
    if (!p) return;
    const s = (st.current = new Studio(p, IMG, e0));
    s.reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (entree) s.preparer();
    const vu = entree
      ? new IntersectionObserver(
          ([e]) => {
            if (e.intersectionRatio < 0.4) return;
            vu?.disconnect();
            s.entree();
          },
          { threshold: [0, 0.4] },
        )
      : null;
    vu?.observe(p);
    return () => {
      vu?.disconnect();
    };
  }, [e0, entree, st]);
  useEffect(() => {
    st.current?.regler(etat);
  }, [etat.T, etat.mat, etat.som, etat.sur, etat.ore, etat.fait, etat.pale]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <div className="cn-plan" ref={plan} role="img" aria-label={nom}>
        {mur}
        {calques(e0).map(
          (n, k) =>
            n && (
              <div className="cq" data-k={k} key={k} style={{ zIndex: k }}>
                <img
                  src={`${IMG}${n}.webp`}
                  srcSet={`${IMG}m/${n}.webp ${Math.round(800 * largeur(n))}w, ${IMG}${n}.webp ${Math.round(1250 * largeur(n))}w`}
                  sizes={sizes(largeur(n))}
                  alt=""
                  style={place(n)}
                  loading="lazy"
                  draggable={false}
                />
              </div>
            ),
        )}
      </div>
      <div className={"cn-rep" + (cotes ? " vu" : "")} aria-hidden="true">
        {COTES[etat.T].map(([x, y], i) => (
          <span key={i} style={{ left: `${x * 100}%`, top: `${y * 100}%` }}>
            <Rouleau n={i ? L[etat.T] : etat.T} /> cm
          </span>
        ))}
      </div>
    </>
  );
}
function Rouleau({ n }: { n: number }) {
  return (
    <b className="roule">
      {String(n)
        .padStart(3, "\u2007")
        .split("")
        .map((c, i) =>
          /\d/.test(c) ? (
            <span className="r-col" key={i}>
              <span style={{ transform: `translateY(${-10 * +c}%)` }}>
                {"0123456789".split("").map((d) => (
                  <i key={d}>{d}</i>
                ))}
              </span>
            </span>
          ) : null,
        )}
    </b>
  );
}
