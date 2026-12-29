// « Vous hésitez ? » : trois réponses, un matelas. Des règles simples, à partir de ce que disent les fiches des fabricants (soutien, matières) et des vrais prix.
import { euros } from "@/data/catalogue";
import { taille, trouver } from "./boutique";

const MOUSSE = "matelas-mousse-19-cm",
  CONFORT = "matelas-confort-25-cm",
  DOS = "matelas-premium-special-dos",
  LATEX = "matelas-latex",
  LUXE = "matelas-grand-luxe-30-cm",
  TERRE = "matelas-terre-d-origine";
/** les trois budgets, du plus petit au plus grand */
const GAMMES = [[MOUSSE], [CONFORT, DOS, LATEX], [LUXE, TERRE]];

export const LITS = [
  { v: "90 × 190", t: "Une personne" },
  { v: "140 × 190", t: "Deux personnes" },
  { v: "160 × 200", t: "Deux, au large" },
  { v: "180 × 200", t: "Très grand lit" },
];
export const GOUTS = [
  { v: "ferme", t: "Ferme", d: "Je ne veux pas m'enfoncer" },
  { v: "milieu", t: "Entre les deux", d: "Ni trop dur, ni trop mou" },
  { v: "souple", t: "Souple", d: "J'aime que ce soit moelleux" },
  { v: "dos", t: "Qui tient bien le dos", d: "C'est ce qui compte pour moi" },
] as const;
export type Gout = (typeof GOUTS)[number]["v"];

const prix = (slug: string, dim: string) => taille(trouver(slug)!, dim)?.prix ?? null;
/** les budgets de cette taille, avec leurs vrais prix : ils suivent le catalogue tout seuls */
export const budgets = (dim: string) =>
  GAMMES.map((g, k) => {
    const p = g.map((s) => prix(s, dim)).filter((x): x is number => x !== null);
    const [a, b] = [Math.min(...p), Math.max(...p)];
    return {
      v: k,
      t: ["Le petit prix", "Un bon confort", "Le grand confort"][k],
      d: !p.length ? "Sur demande" : k === 1 && a !== b ? `De ${euros(a)} à ${euros(b)}` : k === 2 ? `À partir de ${euros(a)}` : euros(a),
    };
  });

const POURQUOI: Record<string, string> = {
  [MOUSSE]: "Un soutien ferme, et le plus petit prix de la boutique.",
  [CONFORT]: "Doux dessus, il tient bien dessous : ni trop dur, ni trop mou.",
  [DOS]: "Il tient bien les reins, et reste doux aux épaules.",
  [LATEX]: "Souple et aéré, il suit vos mouvements.",
  [LUXE]: "Le plus épais : des ressorts ensachés, et un surmatelas déjà dessus.",
  [TERRE]: "Fait à la main, avec du lin, du latex et des poils de chameau.",
};
export function conseil(dim: string, gout: Gout, gamme: number) {
  const parGout = { ferme: CONFORT, milieu: CONFORT, souple: LATEX, dos: DOS }[gout];
  // le choix, puis un autre à regarder
  const [un, deux] =
    gamme === 0
      ? [MOUSSE, parGout]
      : gamme === 1
        ? [parGout, gout === "ferme" ? MOUSSE : gout === "souple" ? LUXE : gout === "dos" ? CONFORT : DOS]
        : gout === "dos"
          ? [LUXE, DOS]
          : [LUXE, TERRE];
  const carte = (slug: string) => ({ slug, prix: prix(slug, dim), pourquoi: POURQUOI[slug] });
  const c = carte(un),
    autre = carte(deux);
  if (un === MOUSSE && gout !== "ferme") c.pourquoi = "C'est notre matelas à petit prix. Il est ferme.";
  if (un === CONFORT && gout === "ferme") c.pourquoi = "Le mieux tenu de cette gamme : il est mi-ferme, doux juste en surface.";
  if (c.prix === null && autre.prix !== null) return { choix: autre, autre: null }; // épuisé, ou sans prix : on montre celui qu'on peut acheter
  return { choix: c, autre: autre.prix === null ? null : autre };
}
