"use client";
// « Quinze nuits pour l'essayer » : la chambre, la nuit. La lune grossit en quinze nuits, exactement la durée de l'essai, et sa lumière
// avance sur le lit. On fait glisser la lune (ou la rangée de lunes). Quinze images préparées : rien n'est calculé en 3D sur le téléphone.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { PRODUITS, euros, prixDepuis } from "@/data/catalogue";
import { glisseur, quandVu } from "@/lib/vu";

const D = process.env.NEXT_PUBLIC_DEMO === "1" ? "nuits/" : "/nuits/", N = 15, L = 600, H = 556, R = 45; // L × H : le ciel derrière la fenêtre
const nuit = (n: number) => String(n).padStart(2, "0");
/** L'angle de la lune, de presque nouvelle (nuit 1) à pleine (nuit 15). */
const angle = (t: number) => (2 * Math.PI * (1.15 + ((t - 1) * 13.6) / 14)) / 29.53;
const eclat = (t: number) => (1 - Math.cos(angle(t))) / 2;
const place = (t: number) => { const u = (t - 1) / 14; return [(0.775 - 0.513 * u) * L, (0.43 - 0.245 * Math.sin((u * Math.PI) / 2)) * H]; };
const DIT = (n: number) => n === 1 ? "On vient de l'installer chez vous. Dormez dessus." : n < 7 ? "Votre corps prend ses marques. C'est normal que ça change." : n < N ? "Vous commencez à savoir s'il vous va." : "Il vous va : vous le gardez. Sinon, on le reprend et on vous rembourse.";
const croissant = (n: number) => { const a = angle(n), rx = Math.abs(Math.cos(a)) * 9; return `M10 1A9 9 0 0 1 10 19A${rx.toFixed(2)} 9 0 0 ${a < Math.PI / 2 ? 0 : 1} 10 1Z`; };
// quelques étoiles, toujours les mêmes
const ETOILES = Array.from({ length: 54 }, (_, i) => { const a = Math.sin(i * 127.1 + 3) * 43758.5453, b = Math.sin(i * 311.7 + 7) * 24634.6345, c = Math.sin(i * 74.7) * 9631.42, f = (x: number) => x - Math.floor(x); return [f(a) * L, f(b) ** 1.25 * H * 0.53, 0.55 + f(c) * 1.15, 0.35 + f(c * 3) * 0.6]; });

export default function QuinzeNuits() {
  const p = PRODUITS.find((x) => x.essaiGratuit)!, prix = prixDepuis(p);
  const boite = useRef<HTMLElement>(null), scene = useRef<HTMLDivElement>(null), toile = useRef<HTMLCanvasElement>(null), rang = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(N), [charge, setCharge] = useState(false);
  const e = useRef({ t: N, but: N, raf: 0, av: 0, joue: 0, touche: false, ciel: null as HTMLImageElement | null, lune: null as ImageData | null, petit: null as HTMLCanvasElement | null, fait: -1 });

  const peindre = useCallback(() => {
    const s = e.current, t = s.t, i = Math.min(N, Math.floor(t + 1e-4)), f = t - i;
    scene.current?.querySelectorAll<HTMLElement>("picture").forEach((x, k) => { const m = k + 1; x.style.opacity = m === i ? "1" : m === i + 1 ? String(Math.max(0, f)) : "0"; x.style.visibility = m >= i - 1 && m <= i + 2 ? "visible" : "hidden"; });
    const c = toile.current?.getContext("2d"); if (!c || !s.ciel) return;
    const k = eclat(t), [x, y] = place(t); c.globalAlpha = 1; c.drawImage(s.ciel, 0, 0, L, H);
    for (const [a, b, r, o] of ETOILES) { if (Math.hypot(a - x, b - y) < R * 1.5) continue; c.globalAlpha = o * (1 - 0.72 * k); c.fillStyle = "#dfe9ff"; c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); }
    c.globalAlpha = 1; const g = c.createRadialGradient(x, y, R * 0.7, x, y, R * 4.4); g.addColorStop(0, `rgba(196,216,255,${(0.5 * k ** 0.8).toFixed(3)})`); g.addColorStop(0.3, `rgba(150,186,255,${(0.2 * k ** 0.8).toFixed(3)})`); g.addColorStop(1, "rgba(120,160,255,0)"); c.fillStyle = g; c.fillRect(0, 0, L, H);
    if (s.lune) { // la phase, éclairée comme une vraie boule
      const T = s.lune.width, a = angle(t), sx = Math.sin(a), sz = -Math.cos(a), out = c.createImageData(T, T), src = s.lune.data, d = out.data;
      for (let v = 0, q = 0; v < T; v++) { const Y = ((v + 0.5) / T) * 2 - 1; for (let u = 0; u < T; u++, q += 4) { const X = ((u + 0.5) / T) * 2 - 1, z = 1 - X * X - Y * Y; if (z <= 0) continue; const l = Math.min(1, Math.max(0, (X * sx + Math.sqrt(z) * sz + 0.02) * 2.6)) ** 0.75; d[q] = src[q]; d[q + 1] = src[q + 1]; d[q + 2] = src[q + 2]; d[q + 3] = src[q + 3] * (0.03 + 0.97 * l); } }
      s.petit!.getContext("2d")!.putImageData(out, 0, 0); c.drawImage(s.petit!, x - R, y - R, 2 * R, 2 * R);
    }
  }, []);
  // un seul mouvement à la fois ; il s'arrête dès que la lune est arrivée
  const bouger = useCallback(() => {
    const s = e.current; if (s.raf) return; s.av = performance.now();
    const pas = (h: number) => {
      const dt = Math.min(50, h - s.av); s.av = h;
      if (s.joue) { const u = Math.min(1, (h - s.joue) / 7200), v = u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2; s.t = s.but = 1 + 14 * v; if (u >= 1) s.joue = 0; }
      else { s.t += (s.but - s.t) * (1 - Math.exp(-dt / 95)); if (Math.abs(s.but - s.t) < 0.004) s.t = s.but; }
      peindre(); setN(Math.round(s.t)); s.raf = s.joue || s.t !== s.but ? requestAnimationFrame(pas) : 0;
    };
    s.raf = requestAnimationFrame(pas);
  }, [peindre]);
  const aller = useCallback((t: number) => { const s = e.current; s.joue = 0; s.but = Math.max(1, Math.min(N, t)); if (matchMedia("(prefers-reduced-motion: reduce)").matches) { s.t = s.but = Math.round(s.but); peindre(); setN(s.t); } else bouger(); }, [bouger, peindre]);

  useEffect(() => {
    const b = boite.current!, s = e.current, calme = matchMedia("(prefers-reduced-motion: reduce)").matches; let fini = false;
    // les images arrivent quand la section approche
    const o = new IntersectionObserver(([x]) => { if (!x.isIntersecting) return; o.disconnect(); if (!calme) { s.t = s.but = 1; setN(1); } setCharge(true);
      const im = (u: string) => { const i = new Image(); i.src = u; return i.decode().then(() => i); };
      Promise.all([im(D + "ciel.webp"), im(D + "lune.webp")]).then(([c, l]) => { if (fini) return; s.ciel = c; const p = document.createElement("canvas"); p.width = p.height = 110; const g = p.getContext("2d", { willReadFrequently: true })!; g.imageSmoothingQuality = "high"; g.drawImage(l, 0, 0, 110, 110); try { s.lune = g.getImageData(0, 0, 110, 110); s.petit = p; } catch { /* sans la phase */ } peindre(); }).catch(() => {}); }, { rootMargin: "700px" }); o.observe(b);
    // une seule fois, les quinze nuits passent toutes seules
    const v = quandVu(b, 0.6, () => { if (s.touche || calme) return; Promise.all([...b.querySelectorAll<HTMLImageElement>("picture img")].map((i) => i.decode().catch(() => {}))).then(() => { if (fini || s.touche) return; s.t = s.but = 1; window.setTimeout(() => { if (!fini && !s.touche) { s.joue = performance.now(); bouger(); } }, 500); }); });
    return () => { fini = true; o.disconnect(); v(); cancelAnimationFrame(s.raf); s.raf = 0; };
  }, [bouger, peindre]);
  useEffect(() => { peindre(); }, [charge, peindre]);

  // la lune suit le doigt
  const depart = useRef({ t: 1, l: 1 });
  const glisse = useMemo(() => glisseur(() => { e.current.touche = true; depart.current = { t: e.current.t, l: (toile.current!.getBoundingClientRect().width * 0.513) / 14 }; aller(e.current.t); }, (dx) => aller(depart.current.t - dx / depart.current.l), () => aller(Math.round(e.current.but))), [aller]);
  // la rangée de lunes
  const sur = (ev: React.PointerEvent) => { const r = rang.current!.getBoundingClientRect(); e.current.touche = true; aller(1 + Math.floor(((ev.clientX - r.left) / r.width) * N - 1e-6)); };
  const touches = (ev: React.KeyboardEvent) => { const k: Record<string, number> = { ArrowRight: n + 1, ArrowUp: n + 1, ArrowLeft: n - 1, ArrowDown: n - 1, Home: 1, End: N, PageUp: n + 5, PageDown: n - 5 }; if (ev.key in k) { ev.preventDefault(); e.current.touche = true; aller(k[ev.key]); } };

  return (
    <section className="pl nt" id="quinze-nuits" ref={boite} {...glisse}>
      <div className="nt-im" ref={scene} aria-hidden="true">
        <canvas ref={toile} width={L} height={H} />
        {Array.from({ length: N }, (_, i) => i + 1).map((k) => (
          <picture key={k} style={{ opacity: k === N ? 1 : 0, visibility: k === N ? "visible" : "hidden" }}>
            {(charge || k === N) && <><source media="(max-width: 760px)" srcSet={`${D}m-${nuit(k)}.webp`} width={960} height={1600} /><img src={`${D}o-${nuit(k)}.webp`} width={2100} height={1152} alt="" loading={k === N && !charge ? "lazy" : "eager"} decoding="async" draggable={false} /></>}
          </picture>))}
      </div>
      <div className="nt-t"><h2>Quinze nuits pour l'essayer</h2><p>Nos matelas premier prix s'essaient chez vous, dans votre chambre.</p></div>
      <div className="nt-b">
        <p className="nt-n" aria-hidden="true"><b>Nuit {n}</b><span>{DIT(n)}</span></p>
        <div className="nt-l" ref={rang} role="slider" tabIndex={0} aria-label="Les quinze nuits d'essai" aria-valuemin={1} aria-valuemax={N} aria-valuenow={n} aria-valuetext={`Nuit ${n}. ${DIT(n)}`} onKeyDown={touches}
          onPointerDown={(ev) => { ev.currentTarget.setPointerCapture(ev.pointerId); sur(ev); }} onPointerMove={(ev) => { if (ev.currentTarget.hasPointerCapture(ev.pointerId)) sur(ev); }}>
          {Array.from({ length: N }, (_, i) => <svg key={i} viewBox="0 0 20 20" className={i + 1 === n ? "la" : i < n ? "av" : undefined} aria-hidden="true"><circle cx="10" cy="10" r="9" /><path d={croissant(i + 1)} /></svg>)}
        </div>
        <Link className="bouton nt-v" href={`/produit/${p.slug}`}>Voir le matelas{prix !== null && <span>dès {euros(prix)}</span>}</Link>
      </div>
    </section>
  );
}
