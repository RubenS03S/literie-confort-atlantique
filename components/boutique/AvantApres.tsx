"use client";
// L'ancien matelas creusé, puis le neuf, au même endroit et sous la même lumière : on fait glisser la ligne. Le doigt, la souris et le clavier marchent.
import { useState } from "react";
import { ArrowsHorizontal } from "@phosphor-icons/react/dist/ssr";
import { Photo } from "./Affiche";

export default function AvantApres() {
  const [p, setP] = useState(50), [touche, setTouche] = useState(false);
  return (
    <div className={"aa" + (touche ? "" : " aa-demo")} style={{ "--p": p } as React.CSSProperties}>
      <Photo img="neuf" alt="Un matelas neuf, bien plat, sur un sommier" />
      <Photo img="creux" alt="Un vieux matelas rayé, creusé des deux côtés" className="aa-v" />
      <span className="aa-l" aria-hidden="true"><i><ArrowsHorizontal size={26} weight="bold" /></i></span>
      <b className="aa-g" aria-hidden="true">Ce qu'on emporte</b><b className="aa-d" aria-hidden="true">Ce qu'on installe</b>
      <input type="range" min={0} max={100} value={p} aria-label="Comparer l'ancien matelas et le nouveau" onPointerDown={() => setTouche(true)} onChange={(e) => { setTouche(true); setP(+e.target.value); }} />
    </div>
  );
}
