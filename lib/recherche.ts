// La recherche du site : on compare mot à mot, sans les accents, au singulier, et on pardonne une faute de frappe.
export type Fiche = {
  /** titre */ t: string;
  /** produits : le nom entier */ n?: string;
  /** la ligne du dessous */ d: string;
  /** adresse */ u: string;
  /** les autres mots qui la trouvent */ k: string;
  /** produits : l'image, sa couleur, le prix en avant, sa taille, et le prix de chaque taille */ i?: string;
  m?: string;
  /** épuisé */ e?: boolean;
  p?: number | null;
  v?: string;
  x?: [string, number | null][];
};
const VIDES = new Set("a au aux avec de des du d en et l la le les mon ma mes ou pour sur un une je j cherche veux cm x".split(" "));
export const mots = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/(\d)\s*[x×*]\s*(\d)/g, "$1 $2")
    .replace(/(\d)cm\b/g, "$1")
    .split(/[^a-z0-9]+/)
    .filter((m) => m && !VIDES.has(m))
    .map((m) => (m.length > 4 ? m.replace(/[sx]$/, "") : m));

/** une seule lettre en trop, en moins ou changée */
function presque(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const suite = (x: number, y: number) => a.slice(i + x) === b.slice(i + y);
  return suite(1, 1) || suite(1, 0) || suite(0, 1);
}
const note = (q: string, dans: string[]) => {
  let n = 0;
  for (const m of dans) {
    if (m === q) return 3;
    if (m.startsWith(q)) n = Math.max(n, /\d/.test(q) ? 0 : 2);
    else if (q.length > 4 && (presque(q, m) || presque(q, m.slice(0, q.length)))) n = Math.max(n, 1);
  }
  return n;
};

export type Trouve = Fiche & { taille?: string };
/** Les fiches qui répondent à tous les mots, la meilleure d'abord. Une taille écrite en entier donne le prix de cette taille. */
export function chercher(texte: string, fiches: Fiche[]): Trouve[] {
  const q = mots(texte);
  if (!q.length) return [];
  const T = /(\d{2,3})\s*[x×*]?\s*(\d{3})\b/.exec(texte),
    dim = T && `${T[1]} × ${T[2]}`,
    large = !T && q.find((m) => /^\d{2,3}$/.test(m)); // « matelas 180 » : la largeur suffit
  return fiches
    .flatMap((f, rang) => {
      const t = mots(`${f.t} ${f.n || ""}`),
        k = mots(`${f.d} ${f.k}`);
      let s = 0;
      for (const m of q) {
        const a = note(m, t),
          b = note(m, k);
        if (!a && !b) return [];
        s += Math.max(a * 2, b);
      }
      const taille = f.x?.find(([d]) => d === dim || (large && d.startsWith(`${large} ×`)))?.[0];
      return [{ f: { ...f, taille }, s: s + (f.i ? 2.5 : 0) + (taille ? 4 : 0), rang }];
    })
    .sort((a, b) => b.s - a.s || a.rang - b.rang)
    .slice(0, 8)
    .map((x) => x.f);
}
