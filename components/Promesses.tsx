"use client";
// Les quatre grosses promesses, le long de la vague du logo : le camion arrive, le lit se monte, l'ancien matelas s'en va, le neuf se déballe.
// Chaque objet joue sa scène une seule fois, quand il arrive à l'écran. Sans JavaScript, tout est simplement en place.
import { useEffect, useRef } from "react";
import { PROMESSES, type Promesse } from "@/data/promesses";
import { fr } from "@/lib/typo";
import { RUBANS } from "@/lib/vague";

export default function Promesses() {
  const boite = useRef<HTMLElement>(null);

  useEffect(() => {
    const b = boite.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || b.getBoundingClientRect().top < innerHeight * 0.6) return;
    const L = [...b.querySelectorAll("li")];
    let t: ReturnType<typeof setTimeout>;
    b.classList.add("pret");
    const io = new IntersectionObserver(
      (v) =>
        v.forEach((x) => {
          if (!x.isIntersecting) return;
          const i = L.indexOf(x.target as HTMLLIElement);
          // on ne laisse jamais un trou au-dessus : tout ce qui précède est joué aussi
          L.slice(0, i + 1).forEach((l) => l.classList.add("vu"));
          b.dataset.vu = String(Math.max(i + 1, +(b.dataset.vu || 0)));
          io.unobserve(x.target);
          // tout est joué : on enlève la mise en scène, elle ne recommence pas si on tourne le téléphone
          if (i === L.length - 1) t = setTimeout(() => b.classList.remove("pret"), 3600);
        }),
      { rootMargin: "0px 0px -16% 0px", threshold: 0.35 },
    );
    L.forEach((l) => io.observe(l));
    // les images sont prêtes avant d'entrer en scène : rien à décoder pendant que le ruban avance
    const avance = new IntersectionObserver(
      (v) => {
        if (!v.some((x) => x.isIntersecting)) return;
        avance.disconnect();
        b.querySelectorAll("img").forEach((m) => m.decode().catch(() => {}));
      },
      { rootMargin: "0px 0px 90% 0px" },
    );
    avance.observe(b);
    return () => {
      avance.disconnect();
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  return (
    <section ref={boite} className="prom" aria-labelledby="promesses">
      <Ruban sorte="tel" dessin="0 0 100 236" />
      <div className="prom-in">
        <h2 id="promesses">Tout est compris</h2>
        <Ruban sorte="ordi" dessin="0 0 100 32" />
        <ul>
          {PROMESSES.map((p) => (
            <li key={p.cle} className={`prom-${p.cle}`}>
              <Objet p={p} />
              <div className="prom-txt">
                <h3>
                  {p.fort ? (
                    <>
                      <b>{fr(p.fort)}</b> {fr(p.titre.slice(p.fort.length + 1))}
                    </>
                  ) : (
                    fr(p.titre)
                  )}
                </h3>
                <p>{fr(p.texte)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** un cache glisse et découvre le ruban, qui reste immobile : le téléphone n'a rien à redessiner, ça ne saccade pas */
function Ruban({ sorte, dessin }: { sorte: "tel" | "ordi"; dessin: string }) {
  return (
    <div className={`prom-ruban ${sorte}`} aria-hidden="true">
      <div className="prom-cache">
        <svg viewBox={dessin} preserveAspectRatio="none" focusable="false">
          <path className="v-bleu" d={RUBANS[sorte].bleu} />
          <path className="v-or" d={RUBANS[sorte].or} />
        </svg>
      </div>
    </div>
  );
}

/** le lit est en trois couches (sommier, matelas, couette) pour pouvoir se monter */
function Objet({ p }: { p: Promesse }) {
  const couches = p.cle === "installe" ? ["lit-1", "lit-2", "lit-3"] : [p.img];
  return (
    <div className="prom-objet" style={{ aspectRatio: `${p.l} / ${p.h}` }}>
      {couches.map((c) => (
        <img
          key={c}
          src={`/promesses/m/${c}.webp`}
          srcSet={`/promesses/m/${c}.webp ${Math.min(p.l, p.cle === "repris" ? 420 : p.cle === "installe" ? 760 : 820)}w, /promesses/${c}.webp ${p.l}w`}
          sizes={p.cle === "repris" ? "(max-width: 699px) 28vw, 15vw" : "(max-width: 699px) 66vw, 33vw"}
          alt=""
          width={p.l}
          height={p.h}
          loading="lazy"
          decoding="async"
        />
      ))}
    </div>
  );
}
