"use client";
// « Vous livrez chez moi ? » La zone de 100 km est un grand matelas : le client tape son code postal, sa punaise tombe dessus.
// Sert sur l'accueil (titre h2) et sur la page Zone de livraison (titre h1).
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { phraseZone, verifierCp } from "@/lib/zone";
import { VILLES } from "@/data/villes";
import CARTE from "@/data/zone-carte.json";
import POINTS from "@/data/zone-points.json";
import { CheckCircle, MapPin, WarningCircle } from "@phosphor-icons/react/dist/ssr";

const P = CARTE.villes as Record<string, number[]>, G = CARTE.g as Record<string, string>, M = CARTE.m as Record<string, string>, CP = POINTS as Record<string, number[]>;
const ou = (p: number[]) => ({ left: `${p[0]}%`, top: `${p[1]}%` });

export default function Zone({ titre: T = "h2", intro, liste = true, fil }: { titre?: "h1" | "h2"; intro?: string; liste?: boolean; fil?: ReactNode }) {
  const [cp, setCp] = useState("");
  const r = cp.length === 5 ? verifierCp(cp) : null, p = r && (r.km !== undefined && r.km < 3 ? CARTE.nantes : CP[cp]);
  return (
    <section className={"pl zn" + (fil ? " zn-p" : "")} id="zone" aria-labelledby="zone-t">
      <img className="zn-s" src="/villes/sol.webp" alt="" width={2400} height={1040} loading={T === "h1" ? "eager" : "lazy"} />
      {fil && <div className="in">{fil}</div>}
      <div className="in zn-g">
        <div className="zn-t">
          <T id="zone-t">{T === "h1" ? "Notre zone de livraison : 100 km autour de Nantes" : "Est-ce qu'on livre chez vous ?"}</T>
          {intro && <p>{intro}</p>}
          <div className="zn-f">
            <label htmlFor="zone-cp">Votre code postal</label>
            <input id="zone-cp" name="cp" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="44190" value={cp} onChange={(e) => setCp(e.target.value.replace(/\D/g, ""))} />
            <p className={"zone-r " + (r ? r.etat : "")} aria-live="polite">{r && <>{r.etat === "oui" ? <CheckCircle size={26} weight="fill" aria-hidden /> : <WarningCircle size={26} weight="fill" aria-hidden />}<span>{phraseZone(r)} {r.etat !== "oui" && <Link href="/#rappel">Être rappelé</Link>}</span></>}</p>
          </div>
        </div>
        <div className="zn-c" role="group" aria-label="Carte de la zone de livraison">
          <img src="/villes/zone-100-km-nantes.webp" alt="Un grand matelas rond en forme de la région, avec la côte atlantique et la Loire brodée" width={CARTE.W} height={CARTE.H} loading={T === "h1" ? "eager" : "lazy"} />
          <Link href="/" className="zn-n" style={ou(CARTE.nantes)}>Nantes</Link>
          {VILLES.filter((v) => G[v.slug] || M[v.slug]).map((v) => <Link key={v.slug} href={`/literie-${v.slug}`} className={`zn-v g-${G[v.slug] || "x"} m-${M[v.slug] || "x"}`} style={ou(P[v.slug])}><span>{v.nom}</span></Link>)}
          {p && r!.etat !== "non" && <span className="zn-pin" key={cp} style={ou(p)} aria-hidden="true"><MapPin size={54} weight="fill" /></span>}
        </div>
        {liste && <details className="villes"><summary>Toutes les villes livrées</summary><ul className="liste-villes">{VILLES.map((v) => <li key={v.slug}><Link href={`/literie-${v.slug}`}>Literie {v.nom}</Link></li>)}</ul></details>}
      </div>
    </section>
  );
}
