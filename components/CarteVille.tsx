// La commune en forme de matelas, au soleil, posée sur la carte de ses voisines tracée au sol. Aucun JavaScript : tout est calculé d'avance.
// Contours officiels : Etalab / IGN. Les cartes (data/communes.json) et les images (public/villes) sont fabriquées par ville.
import Link from "next/link";
import CARTES from "@/data/communes.json";
import CADRES from "@/data/matelas-villes.json";

type Voisine = { n: string; d: string; e?: number[]; m?: number[]; s?: string };
type Carte = { km: number; sens: string; d: string; v: Voisine[] };
type Cadre = { x: number; y: number; w: number; h: number; W: number; H: number };
const X = -780, Y = -146, L = 2040, H = 1057, SOL = 766; // le cadre de la carte, en unités ; 1000 unités = la largeur --s
const pc = (n: number, d: number) => `${((n / d) * 100).toFixed(2)}%`;

export default function CarteVille({ slug, nom }: { slug: string; nom: string }) {
  const c = (CARTES as Record<string, Carte>)[slug], m = (CADRES as Record<string, Cadre>)[slug];
  if (!c) return null;
  const lien = (v: Voisine) => v.s !== undefined && !!(v.e || v.m), cadre = { viewBox: `${X} ${Y} ${L} ${H}`, style: { left: pc(X, 1000), top: pc(Y, SOL), width: pc(L, 1000) } };
  return (
    <figure className="cv">
      <div className="cv-p">
        <img className="cv-s" src="/villes/sol.webp" alt="" width={2400} height={1040} style={{ left: pc(-1500, 1000), top: pc(-246, SOL), width: pc(2900, 1000) }} />
        <svg {...cadre} role="group" aria-label={`Carte de ${nom} et des communes autour`}>
          <g aria-hidden="true">{c.v.filter((v) => !lien(v)).map((v) => <path key={v.n} d={v.d} />)}<path className="cv-moi" d={c.d} /></g>
          {c.v.filter(lien).map((v) => <Link key={v.n} href={v.s ? `/literie-${v.s}` : "/"} aria-label={`Literie ${v.n}`}><path d={v.d} /></Link>)}
        </svg>
        {m && <img src={`/villes/${slug}.webp`} alt={`Un matelas en forme de ${nom}, avec son nom brodé`} width={m.W} height={m.H} fetchPriority="high" style={{ left: pc(m.x, 1000), top: pc(m.y, SOL), width: pc(m.w, 1000) }} />}
      </div>
      {/* les noms passent au-dessus de l'ombre du matelas, pour rester lisibles */}
      <div className="cv-n" aria-hidden="true"><div className="cv-p"><svg {...cadre}>
        {c.v.map((v) => <g key={v.n} className={lien(v) ? "l" : undefined}>{v.e && <text className="cv-g" x={v.e[0]} y={v.e[1]}>{v.n}</text>}{v.m && <text className="cv-m" x={v.m[0]} y={v.m[1]}>{v.n}</text>}</g>)}
      </svg></div></div>
      <figcaption>{nom}, à {c.km} km de Nantes</figcaption>
    </figure>
  );
}
