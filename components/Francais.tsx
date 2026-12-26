// Le drapeau français et « Fabrication française ». Il ne se pose que sur les articles dont c'est sûr : `francais: true` dans data/catalogue.ts.
import { ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { garantieDe, type Produit } from "@/data/catalogue";

export function Drapeau() {
  return (
    <i className="drapeau" aria-hidden="true">
      <i />
      <i />
      <i />
    </i>
  );
}

/** « Garanti 10 ans », à côté du drapeau : la durée vient du catalogue (garantieAns). */
export function Garanti({ p }: { p: Produit }) {
  const g = garantieDe(p);
  return g ? (
    <span className="francais">
      <ShieldCheck size={20} weight="fill" aria-hidden /> {g}
    </span>
  ) : null;
}

export default function Francais({ texte = "Fabrication française" }: { texte?: string }) {
  return (
    <span className="francais">
      <Drapeau /> {texte}
    </span>
  );
}
