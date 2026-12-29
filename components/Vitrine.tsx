"use client";
// Le haut de l'accueil : un article à la fois, sur sa couleur, devant son mot géant, posé sur la vague du logo.
// On passe au suivant en glissant avec le doigt ou la souris, avec les flèches, ou en touchant une petite image. La vague avance avec le doigt.
// À l'arrivée, un doigt montre le geste (deux fois au plus, et plus jamais dès qu'on a touché).
// La page continue de défiler normalement : seul le geste de côté est pris.
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CaretLeft, CaretRight, HandSwipeLeft } from "@phosphor-icons/react/dist/ssr";
import { euros, sansPrix, STOCK } from "@/data/catalogue";
import Francais from "./Francais";
import { EN_VITRINE, imagesDe, type Article } from "@/data/vitrine";
import { trouver } from "@/lib/boutique";
import { fr } from "@/lib/typo";
import { MER } from "@/lib/vague";
import { BoutonAchat, useOffre } from "./Achat";

const N = EN_VITRINE.length;
const tour = (n: number) => ((n % N) + N) % N;
/** la place d'un article par rapport au milieu, en prenant le chemin le plus court */
const ecart = (i: number, p: number) => {
  const d = (((i - p) % N) + N) % N;
  return d > N / 2 ? d - N : d;
};
const borne = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const doux = (x: number) => x * x * (3 - 2 * x);

/** l'image d'un article quand il est à `d` places du milieu. Unités : centièmes de la largeur de la scène. */
const styleArticle = (d: number): React.CSSProperties => {
  const a = Math.abs(d),
    vu = a < 1;
  return {
    transform: `translate3d(calc(var(--u) * ${(d * 104).toFixed(3)}), 0, 0) scale(${(1 - 0.1 * Math.min(a, 1)).toFixed(4)})`,
    opacity: vu ? 1 : 0,
    visibility: vu ? "visible" : "hidden",
  };
};
const styleMot = (d: number): React.CSSProperties => {
  const o = doux(borne(1 - Math.abs(d) * 1.9));
  return { transform: `translate3d(calc(var(--u) * ${(d * 34).toFixed(3)}), 0, 0)`, opacity: +o.toFixed(3), visibility: o ? "visible" : "hidden" };
};

/** quelqu'un a déjà glissé : on ne remontre plus le geste, même en revenant sur l'accueil */
let compris = false;

export default function Vitrine() {
  const [actif, setActif] = useState(0);
  const [vu, setVu] = useState(false);
  const boite = useRef<HTMLElement>(null),
    vague = useRef<SVGSVGElement>(null),
    doigt = useRef<HTMLElement>(null);
  const arts = useRef<(HTMLElement | null)[]>([]),
    mots = useRef<(HTMLElement | null)[]>([]),
    fonds = useRef<(HTMLElement | null)[]>([]);
  // tout ce qui bouge à chaque image reste hors de React
  const m = useRef({ pos: 0, cible: 0, vit: 0, raf: 0, demo: 0, saut: null as null | { de: number; vers: number; sens: number }, actif: 0 });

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
    const { pos } = m.current;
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
      if (el) Object.assign(el.style, styleArticle(k));
      if (mo) Object.assign(mo.style, styleMot(k));
      // la couleur d'arrivée se pose sur celle de départ
      if (fo) {
        const o = borne(1 - a);
        fo.style.visibility = o ? "visible" : "hidden";
        fo.style.opacity = k > 0 ? doux(o).toFixed(3) : "1";
        fo.style.zIndex = k > 0 ? "2" : "1";
      }
    }
    // une vague par article : elle avance en même temps que lui
    if (vague.current) vague.current.style.transform = `translate3d(${(-(((pos % 1) + 1) % 1) * 25).toFixed(3)}%, 0, 0)`;
    if (pres !== m.current.actif) {
      m.current.actif = pres;
      setActif(pres);
    }
  }, [d]);

  const animer = useCallback(() => {
    const e = m.current;
    if (e.raf) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      e.vit = 0;
      e.pos = e.cible = e.saut ? e.saut.vers : tour(e.cible);
      e.saut = null;
      placer();
      return;
    }
    let t0 = 0;
    const pas = (t: number) => {
      const dt = t0 ? Math.min((t - t0) / 1000, 0.032) : 0.016;
      t0 = t;
      e.vit += (120 * (e.cible - e.pos) - 21 * e.vit) * dt;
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
  }, [placer]);

  /** le client a compris le geste : le doigt et le mot « Glissez » s'en vont */
  const compte = useCallback(() => {
    const e = m.current;
    if (e.demo) cancelAnimationFrame(e.demo);
    e.demo = 0;
    compris = true;
    setVu(true);
    if (doigt.current) doigt.current.style.opacity = "0";
  }, []);

  const pas = (sens: number) => {
    compte();
    const e = m.current;
    if (e.saut) return;
    e.cible = Math.round(e.cible) + sens;
    animer();
  };
  const montrer = (i: number) => {
    compte();
    const e = m.current;
    if (e.saut) return;
    const k = ecart(i, Math.round(e.cible));
    if (!k) return;
    if (Math.abs(k) === 1) e.cible = Math.round(e.cible) + k;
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
    placer();
    let id = -1,
      x0 = 0,
      y0 = 0,
      p0 = 0,
      pris = false,
      bouge = false,
      xs: [number, number][] = [];
    const course = () => scene.clientWidth * 0.86;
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
        compte();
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
      // un cinquième de l'écran, ou un petit coup rapide, suffit pour passer au suivant
      const depart = Math.round(p0),
        tire = e.pos - p0,
        elan = tire + vite * 0.32;
      e.vit = borne(vite, -5, 5);
      e.cible = elan * tire > 0 && Math.abs(elan) >= 0.2 ? depart + Math.sign(tire) : depart;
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
      clearTimeout(t);
      if (e.raf) cancelAnimationFrame(e.raf);
      e.raf = 0;
      scene.removeEventListener("pointerdown", bas);
      scene.removeEventListener("pointermove", suit);
      scene.removeEventListener("pointerup", lache);
      scene.removeEventListener("pointercancel", lache);
      scene.removeEventListener("click", clic, true);
    };
  }, [placer, animer, compte]);

  // la démonstration : un doigt tire l'article sur le côté, on aperçoit le suivant, et tout revient à sa place
  useEffect(() => {
    if (compris) setVu(true);
    if (compris || !matchMedia("(pointer: coarse)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const e = m.current,
      b = boite.current!,
      scene = b.querySelector<HTMLElement>(".vi-scene")!;
    let fini = false,
      reste = 2,
      t: ReturnType<typeof setTimeout>;
    const jouer = () => {
      if (fini || compris || !reste) return;
      const r = b.getBoundingClientRect();
      // seulement si le haut de la page est à l'écran et que rien ne bouge
      if (document.hidden || r.top < -90 || e.raf || document.querySelector("dialog[open]")) {
        t = setTimeout(jouer, 1200);
        return;
      }
      reste--;
      let t0 = 0;
      const base = Math.round(e.pos),
        large = scene.clientWidth;
      const image = (x: number) => {
        if (fini || compris) return;
        t0 ||= x;
        const s = (x - t0) / 1000;
        // il se pose (0,3 s), il tire (0,75 s), il tient, il lâche, tout revient
        const tire = doux(borne((s - 0.38) / 0.78)) - doux(borne((s - 1.42) / 0.7));
        e.pos = base + 0.3 * tire;
        placer();
        if (doigt.current) {
          const o = borne(s / 0.26) * borne((1.62 - s) / 0.24),
            p = doux(borne((s - 0.16) / 0.2)) - doux(borne((s - 1.34) / 0.2));
          doigt.current.style.opacity = o.toFixed(3);
          doigt.current.style.transform = `translate3d(${(-0.3 * 0.86 * large * doux(borne((s - 0.38) / 0.78))).toFixed(1)}px, 0, 0) scale(${(1.14 - 0.14 * p).toFixed(3)})`;
        }
        if (s < 2.2) e.demo = requestAnimationFrame(image);
        else {
          e.demo = 0;
          e.pos = e.cible = tour(base);
          placer();
          t = setTimeout(jouer, 3600);
        }
      };
      e.demo = requestAnimationFrame(image);
    };
    // on attend que l'article suivant soit là
    const suivant = arts.current[1]?.querySelector("img");
    t = setTimeout(() => {
      if (suivant) suivant.loading = "eager";
      const pret = suivant?.decode?.() ?? Promise.resolve();
      pret.catch(() => {}).then(() => (t = setTimeout(jouer, 500)));
    }, 900);
    return () => {
      fini = true;
      clearTimeout(t);
      if (e.demo) cancelAnimationFrame(e.demo);
      e.demo = 0;
    };
  }, [placer]);

  return (
    <section
      ref={boite}
      className={`vi ${EN_VITRINE[actif].monde}${vu ? " compris" : ""}`}
      aria-roledescription="carrousel"
      aria-label="Tout ce qu'on vend"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") pas(1);
        else if (e.key === "ArrowLeft") pas(-1);
      }}
    >
      <div className="vi-fonds" aria-hidden="true">
        {EN_VITRINE.map((a, i) => (
          <i key={a.slug} ref={(x) => void (fonds.current[i] = x)} className={a.monde} style={{ visibility: i ? "hidden" : "visible" }} />
        ))}
      </div>
      <i className="vi-lumiere" aria-hidden="true" />
      <div className="vi-titre">
        {/* le slogan de William (27/12/2026) en gros ; le titre pour Google juste en dessous */}
        <p>{fr("Le plaisir de bien dormir, au\u00a0meilleur\u00a0prix.")}</p>
        <h1>{fr("Literie à Nantes : matelas et sommiers livrés et installés gratuitement chez vous")}</h1>
      </div>
      <div className="vi-scene">
        <div className="vi-mots" aria-hidden="true">
          {EN_VITRINE.map((a, i) => (
            <span key={a.slug} ref={(x) => void (mots.current[i] = x)} className={a.monde + (a.debout ? " debout" : "")} style={styleMot(ecart(i, 0))}>
              {a.mot}
            </span>
          ))}
        </div>
        {EN_VITRINE.map((a, i) => (
          <div
            key={a.slug}
            ref={(x) => void (arts.current[i] = x)}
            className={"vi-article" + (a.debout ? " debout" : "") + ` vi-${a.img}`}
            style={styleArticle(ecart(i, 0))}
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
                srcSet={imagesDe(a)}
                sizes={`(max-width: 899px) ${a.debout ? 72 : 100}vw, ${a.debout ? 44 : 66}vw`}
                alt=""
                width={a.l}
                height={a.h}
                draggable={false}
                decoding={i ? "async" : "sync"}
                loading={i ? "lazy" : "eager"}
                fetchPriority={i ? "auto" : "high"}
              />
            </Link>
          </div>
        ))}
        <i className="vi-doigt" ref={doigt} aria-hidden="true">
          <HandSwipeLeft size={34} />
        </i>
      </div>
      <div className="vi-bas">
        <svg className="vi-vague" ref={vague} viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="v-or" d={MER.or} />
          <path className="v-filet" d={MER.filet} />
          <path className="v-corps" d={MER.corps} />
        </svg>
        <button type="button" className="vi-cote" onClick={() => pas(-1)} aria-label="Article précédent">
          <CaretLeft size={24} aria-hidden />
        </button>
        <button type="button" className="vi-cote apres" onClick={() => pas(1)} aria-label={vu ? "Article suivant" : "Glissez ou touchez : article suivant"}>
          <span aria-hidden="true">Glissez</span>
          <CaretRight size={24} aria-hidden />
        </button>
        <div className="vi-infos" aria-live="polite">
          {EN_VITRINE.map((a, i) => (
            <Info key={a.slug} a={a} actif={i === actif} />
          ))}
        </div>
        <div className="vi-nav" role="group" aria-label="Choisir un article">
          <button type="button" className="vi-fleche" onClick={() => pas(-1)} aria-label="Article précédent">
            <CaretLeft size={22} aria-hidden />
          </button>
          {EN_VITRINE.map((a, i) => (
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
      {p.francais && <Francais />}
      <div className="vi-achat">
        <p className="vi-prix">
          {o.pour && <small>{o.pour}</small>}
          {o.montre?.prix != null ? (
            <strong>
              {o.varie && <span>dès </span>}
              {euros(o.montre.prix)} <span>TTC</span>
            </strong>
          ) : (
            <strong className="sans-prix">{sansPrix(p)}</strong>
          )}
          {o.montre?.exemple && <small>prix d'exemple</small>}
        </p>
        <BoutonAchat p={p} o={o} />
      </div>
      {p.stock && <p className="stock">{STOCK}</p>}
    </div>
  );
}
