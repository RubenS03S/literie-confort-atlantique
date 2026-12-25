"use client";
// « Est-ce qu'on livre chez vous ? » La zone de 100 km est un grand matelas : le client tape son code postal, sa punaise tombe dessus.
// Sert sur l'accueil et sur la page « Zone de livraison » (titre h1, avec le fil d'Ariane au-dessus).
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { CheckCircle, MapPin, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import POINTS from "@/data/zone-points.json";
import type { VilleCarte } from "@/lib/carte";
import { DECOUPE } from "@/lib/vague";
import { phraseZone, verifierCp } from "@/lib/zone";
import Titre from "./Titre";
import Vague from "./Vague";

const CODES = POINTS as Record<string, number[]>; // où tombe chaque code postal sur le matelas, en pourcentages
const NANTES = [42.67, 42.92];
const ou = (p: number[]) => ({ left: `${p[0]}%`, top: `${p[1]}%` });

type Props = {
  /** les villes à montrer : CARTE_VILLES, de lib/carte.ts */
  villes: VilleCarte[];
  titre?: "h1" | "h2";
  fil?: ReactNode;
};

export default function Zone({ villes, titre: H = "h2", fil }: Props) {
  const [cp, setCp] = useState("");
  const r = cp.length === 5 ? verifierCp(cp) : null;
  const point = r && (r.km !== undefined && r.km < 3 ? NANTES : CODES[cp]);
  return (
    // sur l'accueil, le bas est coupé en vague : la chambre de « Comment ça se passe » continue derrière
    <section className={"zone" + (fil ? " zone-page" : "")} style={fil ? undefined : { clipPath: DECOUPE }} id="zone" aria-labelledby="zone-titre">
      <img className="zone-sol" src="/villes/sol.webp" alt="" width={2400} height={1040} loading={H === "h1" ? "eager" : "lazy"} />
      {!fil && <Vague haut />}
      <div className="in zone-in">
        <div className="zone-texte sur-bleu">
          {fil}
          <Titre id="zone-titre" niveau={H}>
            {H === "h1" ? "On livre à 100 km autour de Nantes" : "Est-ce qu'on livre chez vous\u00a0?"}
          </Titre>
          <p>La livraison, l'installation et la reprise de l'ancienne literie sont gratuites dans toute la zone.</p>
          <label htmlFor="zone-cp">Votre code postal</label>
          <input
            id="zone-cp"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            placeholder="44190"
            value={cp}
            onChange={(e) => setCp(e.target.value.replace(/\D/g, "").slice(0, 5))}
            aria-describedby="zone-r"
          />
          <p id="zone-r" className={"zone-r " + (r?.etat || "")} aria-live="polite">
            {r && (
              <>
                {r.etat === "oui" ? <CheckCircle size={24} weight="fill" aria-hidden /> : <WarningCircle size={24} weight="fill" aria-hidden />}
                <span>{phraseZone(r)}</span>
              </>
            )}
          </p>
        </div>
        <div className="zone-carte" role="group" aria-label="Carte de la zone de livraison">
          <img
            src="/villes/zone-100-km-nantes.webp"
            alt="Un grand matelas en forme de la région, avec la côte atlantique et la Loire brodée"
            width={1777}
            height={1364}
            loading={H === "h1" ? "eager" : "lazy"}
          />
          <span className="zone-nantes" style={ou(NANTES)}>
            Nantes
          </span>
          {villes.map((v) => (
            <Link key={v.slug} href={`/literie-${v.slug}`} className={`zone-ville g-${v.grand} m-${v.petit}`} style={ou(v.place)}>
              <span>{v.nom}</span>
            </Link>
          ))}
          {point && r!.etat !== "non" && (
            <span className="zone-punaise" key={cp} style={ou(point)} aria-hidden="true">
              <MapPin size={54} weight="fill" />
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
