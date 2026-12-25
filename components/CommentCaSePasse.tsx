"use client";
// « Comment ça se passe » : la même chambre, le jour de la livraison. Le matin, l'ancien lit ; le soir, le nouveau. La vague les sépare :
// on la glisse avec le doigt, ou on touche le lit qu'on veut voir en entier. Dessous, trois étapes à lire, rien à toucher.
// Ce qui est compris (livraison, installation, reprise, 14 jours) est déjà dit en haut de la page : ici, seulement ce que vit le client.
// Les images sont calculées (public/jour), les styles sont dans app/jour.css. La page défile toujours : seul le geste de côté est pris.
import { useEffect, useRef, useState } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { fr } from "@/lib/typo";
import { BORD_SOIR, MER, SEPARE, SOUS_TITRE } from "@/lib/vague";
import Titre from "./Titre";
import Vague from "./Vague";

const ETAPES = [
  { titre: "Vous commandez", texte: "Ici, ou par téléphone." },
  { titre: "On vous appelle", texte: SITE.paiementEnLigne ? "On choisit le jour ensemble." : "On choisit le jour ensemble, et vous réglez par carte." },
  { titre: "Le soir, vous dormez dedans", texte: "On s'occupe de tout, vous ne portez rien." },
];

export default function CommentCaSePasse() {
  const [compris, setCompris] = useState(false); // le client a glissé : le mot « Glissez » s'en va
  const scene = useRef<HTMLDivElement>(null),
    poignee = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = scene.current!,
      k = poignee.current!;
    // la place de la vague, de 0 (à gauche, c'est le soir partout) à 1 (à droite, c'est le matin). Rien de tout ça ne passe par React.
    const e = { p: 0.5, v: 0, cible: 0.5, raf: 0, force: 90 };
    // elle s'arrête un peu avant le bord, pour qu'on puisse toujours la reprendre (--bout, dans app/jour.css)
    const bout = () => +getComputedStyle(s).getPropertyValue("--bout") || 0.05,
      borne = (x: number) => Math.min(1 - bout(), Math.max(bout(), x));
    const calme = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    const placer = () => s.style.setProperty("--p", e.p.toFixed(4));
    const dire = () => {
      k.setAttribute("aria-valuenow", String(Math.round((1 - e.cible) * 100)));
      k.setAttribute("aria-valuetext", e.cible > 0.8 ? "Le matin, l'ancien lit" : e.cible < 0.2 ? "Le soir, le nouveau lit" : "Moitié matin, moitié soir");
    };
    const arreter = () => {
      cancelAnimationFrame(e.raf);
      e.raf = 0;
    };
    const aller = (cible: number, force = 90) => {
      e.cible = cible;
      e.force = force;
      dire();
      if (e.raf) return;
      if (calme()) {
        e.p = cible;
        return placer();
      }
      let t0 = 0;
      const pas = (t: number) => {
        const dt = t0 ? Math.min((t - t0) / 1000, 0.032) : 0.016;
        t0 = t;
        e.v += (e.force * (e.cible - e.p) - 1.75 * Math.sqrt(e.force) * e.v) * dt;
        e.p += e.v * dt;
        const fini = Math.abs(e.cible - e.p) < 0.0005 && Math.abs(e.v) < 0.004;
        if (fini) {
          e.p = e.cible;
          e.v = 0;
        }
        placer();
        e.raf = fini ? 0 : requestAnimationFrame(pas);
      };
      e.raf = requestAnimationFrame(pas);
    };

    // à l'arrivée, c'est le matin ; puis le soir vient tout seul jusqu'au milieu, une fois
    let o: IntersectionObserver | undefined,
      t = 0;
    if (!calme() && s.getBoundingClientRect().top > innerHeight) {
      e.p = e.cible = 1.3;
      placer();
      o = new IntersectionObserver(
        async ([x]) => {
          // la chambre est presque entière à l'écran, ou elle le remplit (petite fenêtre)
          if (x.intersectionRatio < 0.68 && x.intersectionRect.height < innerHeight * 0.55) return;
          o!.disconnect();
          const photo = s.querySelector<HTMLImageElement>(".jour-soir img")!;
          photo.loading = "eager";
          await Promise.race([photo.decode().catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
          t = window.setTimeout(() => e.cible > 1 && aller(0.5, 26), 450);
        },
        { threshold: [0.2, 0.3, 0.4, 0.5, 0.6, 0.7] },
      );
      o.observe(s);
    }

    let id = -1,
      x0 = 0,
      y0 = 0,
      p0 = 0,
      pris = false,
      bouge = false,
      xs: [number, number][] = [];
    const bas = (v: PointerEvent) => {
      if (v.button || e.cible > 1) return;
      id = v.pointerId;
      x0 = v.clientX;
      y0 = v.clientY;
      pris = bouge = false;
      xs = [[v.timeStamp, v.clientX]];
    };
    const suit = (v: PointerEvent) => {
      if (v.pointerId !== id) return;
      const dx = v.clientX - x0;
      if (!pris) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(v.clientY - y0)) return;
        pris = bouge = true;
        setCompris(true);
        arreter();
        e.v = 0;
        x0 = v.clientX;
        p0 = e.p;
        s.setPointerCapture(id);
        s.classList.add("tire");
        return;
      }
      xs.push([v.timeStamp, v.clientX]);
      if (xs.length > 6) xs.shift();
      e.p = borne(p0 + dx / s.clientWidth);
      placer();
    };
    const lache = (v: PointerEvent) => {
      if (v.pointerId !== id) return;
      id = -1;
      if (!pris) return;
      pris = false;
      s.classList.remove("tire");
      const [t1, a] = xs[0],
        vite = v.timeStamp - t1 > 4 && v.timeStamp - xs[xs.length - 1][0] < 90 ? (v.clientX - a) / s.clientWidth / ((v.timeStamp - t1) / 1000) : 0;
      // un petit coup rapide l'emmène au bout ; sinon elle reste où on la pose, ou finit sa course si elle est tout près du bord
      const pres = bout() + 0.12;
      e.v = Math.max(-4, Math.min(4, vite));
      aller(borne(Math.abs(vite) > 0.8 ? Math.sign(vite) : e.p < pres ? 0 : e.p > 1 - pres ? 1 : e.p));
    };
    // on touche le lit qu'on veut voir en entier ; s'il l'est déjà, la vague revient au milieu
    const clic = (v: MouseEvent) => {
      if (e.cible > 1) return aller(0.5, 26);
      if (bouge) {
        bouge = false;
        return;
      }
      setCompris(true);
      const r = s.getBoundingClientRect(),
        matin = k.contains(v.target as Node) ? e.cible < 0.4 : (v.clientX - r.left) / r.width < e.p,
        veut = borne(matin ? 1 : 0);
      aller(Math.abs(e.cible - veut) < 0.01 ? 0.5 : veut);
    };
    const touche = (v: KeyboardEvent) => {
      const d = { ArrowLeft: -0.1, ArrowDown: 0.1, ArrowRight: 0.1, ArrowUp: -0.1, Home: 1, End: -1 }[v.key];
      if (!d) return;
      v.preventDefault();
      setCompris(true);
      aller(borne(e.cible + d));
    };
    const L: [EventTarget, string, EventListener][] = [
      [s, "pointerdown", bas as EventListener],
      [s, "pointermove", suit as EventListener],
      [s, "pointerup", lache as EventListener],
      [s, "pointercancel", lache as EventListener],
      [s, "click", clic as EventListener],
      [k, "keydown", touche as EventListener],
    ];
    L.forEach(([q, n, f]) => q.addEventListener(n, f));
    return () => {
      L.forEach(([q, n, f]) => q.removeEventListener(n, f));
      o?.disconnect();
      clearTimeout(t);
      arreter();
    };
  }, []);

  return (
    <section className="jour" aria-labelledby="jour-titre">
      <Vague sens={-1} />
      <div className="jour-chambre">
        <Photo quand="avant" alt="Le matin, dans la chambre : un vieux lit au matelas creusé" />
        <div className="in jour-tete">
          <Titre id="jour-titre">Comment ça se passe</Titre>
        </div>
        <div className="jour-scene" ref={scene}>
          <p className="jour-quand">Le matin</p>
          <div className="jour-dessous" style={{ "--sous-titre": SOUS_TITRE } as React.CSSProperties}>
            <div className="jour-soir" style={{ clipPath: BORD_SOIR }}>
              <div>
                <Photo quand="soir" alt="Le soir, dans la même chambre : le nouveau lit est fait, les lampes de chevet sont allumées" />
                <p className="jour-quand">Le soir</p>
              </div>
            </div>
            <svg className="jour-ligne" viewBox="0 0 64 400" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path className="v-mer" d={SEPARE.bleu} />
              <path className="v-or" d={SEPARE.or} />
              <path className="v-filet" d={SEPARE.filet} />
            </svg>
          </div>
          <div
            className={"jour-poignee" + (compris ? " compris" : "")}
            ref={poignee}
            role="slider"
            tabIndex={0}
            aria-label="Voir la chambre le matin ou le soir"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={50}
            aria-valuetext="Moitié matin, moitié soir"
          >
            <span>
              <CaretLeft size={18} weight="bold" aria-hidden />
              <em>Glissez</em>
              <CaretRight size={18} weight="bold" aria-hidden />
            </span>
          </div>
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
            <li key={e.titre}>
              <b aria-hidden="true">{i + 1}</b>
              <div>
                <h3>{e.titre}</h3>
                <p>{fr(e.texte)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** les deux images ont exactement le même cadrage : seuls le lit et la lumière changent */
function Photo({ quand, alt }: { quand: "avant" | "soir"; alt: string }) {
  return (
    <picture>
      <source media="(min-width: 620px)" srcSet={`/jour/g/${quand}.webp 1500w, /jour/${quand}.webp 2600w`} sizes="100vw" width={2600} height={1016} />
      <img src={`/jour/m/${quand}.webp`} alt={alt} width={1180} height={1228} loading="lazy" draggable={false} />
    </picture>
  );
}
