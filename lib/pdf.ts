// Un petit fabricant de PDF, sans bibliothèque : les polices, le logo et le cachet sont prêts d'avance dans public/bon/bon.bin.
// Le même code sert dans le navigateur (bouton Télécharger) et dans les fonctions Cloudflare (pièce jointe des e-mails),
// où l'offre gratuite n'autorise que 10 ms de calcul par demande : ici il en faut 1 ou 2.
// Pour refaire bon.bin, bon.txt et data/bon-pdf.json : outils/bon-prepare.py
import M from "../data/bon-pdf.json";

export type Police = "titre" | "corps" | "fort" | "num";
type Coul = [number, number, number];
const POL = M.polices as Record<Police, { k: number; w: number[] }>;
export const NUIT: Coul = [0.082, 0.188, 0.373],
  ENCRE: Coul = [0.09, 0.133, 0.227],
  GRIS: Coul = [0.325, 0.376, 0.475],
  ROUGE: Coul = [0.76, 0.13, 0.14],
  OR: Coul = [0.722, 0.565, 0.184],
  TAMPON: Coul = [0.11, 0.247, 0.541],
  BLANC: Coul = [1, 1, 1],
  PALE: Coul = [0.945, 0.957, 0.98],
  TRAIT: Coul = [0.74, 0.79, 0.87];
// lettres hors de l'alphabet latin de base, dans l'ordre du codage Windows (€ = 128, œ = 156...)
const W: Record<string, number> = {
  "€": 128,
  "‚": 130,
  "„": 132,
  "…": 133,
  "†": 134,
  "‡": 135,
  "‰": 137,
  Š: 138,
  "‹": 139,
  Œ: 140,
  Ž: 142,
  "‘": 145,
  "’": 146,
  "“": 147,
  "”": 148,
  "•": 149,
  "–": 150,
  "—": 151,
  "™": 153,
  š: 154,
  "›": 155,
  œ: 156,
  ž: 158,
  Ÿ: 159,
  "\u202f": 160,
  "\u2009": 160,
  "\u2212": 45,
};
const code = (c: string) => W[c] ?? (c.charCodeAt(0) < 256 && (c.charCodeAt(0) < 127 || c.charCodeAt(0) > 159) ? c.charCodeAt(0) : 63);
const n = (x: number) => String(Math.round(x * 100) / 100),
  H = 841.89;
const chaine = (s: string) =>
  "(" +
  [...s]
    .map((c) => {
      const k = code(c);
      return k < 32 ? " " : k > 126 || k === 40 || k === 41 || k === 92 ? "\\" + k.toString(8).padStart(3, "0") : String.fromCharCode(k);
    })
    .join("") +
  ")";
/** Largeur d'un texte, en points. */
export const largeur = (s: string, p: Police, t: number) => {
  let l = 0;
  for (const c of s) l += POL[p].w[code(c) - 32] || 0;
  return (l * t) / 1000;
};
/** Coupe un texte en lignes qui tiennent dans la largeur. */
export function lignes(s: string, p: Police, t: number, max: number, nb = 99) {
  const r: string[] = [];
  let a = "";
  for (const m of s.split(/ +/)) {
    const e = a ? a + " " + m : m;
    if (!a || largeur(e, p, t) <= max) a = e;
    else {
      r.push(a);
      a = m;
    }
  }
  if (a) r.push(a);
  if (r.length > nb) {
    r.length = nb;
    while (r[nb - 1].length > 3 && largeur(r[nb - 1] + "…", p, t) > max) r[nb - 1] = r[nb - 1].slice(0, -1);
    r[nb - 1] += "…";
  }
  return r;
}

/** La plus grande taille de lettres qui tient sur une ligne. */
export const ajuste = (s: string, p: Police, t: number, max: number, mini = 7) => Math.max(mini, Math.min(t, (t * max) / Math.max(1, largeur(s, p, t))));

type OptT = { p?: Police; c?: Coul; al?: "g" | "d" | "m"; rot?: number; op?: boolean };
export class Pdf {
  private pages: string[][] = [];
  constructor(private titre: string) {}
  private get f() {
    return this.pages[this.pages.length - 1];
  }
  page() {
    this.pages.push([]);
    return this;
  }
  texte(x: number, y: number, s: string, t: number, { p = "corps", c = ENCRE, al = "g", rot = 0, op }: OptT = {}) {
    const l = al === "g" ? 0 : largeur(s, p, t) / (al === "m" ? 2 : 1),
      a = (rot * Math.PI) / 180,
      k = Math.cos(a),
      i = Math.sin(a);
    this.f.push(
      `${op ? "q /G1 gs " : ""}BT /${p} ${n(t)} Tf ${c.map(n).join(" ")} rg ${k.toFixed(4)} ${i.toFixed(4)} ${(-i).toFixed(4)} ${k.toFixed(4)} ${n(x - l * k)} ${n(H - y - l * i)} Tm ${chaine(s)} Tj ET${op ? " Q" : ""}`,
    );
    return this;
  }
  /** Plusieurs lignes ; rend la position de la ligne suivante. */
  bloc(x: number, y: number, s: string, t: number, max: number, o: OptT & { inter?: number; nb?: number } = {}) {
    for (const l of lignes(s, o.p || "corps", t, max, o.nb)) {
      this.texte(x, y, l, t, o);
      y += o.inter || t * 1.36;
    }
    return y;
  }
  rect(x: number, y: number, l: number, h: number, { fond, trait, ep = 0.8, r = 0 }: { fond?: Coul; trait?: Coul; ep?: number; r?: number }) {
    const b = H - y - h,
      k = r * 0.5523,
      q = (...v: number[]) => v.map(n).join(" ");
    const c = r
      ? `${q(x + r, b)} m ${q(x + l - r, b)} l ${q(x + l - r + k, b, x + l, b + r - k, x + l, b + r)} c ${q(x + l, b + h - r)} l ${q(x + l, b + h - r + k, x + l - r + k, b + h, x + l - r, b + h)} c ${q(x + r, b + h)} l ${q(x + r - k, b + h, x, b + h - r + k, x, b + h - r)} c ${q(x, b + r)} l ${q(x, b + r - k, x + r - k, b, x + r, b)} c h`
      : `${q(x, b, l, h)} re`;
    this.f.push(
      `${fond ? fond.map(n).join(" ") + " rg " : ""}${trait ? trait.map(n).join(" ") + ` RG ${n(ep)} w ` : ""}${c} ${fond && trait ? "B" : fond ? "f" : "S"}`,
    );
    return this;
  }
  ligne(x: number, y: number, x2: number, y2: number, { c = NUIT, ep = 0.8, tirets }: { c?: Coul; ep?: number; tirets?: number } = {}) {
    this.f.push(`q ${c.map(n).join(" ")} RG ${n(ep)} w ${tirets ? `[${tirets}] 0 d ` : ""}${n(x)} ${n(H - y)} m ${n(x2)} ${n(H - y2)} l S Q`);
    return this;
  }
  image(nom: "logo" | "cachet", x: number, y: number, l: number, h: number, rot = 0, op = false) {
    const a = (rot * Math.PI) / 180,
      k = Math.cos(a),
      i = Math.sin(a),
      cx = x + l / 2,
      cy = H - y - h / 2;
    this.f.push(
      `q ${op ? "/G1 gs " : ""}${[l * k, l * i, -h * i, h * k, cx - (l * k - h * i) / 2, cy - (l * i + h * k) / 2].map((v) => v.toFixed(3)).join(" ")} cm /${nom} Do Q`,
    );
    return this;
  }
  barres(b: [number, number][], x: number, y: number, k: number, h: number) {
    this.f.push(`${NUIT.map(n).join(" ")} rg ${b.map(([d, l]) => `${n(x + d * k)} ${n(H - y - h)} ${n(l * k)} ${n(h)} re`).join(" ")} f`);
    return this;
  }

  /** Tout ce qui vient après le début fixe (bon.bin) : les pages, la table et la fin du fichier. */
  fin(): Uint8Array {
    const enc = new TextEncoder(),
      o: string[] = [],
      F = M.pos.length,
      cat = F + 1,
      pg = F + 2,
      un = F + 3,
      N = this.pages.length;
    const res = `<< /Font << ${Object.entries(POL)
      .map(([p, x]) => `/${p} ${x.k} 0 R`)
      .join(" ")} >> /XObject << ${Object.entries(M.images)
      .map(([i, k]) => `/${i} ${k} 0 R`)
      .join(" ")} >> /ExtGState << /G1 << /ca 0.86 >> >> >>`;
    o.push(
      "<< /Type /Catalog /Pages " + pg + " 0 R /Lang (fr-FR) >>",
      `<< /Type /Pages /Count ${N} /Kids [${this.pages.map((_, i) => `${un + 2 * i} 0 R`).join(" ")}] >>`,
    );
    this.pages.forEach((c, i) => {
      const s = c.join("\n");
      o.push(
        `<< /Type /Page /Parent ${pg} 0 R /MediaBox [0 0 595.28 841.89] /Resources ${res} /Contents ${un + 2 * i + 1} 0 R >>`,
        `<< /Length ${s.length} >>\nstream\n${s}\nendstream`,
      );
    });
    o.push(`<< /Title ${chaine(this.titre)} /Author (Literie Confort Atlantique) >>`); // tout est écrit en lettres simples : une lettre = un octet
    let t = "",
      pos = [...M.pos];
    o.forEach((c, i) => {
      pos.push(M.l + t.length);
      t += `${F + 1 + i} 0 obj\n${c}\nendobj\n`;
    });
    return enc.encode(
      `${t}xref\n0 ${pos.length + 1}\n0000000000 65535 f \n${pos.map((v) => String(v).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<< /Size ${pos.length + 1} /Root ${cat} 0 R /Info ${pos.length} 0 R >>\nstartxref\n${M.l + t.length}\n%%EOF\n`,
    );
  }
}
/** Le fichier complet, à partir de public/bon/bon.bin. */
export function assembler(debut: Uint8Array, suite: Uint8Array) {
  const u = new Uint8Array(debut.length + suite.length);
  u.set(debut);
  u.set(suite, debut.length);
  return u;
}
/** Le même en base 64, à partir de public/bon/bon.txt (longueur multiple de 3 : les deux moitiés se collent). */
export const assembler64 = (debut: string, suite: Uint8Array) => {
  let s = "";
  for (let i = 0; i < suite.length; i += 6144) s += btoa(String.fromCharCode(...suite.subarray(i, i + 6144)));
  return debut + s;
};
