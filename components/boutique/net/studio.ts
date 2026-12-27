// Le lit en images : des calques préparés d'avance, aussi nets que l'écran, qui s'empilent et bougent ensemble.
// Rien à calculer dans le téléphone : l'image est la même partout, tout de suite, sans batterie gâchée.
import DONNEES from "@/data/lit-net.json";

/** Dossier des images du studio. */
export const IMG = process.env.NEXT_PUBLIC_DEMO === "1" ? "lit-net/" : "/lit-net/";

/** le temps que met la couette à tomber et à se poser */
export const COUETTE = 860;

export type EtatLit = {
  T: 90 | 140 | 160;
  mat: "mou" | "lat";
  som: boolean;
  sur: boolean;
  ore: 0 | 1 | 2;
  fait: boolean;
  /** le matelas est celui du client : on le montre en pâle */ pale?: boolean;
};
type P = [number, number];
const D = DONNEES as unknown as {
  z: Record<string, [number, number, number, number]>;
  /** coins du lit, à la hauteur de chaque calque */ coins: Record<string, Record<string, P[]>>;
  cotes: Record<string, P[]>;
  pres: Record<string, P>;
  zoom: number;
  fonds: string[];
};
// l'appareil photo du studio : le même pour toutes les images (voir c3/net3d.py)
const APP = (() => {
  const r = Math.PI / 180,
    a = 36 * r,
    e = 21 * r,
    v = [0.04, -0.02, 0.4],
    d = [Math.sin(a) * Math.cos(e), -Math.cos(a) * Math.cos(e), Math.sin(e)],
    c = v.map((x, i) => x + d[i] * 4.25),
    f = d.map((x) => -x),
    h = Math.hypot(f[0], f[1]),
    dr = [f[1] / h, -f[0] / h, 0],
    ht = [dr[1] * f[2], -dr[0] * f[2], dr[0] * f[1] - dr[1] * f[0]];
  return { c, f, dr, ht, k: 52.6 / 36 };
})();
/** Point de la chambre (mètres : x vers la droite, y vers le mur, z vers le haut) -> place dans le cadre, de 0 à 1. */
export function projeter(x: number, y: number, z: number): [number, number] {
  const q = [x - APP.c[0], y - APP.c[1], z - APP.c[2]],
    s = (u: number[]) => q[0] * u[0] + q[1] * u[1] + q[2] * u[2],
    p = s(APP.f);
  return [(s(APP.dr) / p) * APP.k + 0.535, (0.46 - (s(APP.ht) / p) * APP.k) / 0.92];
}
export const COTES = D.cotes,
  PRES = D.pres,
  ZOOM = D.zoom;

/** Les images d'un lit, du fond vers l'avant. */
export function calques(e: EtatLit): (string | null)[] {
  const { T, sur, fait } = e,
    s = sur ? 1 : 0,
    max = T === 90 ? 1 : 2,
    n = fait ? max : Math.min(e.ore, max),
    si = (x: string, y: string) => (D.fonds.includes(x) || D.z[x] ? x : y);
  return [
    fait ? si(`solc-${T}`, `sol-${T}`) : `sol-${T}`,
    e.som ? (fait ? si(`somc-${T}`, `som-${T}`) : `som-${T}`) : `fan-${T}`,
    e.pale ? `fmou${sur ? "s" : ""}-${T}` : `${e.mat}${sur ? "s" : ""}-${T}`,
    sur ? `sur-${T}` : null,
    n ? `omb-${T}-${s}-${n}` : null,
    n ? `ore-${T}-${s}-0` : null,
    n === 2 ? `ore-${T}-${s}-1` : null,
    fait ? si(`cou-${T}-${s}`, `cou-${T}-0`) : null,
  ];
}
/** Place d'une image dans le cadre, en pourcentages. */
export const place = (n: string): React.CSSProperties => {
  const z = D.z[n];
  return z
    ? { left: `${z[0] * 100}%`, top: `${z[1] * 100}%`, width: `${z[2] * 100}%`, height: `${z[3] * 100}%` }
    : { left: 0, top: 0, width: "100%", height: "100%" };
};
export const largeur = (n: string) => D.z[n]?.[2] ?? 1;

// passage d'un quadrilatère à un autre : c'est ce qui fait grandir le lit sans coupure
const mul = (a: number[], b: number[]) => [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]));
const adj = (m: number[]) => [
  m[4] * m[8] - m[5] * m[7],
  m[2] * m[7] - m[1] * m[8],
  m[1] * m[5] - m[2] * m[4],
  m[5] * m[6] - m[3] * m[8],
  m[0] * m[8] - m[2] * m[6],
  m[2] * m[3] - m[0] * m[5],
  m[3] * m[7] - m[4] * m[6],
  m[1] * m[6] - m[0] * m[7],
  m[0] * m[4] - m[1] * m[3],
];
const base = (q: P[]) => {
  const m = [q[0][0], q[1][0], q[2][0], q[0][1], q[1][1], q[2][1], 1, 1, 1],
    a = adj(m),
    v = [0, 1, 2].map((i) => a[i * 3] * q[3][0] + a[i * 3 + 1] * q[3][1] + a[i * 3 + 2]);
  return mul(m, [v[0], 0, 0, 0, v[1], 0, 0, 0, v[2]]);
};
const passage = (a: P[], b: P[]) => {
  const h = mul(base(b), adj(base(a))).map((x, _, t) => x / t[8]);
  return `matrix3d(${[h[0], h[3], 0, h[6], h[1], h[4], 0, h[7], 0, 0, 1, 0, h[2], h[5], 0, h[8]].map((x) => +x.toFixed(9)).join()})`;
};

export class Studio {
  private noms: (string | null)[];
  private vus: (HTMLElement | null)[] = [];
  private T: number;
  private num = 0;
  private sortants = new Set<HTMLElement>();
  reduit = false;
  private petit: boolean;
  private nu?: HTMLElement;
  private vide?: HTMLElement;
  constructor(
    private plan: HTMLElement,
    private dossier: string,
    private etat: EtatLit,
  ) {
    this.noms = calques(etat);
    this.T = etat.T;
    this.petit = plan.clientWidth * Math.min(3, devicePixelRatio || 1) < 860;
    for (const d of plan.querySelectorAll<HTMLElement>(".cq")) this.vus[+d.dataset.k!] = d;
  }
  private src(n: string) {
    return `${this.dossier}${this.petit ? "m/" : ""}${n}.webp`;
  }
  private creer(n: string, k: number) {
    const d = document.createElement("div"),
      i = new Image();
    d.className = "cq";
    d.dataset.k = String(k);
    d.style.zIndex = String(k);
    i.alt = "";
    i.draggable = false;
    i.src = this.src(n);
    Object.assign(i.style, place(n));
    d.append(i);
    return d;
  }
  /** Prépare les images d'un choix probable, sans rien montrer. */
  prevoir(l: EtatLit[]) {
    for (const e of l) for (const n of calques(e)) if (n) new Image().src = this.src(n);
  }
  /** Attend que les images d'un lit soient là, mais jamais plus d'une seconde et demie. */
  pret(e: EtatLit) {
    const im = calques(e).flatMap((n) => (n ? [Object.assign(new Image(), { src: this.src(n) }).decode()] : []));
    return Promise.race([Promise.allSettled(im), new Promise((ok) => setTimeout(ok, 1500))]);
  }

  async regler(e: EtatLit) {
    const id = ++this.num,
      noms = calques(e),
      neufs = noms.map((n, k) => (n && n !== this.noms[k] ? this.creer(n, k) : null));
    if (!neufs.some(Boolean) && noms.every((n, k) => n === this.noms[k])) return;
    await Promise.all(neufs.map((d) => (d?.firstChild as HTMLImageElement | undefined)?.decode().catch(() => {})));
    if (id !== this.num || !this.plan.isConnected) return; // un autre choix est arrivé entre-temps
    for (const s of this.sortants) s.remove();
    this.sortants.clear();
    const av = this.etat,
      grandit = av.T !== e.T,
      W = this.plan.clientWidth,
      H = this.plan.clientHeight,
      pas = 10,
      doux = (x: number) => 1 - (1 - x) ** 3;
    // le quadrilatère du lit passe d'une taille à l'autre ; l'ancienne image et la nouvelle suivent le même chemin
    const chemin = (k: number, de: number) => {
      const q = (t: number) => D.coins[k][t].map(([x, y]) => [x * W, y * H] as P),
        A = q(av.T),
        B = q(e.T),
        depuis = q(de);
      return Array.from({ length: pas + 1 }, (_, i) => {
        const t = doux(i / pas);
        return passage(
          depuis,
          A.map(([x, y], j) => [x + (B[j][0] - x) * t, y + (B[j][1] - y) * t] as P),
        );
      });
    };
    const milieu = (n: string | null) => {
      const z = n && D.z[n];
      return z ? [z[0] + z[2] / 2, z[1] + z[3]] : null;
    };
    noms.forEach((n, k) => {
      if (n === this.noms[k]) return;
      const vieux = this.vus[k],
        neuf = neufs[k];
      if (neuf) {
        this.plan.append(neuf);
        this.vus[k] = neuf;
      } else this.vus[k] = null;
      if (this.reduit) {
        vieux?.remove();
        return;
      }
      let duree = 300;
      if (grandit && k) {
        duree = 460;
        const vu = (i: number) => Math.min(1, Math.max(0, (i / pas - 0.06) / 0.34)),
          cache = (i: number) => 1 - Math.min(1, Math.max(0, (i / pas - 0.42) / 0.3));
        if (D.coins[k]) {
          neuf?.animate(
            chemin(k, e.T).map((transform, i) => ({ transform, opacity: vieux ? vu(i) : i / pas })),
            { duration: duree },
          );
          vieux?.animate(
            chemin(k, av.T).map((transform, i) => ({ transform, opacity: neuf ? cache(i) : 1 - i / pas })),
            { duration: duree, fill: "forwards" },
          );
        } else if (k === 4) {
          vieux?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, fill: "forwards" });
          neuf?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay: 320, fill: "backwards" });
        } else {
          const a = milieu(this.noms[k]),
            z = milieu(n),
            d = a && z ? [(z[0] - a[0]) * 100, (z[1] - a[1]) * 100] : null,
            ici = (x: number, y: number) => `translate(${x}%, ${y}%)`,
            easing = "cubic-bezier(.2, .7, .2, 1)";
          if (neuf) d ? neuf.animate([{ transform: ici(-d[0], -d[1]) }, { transform: "none" }], { duration: duree, easing }) : this.chute(neuf, 26, 240, 6);
          if (vieux) {
            if (d) {
              vieux.remove();
              this.vus[k] = neuf;
              return;
            }
            vieux.animate(
              [
                { transform: "none", opacity: 1 },
                { transform: "translateY(-12%)", opacity: 0 },
              ],
              { duration: 200, easing: "ease-in", fill: "forwards" },
            );
          }
        }
      } else if (k === 2 && av.mat !== e.mat && !e.pale && neuf) {
        duree = 460;
        neuf.animate([{ clipPath: "polygon(0 0, 0 0, -24% 100%, -24% 100%)" }, { clipPath: "polygon(0 0, 124% 0, 100% 100%, -24% 100%)" }], {
          duration: duree,
          easing: "cubic-bezier(.45, 0, .25, 1)",
        });
      } else if (k === 3 || k === 5 || k === 6) {
        if (neuf && !vieux) this.chute(neuf, k === 3 ? 20 : 26, k === 3 ? 0 : (k - 5) * 90 + (av.sur !== e.sur ? 200 : 0), k === 3 ? 0 : k === 5 ? -5 : 6);
        else if (vieux && !neuf) {
          duree = 240;
          vieux.animate(
            [
              { transform: "none", opacity: 1 },
              { transform: "translateY(-14%)", opacity: 0 },
            ],
            { duration: duree, easing: "cubic-bezier(.5, 0, .9, .5)", fill: "forwards" },
          );
        } else neuf?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
      } else if (k === 7) {
        // la couette tombe de haut, gonfle un peu en se posant, puis se tasse ; le lit s'enfonce à peine sous elle
        if (neuf) {
          const z = D.z[n!];
          neuf.style.transformOrigin = z ? `${(z[0] + z[2] / 2) * 100}% ${(z[1] + z[3]) * 100}%` : "50% 80%";
          neuf.animate(
            [
              { transform: "translateY(-46%) rotate(-5deg) scale(1.05, .84)", opacity: 0, easing: "cubic-bezier(.4, 0, .8, .55)" },
              { opacity: 1, offset: 0.16 },
              { transform: "translateY(0) rotate(0deg) scale(1.025, .955)", offset: 0.56, easing: "cubic-bezier(.2, .7, .4, 1)" },
              { transform: "translateY(0) rotate(0deg) scale(.995, 1.03)", offset: 0.76, easing: "cubic-bezier(.5, 0, .5, 1)" },
              { transform: "translateY(0) rotate(0deg) scale(1, 1)" },
            ],
            { duration: COUETTE, delay: 160, fill: "backwards" },
          );
          for (const j of [2, 3, 5, 6])
            this.vus[j]?.animate([{ translate: "0 0" }, { translate: "0 .7%", offset: 0.4 }, { translate: "0 0" }], {
              duration: 340,
              delay: 160 + COUETTE * 0.53,
              easing: "ease-out",
            });
        } else if (vieux) {
          duree = 300;
          vieux.animate(
            [
              { clipPath: "inset(0 0 0 0)", opacity: 1 },
              { clipPath: "inset(0 0 80% 0)", opacity: 0 },
            ],
            { duration: duree, easing: "ease-in", fill: "forwards" },
          );
        }
      } else {
        // le surmatelas s'en va : le dessus du matelas est déjà en place dessous. Il arrive : on attend qu'il soit posé. L'ombre des oreillers arrive avec eux.
        if (k === 2 && av.sur && !e.sur) {
          vieux?.remove();
          return;
        }
        const pose = k === 2 && !av.sur && e.sur,
          attente = k === 4 && neuf && !vieux ? (av.sur !== e.sur ? 480 : 300) : pose ? 290 : k === 2 ? 180 : 0,
          fondu = pose ? 90 : k === 4 ? 160 : 260;
        duree += attente;
        neuf?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: fondu, delay: attente, fill: "backwards" });
        if (vieux && !neuf) vieux.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" });
      }
      if (vieux) {
        this.sortants.add(vieux);
        setTimeout(() => {
          vieux.remove();
          this.sortants.delete(vieux);
        }, duree);
      }
    });
    this.noms = noms;
    this.etat = e;
    this.T = e.T;
  }
  private chute(d: HTMLElement, haut: number, delay = 0, rot = 0) {
    d.animate(
      [
        { transform: `translateY(${-haut}%) rotate(${rot}deg)`, opacity: 0, easing: "cubic-bezier(.45, 0, .85, .5)" },
        { opacity: 1, offset: 0.2 },
        { transform: "none", offset: 0.64, easing: "cubic-bezier(.2, .6, .4, 1)" },
        { transform: "translateY(-.9%)", offset: 0.8, easing: "cubic-bezier(.6, 0, .8, .5)" },
        { transform: "none", offset: 1 },
      ],
      { duration: 480, delay, fill: "backwards" },
    );
  }
  /** La pièce vide et le dessus du sommier en pleine lumière : on ne les voit que le temps que le lit arrive. */
  preparer() {
    const n = `nu-${this.T}`;
    if (this.reduit) return;
    if (D.z[n] && this.noms[1] === `som-${this.T}`) this.nu = this.creer(n, 1);
    if (D.fonds.includes("vide")) this.vide = this.creer("vide", 0);
  }
  /** La première fois qu'on le voit : le sommier arrive, le matelas tombe dessus, les oreillers suivent. Moins d'une seconde. */
  entree() {
    if (this.reduit) return;
    const v = this.vus,
      nu = this.nu,
      glisse: [Keyframe[], KeyframeAnimationOptions] = [
        [
          { transform: "translateX(-46%)", opacity: 0 },
          { opacity: 1, offset: 0.3 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 380, easing: "cubic-bezier(.15, .7, .2, 1)" },
      ];
    if (nu && (nu.firstChild as HTMLImageElement).complete && this.noms[1] === `som-${this.T}`) {
      this.plan.append(nu);
      nu.animate(...glisse);
      setTimeout(() => nu.remove(), 640);
    }
    if (this.vide && (this.vide.firstChild as HTMLImageElement).complete && v[0]) {
      const d = this.vide;
      v[0].after(d);
      d.animate([{ opacity: 1 }, { opacity: 1, offset: 0.45 }, { opacity: 0 }], { duration: 460, fill: "forwards" });
      setTimeout(() => d.remove(), 480);
    }
    v[1]?.animate(...glisse);
    if (v[2]) this.chute(v[2], 42, 150);
    if (v[3]) this.chute(v[3], 30, 360);
    v[4]?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay: 640, fill: "backwards" });
    if (v[5]) this.chute(v[5], 26, 330, -5);
    if (v[6]) this.chute(v[6], 26, 410, 6);
  }
  /** La photo du lit composé, pour le panier. */
  photo(w = 560) {
    const c = document.createElement("canvas"),
      x = c.getContext("2d")!;
    c.width = w;
    c.height = Math.round(w * 0.74);
    const h = w * 0.92,
      y0 = c.height - h;
    this.vus.forEach((d, k) => {
      const i = d?.firstChild as HTMLImageElement | undefined,
        z = D.z[this.noms[k]!] ?? [0, 0, 1, 1];
      if (i?.complete && i.naturalWidth) x.drawImage(i, z[0] * w, y0 + z[1] * h, z[2] * w, z[3] * h);
    });
    return c.toDataURL("image/jpeg", 0.86);
  }
}
