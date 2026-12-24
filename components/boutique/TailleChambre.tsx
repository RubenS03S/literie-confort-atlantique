"use client";
// Le lit rentre-t-il dans la chambre ? Plan à l'échelle, avec les passages en centimètres.
import { useState } from "react";
import Link from "next/link";
import { TAILLES_LIT } from "@/lib/boutique";

const m = (cm: number) => (cm / 100).toLocaleString("fr-FR", { minimumFractionDigits: 2 }) + " m";
export default function TailleChambre({ depart = "160 × 200" }: { depart?: string }) {
  const [dim, setDim] = useState(depart);
  const [l, setL] = useState(320);
  const [L, setLo] = useState(350);
  const t = TAILLES_LIT.find((x) => x.dim === dim)!;
  const cote = Math.round((l - t.l) / 2), pied = L - t.L;
  const min = Math.min(cote, pied);
  const verdict = min >= 60 ? "Ça rentre, et vous circulez autour du lit." : min >= 40 ? "Ça rentre, mais le passage est étroit." : "C'est trop serré : prenez une taille en dessous.";
  return (
    <section className="pl tch" id="tailles">
      <div className="in tch-g">
        <div>
          <h2>Quelle taille rentre dans votre chambre ?</h2>
          <fieldset className="choix-taille">
            <legend>Taille du lit</legend>
            {TAILLES_LIT.map((x) => <label key={x.dim}><input type="radio" name="tch" checked={dim === x.dim} onChange={() => setDim(x.dim)} /><span><strong>{x.dim}</strong><small>{x.places === 2 ? `${x.l / 2} cm chacun` : "1 personne"}</small></span></label>)}
          </fieldset>
          <label className="curseur" htmlFor="tch-l">Largeur du mur derrière le lit <output>{m(l)}</output><input id="tch-l" type="range" min={200} max={500} step={5} value={l} onChange={(e) => setL(+e.target.value)} /></label>
          <label className="curseur" htmlFor="tch-L">Longueur de la chambre <output>{m(L)}</output><input id="tch-L" type="range" min={240} max={500} step={5} value={L} onChange={(e) => setLo(+e.target.value)} /></label>
          <p className={"verdict" + (min >= 60 ? " ok" : min >= 40 ? " moyen" : " non")} aria-live="polite">{verdict}</p>
          <Link className="bouton" href={`/matelas?taille=${encodeURIComponent(dim)}`}>Voir les matelas en {dim}</Link>
        </div>
        <div className="plan-b">
          <div className="plan" style={{ width: `${l / 5}%`, aspectRatio: `${l} / ${L}` }} role="img" aria-label={`Chambre de ${m(l)} sur ${m(L)}. Il reste ${cote} cm de chaque côté du lit et ${pied} cm au pied.`}>
            <div className="plan-lit" style={{ width: `${(t.l / l) * 100}%`, height: `${(t.L / L) * 100}%` }}><i /><i className={t.places === 1 ? "off" : ""} /><b>{t.dim}</b></div>
            <span className="cote g" style={{ width: `${(cote / l) * 100}%`, top: `${(t.L / L) * 50}%` }}>{cote}</span>
            <span className="cote d" style={{ width: `${(cote / l) * 100}%`, top: `${(t.L / L) * 50}%` }}>{cote}</span>
            <span className="cote p" style={{ height: `${(pied / L) * 100}%` }}>{pied} cm</span>
          </div>
          <p className="petit centre">Plan à l'échelle, en centimètres, sans le cadre de lit ni les meubles.</p>
        </div>
      </div>
    </section>
  );
}
