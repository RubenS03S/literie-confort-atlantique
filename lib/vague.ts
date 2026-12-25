// La vague du logo, le fil conducteur du site : un ruban d'or, un filet clair, puis le bleu.
// Tout est calculé ici, en une fois : les composants reçoivent des tracés prêts à dessiner.
export type Point = [number, number];
const r2 = (x: number) => Math.round(x * 100) / 100;

/** une courbe souple qui passe par tous les points */
export function courbe(p: Point[], debut = "M"): string {
  let d = `${debut}${r2(p[0][0])} ${r2(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(i - 1, 0)],
      b = p[i],
      c = p[i + 1],
      e = p[Math.min(i + 2, p.length - 1)];
    d += `C${r2(b[0] + (c[0] - a[0]) / 6)} ${r2(b[1] + (c[1] - a[1]) / 6)} ${r2(c[0] - (e[0] - b[0]) / 6)} ${r2(c[1] - (e[1] - b[1]) / 6)} ${r2(c[0])} ${r2(c[1])}`;
  }
  return d;
}

/** une forme fermée entre deux lignes */
export const entre = (haut: Point[], bas: Point[]) => courbe(haut) + courbe([...bas].reverse(), "L") + "Z";

/** un ruban qui suit une ligne ; `ep` donne sa demi-largeur, de 0 (le début) à 1 (la fin), `cote` le décale sur le côté */
export function ruban(ligne: Point[], ep: (t: number) => number, cote: (t: number) => number = () => 0): string {
  const g: Point[] = [],
    d: Point[] = [],
    n = ligne.length - 1;
  ligne.forEach(([x, y], i) => {
    const a = ligne[Math.max(i - 1, 0)],
      b = ligne[Math.min(i + 1, n)],
      l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
      nx = -(b[1] - a[1]) / l,
      ny = (b[0] - a[0]) / l,
      t = i / n,
      e = ep(t),
      c = cote(t);
    g.push([x + nx * (c + e), y + ny * (c + e)]);
    d.push([x + nx * (c - e), y + ny * (c - e)]);
  });
  return entre(g, d);
}

const suite = (n: number) => Array.from({ length: n + 1 }, (_, i) => i / n);

/* ---------- le bord d'une partie de page : la vague passe d'une couleur à l'autre ---------- */
/** la ligne monte vers la droite, comme dans le logo. Dessin de 1440 × 120. */
const bord = (x: number) => 66 + 40 * Math.cos((x / 1440) * Math.PI * 1.22 - 0.35) + 7 * Math.sin((x / 1440) * Math.PI * 3.1 + 0.4);
const epais = (t: number) => 2 + 25 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.86)), 1.5);
const X = suite(18);
export const BORD = {
  or: entre(
    X.map((t) => [t * 1440, bord(t * 1440) - 5 - epais(t)]),
    X.map((t) => [t * 1440, bord(t * 1440) + 2]),
  ),
  filet: entre(
    X.map((t) => [t * 1440, bord(t * 1440) - 5]),
    X.map((t) => [t * 1440, bord(t * 1440) + 2]),
  ),
  corps: courbe(X.map((t) => [t * 1440, bord(t * 1440)])) + "L1440 121L0 121Z",
};
/** la même ligne, retournée, pour couper le bas de la partie du dessus (clip-path) : la partie qui suit passe dessous et commence plus haut, derrière la vague */
export const DECOUPE = `polygon(0 -2px, 100% -2px, ${suite(44)
  .map((t) => `${r2(100 - t * 100)}% calc(100% - var(--hv) * ${(1 - bord(t * 1440) / 120).toFixed(3)})`)
  .join(", ")})`;

/* ---------- le creux de l'en-tête, sous le logo. Dessin de 320 × 22 ---------- */
const creux = (x: number) => 14.5 * Math.exp(-Math.pow((x - 152) / 60, 2));
const C = suite(26).map((t) => t * 320);
export const CREUX = {
  or: entre(
    C.map((x) => [x, 0]),
    C.map((x) => [x, creux(x) + 2 + 3.6 * Math.exp(-Math.pow((x - 200) / 46, 2))]),
  ),
  corps: entre(
    C.map((x) => [x, -1]),
    C.map((x) => [x, creux(x) - 0.05]),
  ),
};

/* ---------- la mer sous les articles de l'accueil : elle se répète, pour avancer avec le doigt ---------- */
/** une vague par article ; le creux est au milieu, là où l'article est posé. Dessin de 400 × 24 : quatre vagues. */
const mer = (x: number) => 12.4 + 7.4 * Math.cos(((x - 50) / 50) * Math.PI) + 1.5 * Math.cos(((x - 50) / 25) * Math.PI + 1.1);
const merEp = (x: number) => 1.1 + 4.3 * Math.pow(0.5 + 0.5 * Math.cos(((x - 77) / 50) * Math.PI), 1.5);
const M = suite(64).map((t) => t * 400);
export const MER = {
  or: entre(
    M.map((x) => [x, mer(x) - 0.95 - merEp(x)]),
    M.map((x) => [x, mer(x) + 0.5]),
  ),
  filet: entre(
    M.map((x) => [x, mer(x) - 0.95]),
    M.map((x) => [x, mer(x) + 0.5]),
  ),
  corps: courbe(M.map((x) => [x, mer(x)])) + "L400 24.5L0 24.5Z",
};

/* ---------- le grand ruban des promesses : il passe derrière les quatre objets, de l'un à l'autre ---------- */
/** des points réguliers sur la courbe souple qui passe par `p` */
function suivre(p: Point[], n: number): Point[] {
  const s = p.length - 1;
  return suite(n).map((t) => {
    const u = Math.min(t * s, s - 1e-6),
      i = Math.floor(u),
      f = u - i,
      a = p[Math.max(i - 1, 0)],
      b = p[i],
      c = p[i + 1],
      d = p[Math.min(i + 2, s)];
    const q = (k: 0 | 1) =>
      0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f);
    return [q(0), q(1)];
  });
}
/** plein derrière chaque objet, fin entre deux, effilé au départ */
const plein = (n: number, fin: number, gros: number) => (t: number) =>
  Math.min(1, t * 9) * (fin + (gros - fin) * Math.pow(Math.sin(Math.PI * Math.min(t * n, n)), 2));

/** au téléphone, il descend en serpentant, un virage par objet, et s'en va à gauche. Dessin de 100 × 236 (centièmes de la largeur de l'écran). */
const virage = (y: number) => 50 + 43.5 * (Math.tanh(1.5 * Math.cos(((y - 49) / 49.5) * Math.PI)) / Math.tanh(1.5));
const TEL: Point[] = suite(44).map((t) => {
  const y = 19 + 190 * t,
    x = virage(y);
  return [y < 49 ? x - 100 * Math.pow((49 - y) / 30, 3.2) : y > 188 ? x - 26 * Math.pow((y - 188) / 21, 2) : x, y - 3 * Math.max(0, (24 - y) / 5)];
});
/** sur ordinateur, il traverse de gauche à droite. Dessin de 100 × 32. */
const ORDI = suivre(
  [
    [-4, 24],
    [8, 19],
    [20, 11],
    [33, 12],
    [44, 21],
    [55, 23],
    [66, 13],
    [76, 8],
    [88, 15],
    [96, 17],
    [106, 9],
  ],
  34,
);
export const RUBANS = {
  tel: { or: ruban(TEL, plein(3.84, 1.5, 3.3)), bleu: ruban(TEL, plein(3.84, 0.7, 1.6), (t) => 3.4 + 2.5 * Math.pow(Math.sin(Math.PI * t * 3.84), 2)) },
  ordi: { or: ruban(ORDI, plein(4, 0.55, 1.35)), bleu: ruban(ORDI, plein(4, 0.3, 0.75), (t) => 1.35 + 1.15 * Math.pow(Math.sin(Math.PI * t * 4), 2)) },
};

/* ---------- le ruban sous les titres : il part du bord de l'écran, passe sous les mots sans les toucher, et s'en va à droite. Dessin de 390 × 32 ---------- */
const LIGNE: Point[] = suite(26).map((t) => [t * 400 - 4, 17 - 5 * Math.pow(t, 1.4) + 4.6 * Math.sin(t * Math.PI * 2.1 + 0.5)]);
const trOr = (t: number) => 0.4 + 5.4 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.98 + 0.02)), 1.3);
const trBleu = (t: number) => 0.3 + 2 * Math.pow(Math.sin(Math.PI * t), 1.2);
export const TITRE = { or: ruban(LIGNE, trOr), bleu: ruban(LIGNE, trBleu, (t) => trOr(t) + trBleu(t) + 1.5) };

/* ---------- le bord du menu : la même vague, debout. Trois feuilles l'une devant l'autre : l'or, le bleu, le blanc. Dessin de 400 × 1200 ---------- */
const debout = (recul: number, phase: number, ampleur: number) =>
  courbe(suite(22).map((t): Point => [382 - recul + ampleur * Math.sin(t * Math.PI * 4.4 + phase), t * 1200])) + "L-20 1200L-20 0Z";
export const DEBOUT = { or: debout(4, 0, 9), filet: debout(11, 0.5, 8), bleu: debout(13.5, 0.55, 8), blanc: debout(18, 0.95, 7) };

/* ---------- « Comment ça se passe » : la vague debout qui sépare le matin du soir. Dessin de 64 × 400, sa ligne est vers le milieu ---------- */
const flot = (t: number) => 32 + 8.5 * Math.sin(t * Math.PI * 2.5 + 0.7) + 2.2 * Math.sin(t * Math.PI * 5.6 + 0.4);
const bande = (g: (t: number) => number, d: (t: number) => number) =>
  entre(
    suite(20).map((t): Point => [flot(t) + g(t), t * 400]),
    suite(20).map((t): Point => [flot(t) + d(t), t * 400]),
  );
export const SEPARE = {
  bleu: bande(
    (t) => -7.2 - 2.4 * Math.sin(t * Math.PI * 2.2 + 2.4),
    () => 0,
  ),
  filet: bande(
    () => -2.6,
    () => 1.8,
  ),
  or: bande(
    () => 0,
    (t) => 7.6 + 3 * Math.sin(t * Math.PI * 2.4 + 0.3),
  ),
};
/** le bord gauche du soir suit la même ligne (clip-path) */
export const BORD_SOIR = `polygon(${suite(24)
  .map((t) => `${r2(flot(t))}px ${r2(t * 100)}%`)
  .join(", ")}, 100% 100%, 100% 0)`;
/** au téléphone, le haut du soir suit le trait bleu du ruban du titre (clip-path) ; --rt : la hauteur du ruban */
export const SOUS_TITRE = `polygon(${LIGNE.map(([x, y], i) => {
  const t = i / 26;
  return `${r2(x / 3.9)}% calc(var(--rt) * ${((y + trOr(t) + 1.5 + trBleu(t)) / 32).toFixed(3)})`;
}).join(", ")}, 102% 100%, -2% 100%)`;
