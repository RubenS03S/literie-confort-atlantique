"use client";
// À chaque page ouverte, charge d'avance les photos qui sont plus bas (lib/avance.ts).
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { prendreDeLAvance } from "@/lib/avance";

export default function Avance() {
  const ici = usePathname();
  useEffect(() => {
    let arreter = () => {};
    const partir = () => {
      const page = document.getElementById("contenu");
      if (page) arreter = prendreDeLAvance(page);
    };
    // d'abord le premier écran, puis le reste
    let t = 0;
    const bientot = () => (t = window.setTimeout(partir, 500));
    if (document.readyState === "complete") bientot();
    else window.addEventListener("load", bientot, { once: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", bientot);
      arreter();
    };
  }, [ici]);
  return null;
}
