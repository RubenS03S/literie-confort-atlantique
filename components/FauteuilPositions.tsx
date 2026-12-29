"use client";
// Le fauteuil bouge en continu, comme le vrai : on garde le doigt sur la télécommande, il avance ; on lâche, il s'arrête.
// Ce sont les vraies photos : le corps, le dossier et le repose-pieds ont été découpés et tournent autour de leur axe.
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, Armchair } from "@phosphor-icons/react/dist/ssr";
import { PRODUITS, sansPrix, vedette } from "@/data/catalogue";
import { POSES, type Mat, type Poses } from "@/data/fauteuil-poses";
import Prix from "./boutique/Prix";
import Titre from "./Titre";

const MOD = {
  paris: { slug: "fauteuil-relax-paris", nom: "Paris", moteur: "1 moteur : le dossier et le repose-pieds bougent ensemble.", dim: "L 86 × P 95 × H 108 cm" },
  bordeaux: {
    slug: "fauteuil-relax-bordeaux",
    nom: "Bordeaux",
    moteur: "2 moteurs : le dossier et le repose-pieds se règlent séparément.",
    dim: "L 91 × P 94 × H 109 cm",
  },
} as const;
type Nom = keyof typeof MOD;
const PIECES = ["socle04", "socle06", "pied06", "coque06", "dos04", "dos06", "dos05", "corps04", "corps06", "corps05"];
const mul = (a: Mat, b: Mat): Mat => [
  a[0] * b[0] + a[2] * b[1],
  a[1] * b[0] + a[3] * b[1],
  a[0] * b[2] + a[2] * b[3],
  a[1] * b[2] + a[3] * b[3],
  a[0] * b[4] + a[2] * b[5] + a[4],
  a[1] * b[4] + a[3] * b[5] + a[5],
];
const inv = (m: Mat): Mat => {
  const d = m[0] * m[3] - m[1] * m[2],
    a = m[3] / d,
    b = -m[1] / d,
    c = -m[2] / d,
    e = m[0] / d;
  return [a, b, c, e, -(a * m[4] + c * m[5]), -(b * m[4] + e * m[5])];
};
const tour = (a: number, x: number, y: number, dx = 0, dy = 0, s = 1): Mat => {
  const c = Math.cos(a) * s,
    n = Math.sin(a) * s;
  return [c, n, -n, c, x + dx - c * x + n * y, y + dy - n * x - c * y];
};
/** Position intermédiaire : la pièce tourne autour de son centre au lieu de se déformer. */
const entre = (m: Mat, [x, y]: number[], t: number) =>
  tour(Math.atan2(m[1], m[0]) * t, x, y, (m[0] * x + m[2] * y + m[4] - x) * t, (m[1] * x + m[3] * y + m[5] - y) * t);
const born = (x: number) => Math.max(0, Math.min(1, x));

function calculer(P: Poses, v: number) {
  const r: Record<string, [Mat, number]> = {},
    k = v < 0 ? "06" : "04",
    t = Math.abs(v),
    I: Mat = [1, 0, 0, 1, 0, 0],
    Z = P.poses[k],
    g = P.sens;
  const C = entre(Z.corps, P.centre, t),
    D = entre(Z.dos, P.cou, t),
    rc = mul(C, inv(Z.corps)),
    rd = mul(D, inv(Z.dos)),
    u = born(t / 0.12),
    f = 1 - born((t - 0.35) / 0.5),
    s = t >= 1 ? 0 : f * f * (3 - 2 * f);
  for (const n of PIECES) r[n] = [I, 0];
  r["socle" + k] = [I, u];
  r["dos" + k] = [rd, u];
  r["corps" + k] = [rc, u];
  r.dos05 = [D, s];
  r.corps05 = [C, s];
  if (k === "06") {
    const [x, y, w, h] = P.parties.pied06,
      q = 1 - born((t - 0.1) / 0.9),
      px = g > 0 ? x : x + w;
    r.pied06 = [mul(rc, tour(g * q * 1.25, px, y + h * 0.3, -g * q * w * 0.35, q * 20, 1 - 0.35 * q)), born(t / 0.1)];
    r.coque06 = [mul(rc, [1, 0, 0, 1, g * 95 * (1 - t), 0]), born(t / 0.15)];
  }
  return r;
}

/** `modele` : sur la page d'un fauteuil, on ne montre que lui. Sans rien, on peut passer de l'un à l'autre. */
export default function FauteuilPositions({ modele }: { modele?: Nom }) {
  const [mod, setMod] = useState<Nom>(modele || "paris"),
    [val, setVal] = useState(0),
    [charge, setCharge] = useState(false);
  const scene = useRef<HTMLDivElement>(null),
    boite = useRef<HTMLDivElement>(null),
    v = useRef(0),
    cible = useRef<number | null>(null),
    sens = useRef(0),
    raf = useRef(0),
    modR = useRef(mod);
  const m = MOD[mod],
    P = POSES[mod],
    p = PRODUITS.find((x) => x.slug === m.slug)!,
    prix = vedette(p)?.prix ?? null;
  const peindre = useCallback(() => {
    const Q = POSES[modR.current],
      r = calculer(Q, v.current);
    scene.current?.querySelectorAll<HTMLElement>("[data-p]").forEach((e) => {
      const n = e.dataset.p!,
        [M, o] = r[n],
        [x, y] = Q.parties[n];
      e.style.opacity = String(o);
      e.style.transform = `matrix(${M.slice(0, 4)
        .map((z) => z.toFixed(5))
        .join()},${(M[0] * x + M[2] * y + M[4]).toFixed(2)},${(M[1] * x + M[3] * y + M[5]).toFixed(2)})`;
    });
    setVal(Math.round(v.current * 100) / 100);
  }, []);
  const lancer = useCallback(() => {
    if (raf.current) return;
    let a = performance.now(),
      vit = 0;
    const pas = (t: number) => {
      const dt = Math.min(0.05, (t - a) / 1000);
      a = t;
      const d = cible.current !== null ? Math.sign(cible.current - v.current) : sens.current;
      let but = d * 0.62;
      if (cible.current !== null) but *= born(Math.abs(cible.current - v.current) / 0.12 + 0.12);
      vit += (but - vit) * Math.min(1, dt * 9);
      let n = v.current + vit * dt;
      if (cible.current !== null && (Math.abs(cible.current - v.current) < 0.004 || (cible.current - v.current) * (cible.current - n) < 0)) {
        n = cible.current;
        cible.current = null;
        vit = 0;
      }
      if (Math.abs(n) > 1) {
        n = Math.sign(n);
        vit = 0;
        if (cible.current === null) sens.current = 0;
      }
      v.current = n;
      peindre();
      raf.current = cible.current !== null || sens.current || Math.abs(vit) > 0.01 ? requestAnimationFrame(pas) : 0;
    };
    raf.current = requestAnimationFrame(pas);
  }, [peindre]);
  useEffect(() => {
    modR.current = mod;
    peindre();
  }, [mod, charge, peindre]);
  useEffect(() => {
    const b = boite.current!;
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setCharge(true);
          o.disconnect();
        }
      },
      { rootMargin: "500px" },
    );
    o.observe(b);
    const z = new ResizeObserver(() => {
      const Q = POSES[modR.current],
        d = b.clientWidth < 620 ? (Q.sens > 0 ? 0.045 : -0.1) : 0,
        s = Math.max(b.clientWidth / Q.w / (1 - 2 * Math.abs(d)), b.clientHeight / Q.h);
      if (scene.current)
        scene.current.style.transform = `translate(${(b.clientWidth - Q.w * s) / 2 + d * Q.w * s}px,${(b.clientHeight - Q.h * s) * 0.7}px) scale(${s})`;
    });
    z.observe(b);
    const vu = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && v.current === 0 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          cible.current = 1;
          lancer();
          vu.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    vu.observe(b);
    return () => {
      o.disconnect();
      z.disconnect();
      vu.disconnect();
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [lancer]);
  const appui = useRef(0);
  const bas = (d: 1 | -1) => (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    appui.current = performance.now();
    cible.current = null;
    sens.current = d;
    lancer();
  };
  const haut = (d: 1 | -1) => () => {
    if (!appui.current) return;
    const court = performance.now() - appui.current < 260;
    appui.current = 0;
    sens.current = 0;
    if (court) {
      cible.current = d > 0 ? (v.current < -0.02 ? 0 : 1) : v.current > 0.02 ? 0 : -1;
      lancer();
    }
  };
  const touche = (d: 1 | -1) => (e: React.MouseEvent) => {
    if (e.detail === 0) {
      cible.current = d > 0 ? (v.current < -0.02 ? 0 : 1) : v.current > 0.02 ? 0 : -1;
      lancer();
    }
  };
  const dit =
    val > 0.6
      ? "L'assise monte et vous aide à vous lever."
      : val < -0.6
        ? "Les jambes en l'air, pour la sieste."
        : val < -0.05
          ? "Il s'allonge doucement."
          : val > 0.05
            ? "Il se lève doucement."
            : "Assis, pour lire ou discuter.";
  return (
    <section className="fau" id="fauteuil" aria-labelledby="fau-titre">
      <div className="fau-tete">
        <Titre id="fau-titre">Il vous aide à vous lever</Titre>
        {!modele && (
          <div className="puces" role="group" aria-label="Modèle">
            {(Object.keys(MOD) as Nom[]).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={mod === k}
                onClick={() => {
                  setMod(k);
                }}
              >
                {MOD[k].nom}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="fau-img" ref={boite} role="img" aria-label={`Fauteuil releveur ${m.nom} : ${dit}`}>
        <div className="fau-scene" ref={scene} style={{ width: P.w, height: P.h }} key={mod}>
          {charge && (
            <>
              <img src={`/photos/fauteuil-parties/${mod}-fond.webp`} alt="" width={P.w} height={P.h} />
              {PIECES.map((n) => (
                <img
                  key={n}
                  data-p={n}
                  src={`/photos/fauteuil-parties/${mod}-${n}.webp`}
                  alt=""
                  width={P.parties[n][2]}
                  height={P.parties[n][3]}
                  draggable={false}
                />
              ))}
            </>
          )}
        </div>
      </div>
      <div className="fau-txt">
        <div className="telec">
          <p>Gardez le doigt appuyé, il bouge comme en vrai.</p>
          <div>
            <button
              type="button"
              onPointerDown={bas(-1)}
              onPointerUp={haut(-1)}
              onPointerCancel={haut(-1)}
              onClick={touche(-1)}
              onContextMenu={(e) => e.preventDefault()}
            >
              <ArrowDown size={28} aria-hidden />
              Allonger
            </button>
            <button
              type="button"
              onPointerDown={bas(1)}
              onPointerUp={haut(1)}
              onPointerCancel={haut(1)}
              onClick={touche(1)}
              onContextMenu={(e) => e.preventDefault()}
            >
              <ArrowUp size={28} aria-hidden />
              Lever
            </button>
          </div>
          <div className="telec-j" aria-hidden="true">
            <i style={{ left: `${(val + 1) * 50}%` }}>
              <Armchair size={18} weight="fill" />
            </i>
          </div>
        </div>
        <p className="fau-d" aria-live="polite">
          {dit}
        </p>
        <p>
          {m.moteur}
          {!modele && (
            <>
              <br />
              {m.dim.replace(/ /g, "\u00a0").replace(/\u00a0×\u00a0/g, "\u00a0× ")}. Tissu anti-taches, beige ou gris.
            </>
          )}
        </p>
        {!modele && (
          <>
            <p className="fau-prix">
              <strong>{prix !== null ? <Prix n={prix} /> : sansPrix(p)}</strong> livré, installé et branché
            </p>
            <Link className="bouton" href={`/produit/${m.slug}`}>
              Voir le fauteuil {m.nom}
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
