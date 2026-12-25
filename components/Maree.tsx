// La vague qui passe d'une page à l'autre (lib/passage.ts) : trois feuilles au bord en vague, l'or, le blanc, le bleu.
import { MER } from "@/lib/vague";

export default function Maree() {
  return (
    <div className="maree" id="maree" popover="manual" aria-hidden="true">
      {["or", "blanc", "bleu"].map((k) => (
        <div key={k} className={k}>
          <svg viewBox="0 0 200 24" preserveAspectRatio="none" focusable="false">
            <path d={MER.corps} />
          </svg>
        </div>
      ))}
    </div>
  );
}
