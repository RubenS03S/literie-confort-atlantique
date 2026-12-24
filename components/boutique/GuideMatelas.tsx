"use client";
// Trois questions, une réponse : le matelas, la raison, le prix, le bouton. Pas d'e-mail demandé.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PRODUITS, prixDepuis, euros } from "@/data/catalogue";
import { IMG } from "./net/studio";

const Q = [
  { k: "pos", q: "Vous dormez plutôt", r: [["cote", "Sur le côté"], ["dos", "Sur le dos"], ["ventre", "Sur le ventre"]] },
  { k: "mal", q: "Le matin, vous avez mal", r: [["non", "Nulle part"], ["dos", "Au dos"], ["epaule", "Épaules ou hanches"]] },
  { k: "acc", q: "Vous aimez un matelas", r: [["ferme", "Ferme"], ["souple", "Plus souple"], ["prix", "Au plus petit prix"]] },
] as const;
const OREILLER: Record<string, string> = {
  cote: "Côté oreiller, prenez-le épais et ferme : il garde la tête dans l'axe.",
  dos: "Côté oreiller, une épaisseur moyenne suffit.",
  ventre: "Côté oreiller, prenez-le fin et souple.",
};

export default function GuideMatelas() {
  const [rep, setRep] = useState<Record<string, string>>({}), [ici, setIci] = useState(0); // ici : la question affichée sur téléphone (sur ordinateur, les trois se voient ensemble)
  const fini = Q.every((q) => rep[q.k]);
  const latex = rep.acc !== "prix" && (rep.mal !== "non" || rep.acc === "souple");
  const p = PRODUITS.find((x) => x.slug === (latex ? "matelas-latex-mal-de-dos" : "matelas-mousse-21-cm"))!;
  const raison = latex
    ? "Le latex soutient le dos sur toute la longueur et reste souple aux épaules et aux hanches."
    : rep.acc === "prix" ? "C'est notre matelas premier prix : 21 cm d'épaisseur, fabriqué en France, et 15 jours pour l'essayer."
    : "La mousse de 21 cm donne un soutien ferme et régulier, à petit prix.";
  const prix = prixDepuis(p);
  const n = Q.filter((q) => rep[q.k]).length;
  // La ligne entre les deux matières avance à chaque réponse, puis la bonne prend toute l'image.
  const part = 50 + ({ cote: 6, ventre: -6 }[rep.pos] ?? 0) + ({ non: -10, dos: 10, epaule: 12 }[rep.mal] ?? 0) + ({ ferme: -8, souple: 10, prix: -20 }[rep.acc] ?? 0);
  const s = fini ? (latex ? 103 : -3) : part;
  // Sur téléphone, la réponse arrive sous les questions : on la montre dès qu'elle est prête.
  const reponse = useRef<HTMLDivElement>(null);
  useEffect(() => { if (fini) reponse.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }, [fini]);
  return (
    <section className="pl guide" id="guide">
      <div className={"in gq" + (fini ? " fini" : "")}>
        <h2>Trois questions pour trouver votre matelas</h2>
        <div className={"gq-im" + (fini ? (latex ? " lat" : " mou") : "")} style={{ "--s": s + "%" } as React.CSSProperties}>
          <img src={IMG + "pres-mou.webp"} srcSet={`${IMG}m/pres-mou.webp 1080w, ${IMG}pres-mou.webp 1250w`} sizes="(max-width: 860px) 100vw, 640px" width={1250} height={1150} alt="Le coin du matelas mousse, vu de près" loading="lazy" />
          <img className="gq-l" src={IMG + "pres-lat.webp"} srcSet={`${IMG}m/pres-lat.webp 1080w, ${IMG}pres-lat.webp 1250w`} sizes="(max-width: 860px) 100vw, 640px" width={1250} height={1150} alt="Le coin du matelas latex, vu de près" loading="lazy" />
          <i aria-hidden="true" /><b className="g" aria-hidden="true">Latex</b><b className="d" aria-hidden="true">Mousse</b>
        </div>
        <div className="gq-q">
          {Q.map((q, k) => (
            <fieldset key={q.k} className={"choix-taille" + (k === ici ? " la" : "")}><legend>{q.q}</legend>
              {q.r.map(([v, t]) => <label key={v}><input type="radio" name={"g-" + q.k} checked={rep[q.k] === v} onChange={() => { setRep({ ...rep, [q.k]: v }); setIci(Math.min(2, k + 1)); }} /><span><strong>{t}</strong></span></label>)}
            </fieldset>
          ))}
          <p className="gq-n"><span>Question {ici + 1} sur 3</span>{ici > 0 && <button type="button" className="lien-bouton" onClick={() => setIci(ici - 1)}>Revenir</button>}</p>
        </div>
        <div className="gq-r" aria-live="polite" ref={reponse}>
          {fini ? (
            <>
              <div className="gq-h"><h3>{p.nom}</h3><p className="ca-prix">{prix !== null ? `Dès ${euros(prix)}` : "Prix sur demande"}</p></div>
              <p>{raison} {OREILLER[rep.pos]}</p>
              <Link className="bouton bouton-or" href={`/produit/${p.slug}`}>Voir ce matelas</Link>
              <button type="button" className="lien-bouton gq-re" onClick={() => { setRep({}); setIci(0); }}>Recommencer</button>
              {rep.mal !== "non" && <p className="petit">Une douleur qui dure se montre à un médecin : un matelas ne soigne pas.</p>}
            </>
          ) : <p className="gq-att"><strong>{n} réponse{n > 1 ? "s" : ""} sur 3</strong> Votre matelas s'affiche ici, avec son prix.</p>}
        </div>
      </div>
    </section>
  );
}
