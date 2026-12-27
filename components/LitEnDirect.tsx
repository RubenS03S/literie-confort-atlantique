"use client";
// Le lit en direct, sur la page d'un produit : quand le client change de taille, le lit grandit sous ses yeux, dans la même chambre.
import { useEffect, useRef, useState } from "react";
import type { Produit } from "@/data/catalogue";
import { TAILLES_LIT } from "@/lib/boutique";
import { enImages } from "@/lib/lits";
import LitStudio from "./boutique/net/LitStudio";
import { IMG, type EtatLit, type Studio } from "./boutique/net/studio";

const etatDe = (p: Produit, dim: string): EtatLit => {
  const T = +dim.split(" ")[0] as EtatLit["T"];
  return {
    T,
    mat: p.slug.includes("premium") ? "lat" : "mou",
    som: true,
    sur: p.slug.startsWith("surmatelas"),
    ore: p.rayon === "sommiers" ? 0 : T === 90 ? 1 : 2,
    fait: false,
  };
};

export default function LitEnDirect({ p, dim: voulue, alt }: { p: Produit; dim: string; alt: string }) {
  // le lit est photographié en trois largeurs : pour une autre taille, on garde le 140, avec ses vraies mesures écrites dessus
  const vues = TAILLES_LIT.map((x) => x.dim).filter((d) => enImages(p.slug, d) && p.tailles.some((t) => t.dimensions === d));
  const dim = vues.includes(voulue) ? voulue : "140 × 190";
  const studio = useRef<Studio | null>(null);
  const boite = useRef<HTMLDivElement>(null);
  // une vingtaine d'images : elles se chargent quand on approche, pas à l'ouverture de la page
  const [proche, setProche] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => e.isIntersecting && setProche(true), { rootMargin: "900px 0px" });
    o.observe(boite.current!);
    return () => o.disconnect();
  }, []);
  // les autres tailles se préparent d'avance : le lit change dès qu'on appuie
  useEffect(() => {
    if (!proche) return;
    const t = setTimeout(() => studio.current?.prevoir(vues.map((x) => etatDe(p, x))), 900);
    return () => clearTimeout(t);
  }, [p, proche]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="direct" ref={boite}>
      {proche && (
        <div className="direct-cadre">
          <img
            className="cn-large"
            src={`${IMG}m/piece.webp`}
            srcSet={`${IMG}m/piece.webp 1160w, ${IMG}piece.webp 2307w`}
            sizes="(max-width: 899px) 155vw, 1150px"
            alt=""
          />
          <LitStudio
            etat={etatDe(p, dim)}
            nom={`${alt} : ${dim} cm`}
            cotes
            studio={studio}
            sizes={(part) => `(max-width: 899px) ${Math.round(88 * part)}vw, ${Math.round(620 * part)}px`}
          />
        </div>
      )}
    </div>
  );
}
