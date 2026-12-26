// Le drapeau français et « Fabrication française ». Il ne se pose que sur les articles dont c'est sûr : `francais: true` dans data/catalogue.ts.
export function Drapeau() {
  return (
    <i className="drapeau" aria-hidden="true">
      <i />
      <i />
      <i />
    </i>
  );
}

export default function Francais({ texte = "Fabrication française" }: { texte?: string }) {
  return (
    <span className="francais">
      <Drapeau /> {texte}
    </span>
  );
}
