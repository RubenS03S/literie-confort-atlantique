"use client";
// Le haut de l'accueil : un article à la fois, sur sa couleur, devant son mot géant.
// On passe au suivant en glissant avec le doigt ou la souris, avec les flèches, ou en touchant une petite image.
// La page continue de défiler normalement : seul le geste de côté est pris. Rien ne bouge tout seul.
// `voisins` : on voit aussi l'article d'avant et celui d'après, de chaque côté.
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";
import { euros } from "@/data/catalogue";
import { ARTICLES, type Article } from "@/data/vitrine";
import { trouver } from "@/lib/boutique";
import { fr } from "@/lib/typo";
import { BoutonAchat, useOffre } from "./Achat";

const N = ARTICLES.length;
const tour = (n: number) => ((n % N) + N) % N;
/** la place d'un article par rapport au milieu, en prenant le chemin le plus court */
const ecart = (i: number, p: number) => {
  const d = (((i - p) % N) + N) % N;
  return d > N / 2 ? d - N : d;
};
const borne = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const doux = (x: number) => x * x * (3 - 2 * x);

/** trois tailles de chaque image : petite, moyenne (dossier g/, pour les téléphones récents), grande */
const tailles = (a: Article) =>
  [`/vitrine/m/${a.img}.webp ${a.debout ? 700 : 900}w`, a.l > 1350 && `/vitrine/g/${a.img}.webp ${a.debout ? 960 : 1300}w`, `/vitrine/${a.img}.webp ${a.l}w`]
    .filter(Boolean)
    .join(", ");

type Place = { x: number; y: number; e: number; o: number };
/** où se trouve un article quand il est à `d` places du milieu. Unités : centièmes de la largeur de la scène. */
function place(d: number, voisins: boolean, large: boolean): Place {
  const a = Math.abs(d),
    s = Math.sign(d);
  if (!voisins) return { x: d * 104, y: 0, e: 1 - 0.1 * Math.min(a, 1), o: a < 1 ? 1 : 0 };
  const X = large ? [0, 37, 61, 80] : [0, 52, 96, 130],
    E = large ? [1, 0.62, 0.44, 0.3] : [1, 0.62, 0.42, 0.3],
    O = large ? [1, 1, 1, 0] : [1, 1, 0, 0],
    k = Math.min(Math.floor(a), 2),
    t = Math.min(a - k, 1),
    m = (L: number[]) => L[k] + (L[k + 1] - L[k]) * t;
  return { x: s * m(X), y: -5.5 * Math.min(a, 2), e: m(E), o: m(O) };
}
const styleArticle = (d: number, voisins: boolean, large: boolean): React.CSSProperties => {
  const p = place(d, voisins, large);
  return {
    transform: `translate3d(calc(var(--u) * ${p.x.toFixed(3)}), calc(var(--u) * ${p.y.toFixed(3)}), 0) scale(${p.e.toFixed(4)})`,
    opacity: +p.o.toFixed(3),
    visibility: p.o < 0.004 ? "hidden" : "visible",
    zIndex: 20 - Math.round(Math.abs(d) * 4),
  };
};
const styleMot = (d: number): React.CSSProperties => {
  const o = doux(borne(1 - Math.abs(d) * 1.9));
  return { transform: `translate3d(calc(var(--u) * ${(d * 34).toFixed(3)}), 0, 0)`, opacity: +o.toFixed(3), visibility: o ? "visible" : "hidden" };
};

export default function Vitrine({ voisins = false }: { voisins?: boolean }) {
  const [actif, setActif] = useState(0);
  const boite = useRef<HTMLElement>(null);
  const arts = useRef<(HTMLElement | null)[]>([]),
    mots = useRef<(HTMLElement | null)[]>([]),
    fonds = useRef<(HTMLElement | null)[]>([]);
  // tout ce qui bouge à chaque image reste hors de React
  const m = useRef({ pos: 0, cible: 0, vit: 0, raf: 0, large: false, saut: null as null | { de: number; vers: number; sens: number }, actif: 0 });

  /** la place de l'article i. Pendant un saut (petite image touchée), seuls deux articles bougent. */
  const d = useCallback((i: number, pos: number) => {
    const s = m.current.saut;
    if (!s) return ecart(i, pos);
    const t = (pos - s.de) / s.sens; // 0 au départ, 1 à l'arrivée
    if (i === tour(s.de)) return -t * s.sens;
    if (i === s.vers) return (1 - t) * s.sens;
    return 9;
  }, []);

  const placer = useCallback(() => {
    const { pos, large } = m.current;
    let pres = 0,
      min = 99;
    for (let i = 0; i < N; i++) {
      const k = d(i, pos),
        a = Math.abs(k);
      if (a < min) {
        min = a;
        pres = i;
      }
      const el = arts.current[i],
        mo = mots.current[i],
        fo = fonds.current[i];
      if (el) Object.assign(el.style, styleArticle(k, voisins, large), { zIndex: String(20 - Math.round(a * 4)) });
      if (mo) Object.assign(mo.style, styleMot(k));
      // la couleur d'arrivée se pose sur celle de départ
      if (fo) {
        const o = borne(1 - a);
        fo.style.visibility = o ? "visible" : "hidden";
        fo.style.opacity = k > 0 ? doux(o).toFixed(3) : "1";
        fo.style.zIndex = k > 0 ? "2" : "1";
      }
    }
    if (pres !== m.current.actif) {
      m.current.actif = pres;
      setActif(pres);
    }
  }, [d, voisins]);

  const animer = useCallback(() => {
    const e = m.current;
    if (e.raf) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      e.pos = e.cible;
      e.vit = 0;
      placer();
      return;
    }
    let t0 = 0;
    const pas = (t: number) => {
      const dt = t0 ? Math.min((t - t0) / 1000, 0.032) : 0.016;
      t0 = t;
      const k = voisins ? 95 : 120;
      e.vit += (k * (e.cible - e.pos) - 2 * Math.sqrt(k) * 0.96 * e.vit) * dt;
      e.pos += e.vit * dt;
      if (Math.abs(e.cible - e.pos) < 0.0006 && Math.abs(e.vit) < 0.008) {
        e.raf = 0;
        e.vit = 0;
        e.pos = e.cible = e.saut ? e.saut.vers : tour(e.cible);
        e.saut = null;
        placer();
        return;
      }
      placer();
      e.raf = requestAnimationFrame(pas);
    };
    e.raf = requestAnimationFrame(pas);
  }, [placer, voisins]);

  const pas = (sens: number) => {
    const e = m.current;
    if (e.saut) return;
    e.cible = Math.round(e.cible) + sens;
    animer();
  };
  const montrer = (i: number) => {
    const e = m.current;
    if (e.saut) return;
    const k = ecart(i, Math.round(e.cible));
    if (!k) return;
    if (voisins || Math.abs(k) === 1) e.cible = Math.round(e.cible) + k;
    else {
      // un article plus loin : il arrive directement, sans faire passer tous les autres
      if (e.raf) cancelAnimationFrame(e.raf);
      e.raf = 0;
      e.vit = 0;
      e.pos = Math.round(e.cible);
      e.saut = { de: e.pos, vers: i, sens: Math.sign(k) };
      e.cible = e.pos + Math.sign(k);
    }
    animer();
  };

  // le geste : on suit le doigt, puis on finit sur l'article le plus proche
  useEffect(() => {
    const b = boite.current!,
      scene = b.querySelector<HTMLElement>(".vi-scene")!,
      e = m.current;
    const mesurer = () => {
      e.large = matchMedia("(min-width: 900px)").matches;
      placer();
    };
    mesurer();
    const ro = new ResizeObserver(mesurer);
    ro.observe(b);
    let id = -1,
      x0 = 0,
      y0 = 0,
      p0 = 0,
      pris = false,
      bouge = false,
      xs: [number, number][] = [];
    const course = () => scene.clientWidth * (voisins ? (e.large ? 0.34 : 0.52) : 0.86);
    const bas = (v: PointerEvent) => {
      if (v.button || e.saut || (v.target as Element).closest("button")) return;
      id = v.pointerId;
      x0 = v.clientX;
      y0 = v.clientY;
      p0 = e.pos;
      pris = bouge = false;
      xs = [[v.timeStamp, v.clientX]];
    };
    const suit = (v: PointerEvent) => {
      if (v.pointerId !== id) return;
      const dx = v.clientX - x0;
      if (!pris) {
        if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(v.clientY - y0)) return;
        pris = bouge = true;
        x0 = v.clientX;
        p0 = e.pos;
        if (e.raf) cancelAnimationFrame(e.raf);
        e.raf = 0;
        e.vit = 0;
        scene.setPointerCapture(id);
        b.classList.add("tire");
        return;
      }
      xs.push([v.timeStamp, v.clientX]);
      if (xs.length > 6) xs.shift();
      e.pos = p0 - (v.clientX - x0) / course();
      placer();
    };
    const lache = (v: PointerEvent) => {
      if (v.pointerId !== id) return;
      id = -1;
      if (!pris) return;
      b.classList.remove("tire");
      pris = false;
      const [t1, a] = xs[0],
        vite = v.timeStamp - t1 > 4 && v.timeStamp - xs[xs.length - 1][0] < 90 ? -(v.clientX - a) / course() / ((v.timeStamp - t1) / 1000) : 0;
      // un cinquième de l'écran, ou un petit coup rapide, suffit pour passer au suivant ; un très long glissement s'arrête sur l'article qui est sous le doigt
      const depart = Math.round(p0),
        tire = e.pos - p0,
        elan = tire + vite * 0.32;
      let c = Math.abs(tire) >= 1 ? Math.round(e.pos) : elan * tire > 0 && Math.abs(elan) >= 0.2 ? depart + Math.sign(tire) : depart;
      if (!voisins) c = borne(c, depart - 1, depart + 1);
      e.vit = borne(vite, -5, 5);
      e.cible = c;
      animer();
    };
    // un glissement n'ouvre pas la page du produit
    const clic = (v: MouseEvent) => {
      if (!bouge) return;
      v.preventDefault();
      v.stopPropagation();
      bouge = false;
    };
    scene.addEventListener("pointerdown", bas);
    scene.addEventListener("pointermove", suit);
    scene.addEventListener("pointerup", lache);
    scene.addEventListener("pointercancel", lache);
    scene.addEventListener("click", clic, true);
    // les autres images se chargent quand la page est prête, avant qu'on fasse glisser
    const t = setTimeout(() => b.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((x) => (x.loading = "eager")), 900);
    return () => {
      ro.disconnect();
      clearTimeout(t);
      if (e.raf) cancelAnimationFrame(e.raf);
      e.raf = 0;
      scene.removeEventListener("pointerdown", bas);
      scene.removeEventListener("pointermove", suit);
      scene.removeEventListener("pointerup", lache);
      scene.removeEventListener("pointercancel", lache);
      scene.removeEventListener("click", clic, true);
    };
  }, [placer, animer, voisins]);

  return (
    <section
      ref={boite}
      className={`vi ${ARTICLES[actif].monde}${voisins ? " vi-voisins" : ""}`}
      aria-roledescription="carrousel"
      aria-label="Tout ce qu'on vend"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") pas(1);
        else if (e.key === "ArrowLeft") pas(-1);
      }}
    >
      <div className="vi-fonds" aria-hidden="true">
        {ARTICLES.map((a, i) => (
          <i key={a.slug} ref={(x) => void (fonds.current[i] = x)} className={a.monde} style={{ visibility: i ? "hidden" : "visible" }} />
        ))}
      </div>
      <i className="vi-lumiere" aria-hidden="true" />
      <h1 className="vi-titre">{fr("Literie à Nantes : matelas et sommiers livrés et installés chez vous")}</h1>
      <div className="vi-scene" data-photo>
        <div className="vi-mots" aria-hidden="true">
          {ARTICLES.map((a, i) => (
            <span key={a.slug} ref={(x) => void (mots.current[i] = x)} className={a.monde + (a.debout ? " debout" : "")} style={styleMot(ecart(i, 0))}>
              {a.mot}
            </span>
          ))}
        </div>
        {ARTICLES.map((a, i) => (
          <div
            key={a.slug}
            ref={(x) => void (arts.current[i] = x)}
            className={"vi-article" + (a.debout ? " debout" : "") + ` vi-${a.img}`}
            style={styleArticle(ecart(i, 0), voisins, false)}
          >
            <Link
              href={`/produit/${a.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              draggable={false}
              onClick={(e) => {
                if (i !== actif) {
                  e.preventDefault();
                  montrer(i);
                }
              }}
            >
              <img
                src={`/vitrine/${a.img}.webp`}
                srcSet={tailles(a)}
                sizes={`(max-width: 899px) ${(a.debout ? 72 : 100) * (voisins ? 0.76 : 1)}vw, ${a.debout ? 44 : 66}vw`}
                alt=""
                width={a.l}
                height={a.h}
                draggable={false}
                decoding={i ? "async" : "sync"}
                loading={i && !(voisins && (i === 1 || i === N - 1)) ? "lazy" : "eager"}
                fetchPriority={i ? "auto" : "high"}
              />
            </Link>
          </div>
        ))}
      </div>
      <div className="vi-bas">
        <div className="vi-infos" aria-live="polite">
          {ARTICLES.map((a, i) => (
            <Info key={a.slug} a={a} actif={i === actif} />
          ))}
        </div>
        <div className="vi-nav" role="group" aria-label="Choisir un article">
          <button type="button" className="vi-fleche" onClick={() => pas(-1)} aria-label="Article précédent">
            <CaretLeft size={22} aria-hidden />
          </button>
          {ARTICLES.map((a, i) => (
            <button key={a.slug} type="button" className="vi-petite" aria-current={i === actif} aria-label={a.nom} onClick={() => montrer(i)}>
              <img src={`/vitrine/p/${a.img}.webp`} alt="" width={120} height={90} />
            </button>
          ))}
          <button type="button" className="vi-fleche" onClick={() => pas(1)} aria-label="Article suivant">
            <CaretRight size={22} aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}

function Info({ a, actif }: { a: Article; actif: boolean }) {
  const p = trouver(a.slug)!;
  const o = useOffre(p);
  return (
    <div className={`vi-info ${a.monde}${actif ? " actif" : ""}`}>
      <h2>
        <Link href={o.adresse}>{a.nom}</Link>
      </h2>
      <p className="vi-dit">{fr(a.dit)}</p>
      <div className="vi-achat">
        <p className="vi-prix">
          {o.montre?.prix != null ? (
            <strong>
              {o.varie && <span>dès </span>}
              {euros(o.montre.prix)}
            </strong>
          ) : (
            <strong className="sans-prix">Prix sur demande</strong>
          )}
          {o.montre?.exemple && <small>prix d'exemple</small>}
        </p>
        <BoutonAchat p={p} o={o} />
      </div>
    </div>
  );
}
