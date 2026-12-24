"use client";
// Quelle couette ? On règle la température de la chambre, et la couette gonfle ou s'allège sur le lit.
// Repères courants pour une couette synthétique (grammages des guides d'achat). ⚠️ À caler sur les couettes que William vend vraiment.
import { type CSSProperties, useEffect, useRef, useState } from "react";

const D = process.env.NEXT_PUBLIC_DEMO === "1" ? "couette/" : "/couette/", MIN = 14, MAX = 24;
const C = [
  { des: 21, n: "Légère", g: 200, d: "Pour l'été, ou une chambre bien chauffée." },
  { des: 18, n: "Tempérée", g: 300, d: "Celle qui va presque toute l'année." },
  { des: 16, n: "Chaude", g: 400, d: "Pour l'hiver, dans une chambre fraîche." },
  { des: 0, n: "Très chaude", g: 500, d: "Pour une chambre froide et les frileux." },
];
export default function QuelleCouette() {
  const [t, setT] = useState(18), [vu, setVu] = useState(false), boite = useRef<HTMLDivElement>(null);
  const k = C.findIndex((x) => t >= x.des), c = C[k];
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVu(true); o.disconnect(); } }, { rootMargin: "400px" }); o.observe(boite.current!); return () => o.disconnect(); }, []);
  return (
    <section className="pl le qc" id="quelle-couette">
      {/* de la plus légère à la plus chaude, empilées : la plus haute visible cache les autres, l'image ne pâlit jamais entre deux */}
      <div className="le-i qc-i" ref={boite}>
        {C.map((x, i) => (i === 1 || vu) && <img key={x.n} src={`${D}${i}.webp`} srcSet={`${D}m/${i}.webp 900w, ${D}${i}.webp 1250w`} sizes="(max-width: 860px) 100vw, 58vw" width={1250} height={1000} style={{ opacity: i <= k ? 1 : 0 }} alt={i === k ? `Une couette ${x.n.toLowerCase()} sur un lit de 160` : ""} loading="lazy" draggable={false} />)}
      </div>
      <div className="le-t qc-t">
        <h2>Quelle couette choisir ?</h2>
        <label className="qc-r" style={{ "--p": (t - MIN) / (MAX - MIN) } as CSSProperties}>
          <span>La nuit, dans votre chambre, il fait :</span>
          <span className="qc-g"><input type="range" min={MIN} max={MAX} step={1} value={t} onChange={(e) => setT(+e.target.value)} aria-valuetext={`${t} degrés, couette ${c.n.toLowerCase()}`} /><output aria-hidden="true">{t}°</output></span>
        </label>
        <p className="qc-n" aria-live="polite"><strong>{c.n}</strong> <span>{c.g} g/m²</span></p>
        <p className="qc-d">{c.d}</p>
        <p className="qc-s">Repère pour une couette synthétique. En duvet, il faut moins de grammes.</p>
        <div className="le-p"><strong>Prix sur demande</strong><a className="bouton bouton-or" href="#rappel" data-sujet={`couette ${c.n.toLowerCase()}, ${c.g} g/m²`}>Être rappelé</a></div>
      </div>
    </section>
  );
}
