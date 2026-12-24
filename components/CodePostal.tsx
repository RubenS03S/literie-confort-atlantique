"use client";
// « Vous livrez chez moi ? » Le client écrit son code postal, la réponse arrive tout de suite.
import { useState } from "react";
import { CheckCircle, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import { phraseZone, verifierCp } from "@/lib/zone";

export default function CodePostal({ grand }: { grand?: boolean }) {
  const [cp, setCp] = useState("");
  const r = cp.length === 5 ? verifierCp(cp) : null;
  return (
    <div className={"code-postal" + (grand ? " grand" : "")}>
      <label htmlFor="code-postal">{"On livre chez vous\u00a0?"}</label>
      <input
        id="code-postal"
        value={cp}
        onChange={(e) => setCp(e.target.value.replace(/\D/g, "").slice(0, 5))}
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder="Code postal"
        aria-describedby="code-postal-r"
      />
      <p id="code-postal-r" className={"zone-r " + (r?.etat || "")} aria-live="polite">
        {r && (
          <>
            {r.etat === "oui" ? <CheckCircle size={22} weight="fill" aria-hidden /> : <WarningCircle size={22} weight="fill" aria-hidden />}
            <span>{phraseZone(r)}</span>
          </>
        )}
      </p>
    </div>
  );
}
