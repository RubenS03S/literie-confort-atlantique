// Le grand visuel en haut d'un guide : une démonstration, pas une photo d'ambiance. Toutes les images sortent du même studio.
import Link from "next/link";
import { CheckCircle, XCircle } from "@phosphor-icons/react/dist/ssr";
import { VISUELS } from "@/data/guides-visuels";
import DIMS from "@/data/guides-images.json";
import { euros, prixDepuis } from "@/data/catalogue";
import { trouver } from "@/lib/boutique";
import { Photo } from "./Affiche";
import { IMG } from "./net/studio";

const D = DIMS as unknown as { [n: string]: [number, number] } & { cotes: Record<string, Record<"l" | "t", [number, number][]>> };
/** Une image du studio à sa taille d'origine. */
export function ImageGuide({ n, alt = "", tot = false }: { n: string; alt?: string; tot?: boolean }) {
  const [w, h] = D[n] || [1250, 1000];
  return <img src={`/guides/${n}.webp`} alt={alt} width={w} height={h} {...(tot ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} />;
}
/** La petite photo d'un guide, pour les liens. */
export const VignetteGuide = ({ n }: { n: string }) => <img src={`/guides/v-${n}.webp`} alt="" width={720} height={540} loading="lazy" />;

// Les tailles : le lit de la page, avec ses mesures, et les autres à portée de main
const LITS = [
  { d: "90 × 190", h: "/matelas-90x190", t: "une personne" },
  { d: "140 × 190", h: "/matelas-140x190", t: "70 cm chacun" },
  { d: "160 × 200", h: "/matelas-160x200", t: "80 cm chacun" },
];
const Cotes = ({ T, L }: { T: string; L: string }) => <>{(["l", "t"] as const).map((f) => <span key={f} className={"af-c " + f} aria-hidden="true">{D.cotes[T][f].map(([x, y], i) => <b key={i} style={{ left: `${x}%`, top: `${y}%` }}>{i ? L : T} cm</b>)}</span>)}</>;
export const Tailles = ({ dim }: { dim: string[] }) => (
  <ul className="af-t3" aria-label="Voir une autre taille">{LITS.map((x) => { const moi = dim.includes(x.d), T = x.d.split(" ")[0]; return (
    <li key={x.d}><Link href={x.h} aria-current={moi ? "page" : undefined}><img src={`${IMG}v/t-${T}.webp`} alt="" width={336} height={252} /><strong>{x.d}</strong><span>{x.t}</span></Link></li>); })}</ul>
);

const DOS = [["dos-juste", "Juste", "le matelas épouse le corps, le dos reste droit", 1], ["dos-mou", "Trop mou", "le bassin s'enfonce et le bas du dos se cambre", 0], ["dos-ferme", "Trop ferme", "ça appuie aux épaules et aux hanches", 0]] as const;
export const Dos = () => (
  <ul className="dos">{DOS.map(([i, t, d, ok]) => <li key={i} className={ok ? "ok" : ""}><ImageGuide n={i} tot /><p>{ok ? <CheckCircle size={28} weight="fill" aria-hidden /> : <XCircle size={28} weight="fill" aria-hidden />}<span><strong>{t}</strong> : {d}</span></p></li>)}</ul>
);

const PIECES = [["oreiller-confort", "Deux oreillers", "p-o"], ["matelas-mousse-21-cm", "Le matelas", "p-m"], ["sommier", "Le sommier", "p-s"]] as const;
export const Pieces = () => (
  <ul className="ecl">{PIECES.map(([s, t, c]) => { const p = prixDepuis(trouver(s)!); return <li key={s} className={c}><Link href={`/produit/${s}`}>{t}</Link>{p !== null && <span>dès {euros(p)}</span>}</li>; })}</ul>
);

const MAT = [["mousse", "Mousse", "Ferme et régulière, au plus petit prix", "/matelas"], ["latex", "Latex", "Souple, aéré, il dure longtemps", "/matelas-latex"], ["ressorts", "Ressorts ensachés", "Chaque ressort travaille seul", "/matelas-ressorts-ensaches"], ["memoire", "Mémoire de forme", "Elle épouse le corps", "/matelas-memoire-de-forme"]];
export const Matieres = () => (
  <ul className="mts">{MAT.map(([i, t, d, h]) => <li key={t}><Link href={h}><ImageGuide n={`mat-${i}`} tot /><strong>{t}</strong></Link><span>{d}</span></li>)}</ul>
);

/** La photo du premier écran. */
export default function VisuelGuide({ slug }: { slug: string }) {
  const v = VISUELS[slug]; if (v.sorte !== "tailles") return <Photo img={v.img} alt={v.alt} />;
  const [T, L] = v.dim![0].split(" × "); return <><Photo img={v.img} alt={`Un lit de ${T} sur ${L} cm`} /><Cotes T={T} L={L} /></>;
}
