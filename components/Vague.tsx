// Le bord en vague entre deux parties de la page, avec le ruban du logo. Les couleurs et les tailles sont dans app/vague.css.
// Une partie colorée la pose en premier et porte la classe `avec-vague` : la vague prend sa couleur et monte sur la partie du dessus.
// `haut` : la partie du dessus descend sur celle-ci (quand celle-ci est une grande image). `bas` : le blanc remonte au bas de celle-ci.
// `sens` : -1 pour la retourner de gauche à droite.
import { BORD } from "@/lib/vague";

export default function Vague({ sens = 1, haut, bas }: { sens?: 1 | -1; haut?: boolean; bas?: boolean }) {
  return (
    <svg
      className={"vague" + (haut ? " haut" : "") + (bas ? " bas" : "") + (sens < 0 ? " retour" : "")}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path className="v-or" d={BORD.or} />
      <path className="v-filet" d={BORD.filet} />
      <path className="v-corps" d={BORD.corps} />
    </svg>
  );
}
