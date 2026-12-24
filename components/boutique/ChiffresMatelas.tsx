// Un nombre écrit avec des petits matelas : le numéro de téléphone, ou 404. Les dix chiffres sont dans public/chiffres.
import { Phone } from "@phosphor-icons/react/dist/ssr";
import J from "@/data/chiffres-matelas.json";
const C = J.c as unknown as Record<string, [number, number]>;
const large = (t: string) => [...t].reduce((s, c) => s + (C[c][0] / C[c][1]) * J.h - J.g - J.d, 0);

export default function ChiffresMatelas({ texte, tailles = "(max-width: 760px) 40vw, 14vw", rond }: { texte: string; tailles?: string; rond?: boolean }) {
  const p = texte.split(" "), l = p.map(large), tout = l.reduce((a, b) => a + b, 0) + 0.24 * (p.length - 1), deux = Math.max(...l.map((x, i) => (i % 2 ? 0 : x + (l[i + 1] || 0)))) + (p.length > 1 ? 0.26 : 0);
  let n = 0;
  return (
    <span className="chm" aria-hidden="true" style={{ "--h": J.h, "--b": J.b, "--g": J.g, "--d": J.d, "--n": tout.toFixed(2), "--m": deux.toFixed(2) } as React.CSSProperties}>
      {p.map((m, i) => <span key={i}>{[...m].map((c, k) => { const [w, h] = C[c], r = (y: number) => Math.round((w / h) * y); return <img key={k} style={{ "--i": n++ } as React.CSSProperties} src={`/chiffres/${c}.webp`} srcSet={`/chiffres/${c}.webp ${r(360)}w, /chiffres/grand/${c}.webp ${r(720)}w`} sizes={tailles} alt="" width={w} height={h} />; })}</span>)}
      {rond && <b><Phone weight="fill" /></b>}
    </span>
  );
}
