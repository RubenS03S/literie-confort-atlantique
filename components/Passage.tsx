"use client";
// Branche la vague (lib/passage.ts) sur tous les liens du site qui changent de page.
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { passer } from "@/lib/passage";
import Maree from "./Maree";

export default function Passage() {
  const router = useRouter();
  const ici = usePathname();
  const affichee = useRef<(() => void) | null>(null);
  // la nouvelle page est à l'écran
  useEffect(() => {
    affichee.current?.();
    affichee.current = null;
  }, [ici]);
  useEffect(() => {
    const clic = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (a?.closest(".menu")) return; // le menu découvre lui-même la nouvelle page en se retirant
      if (!a || a.target || a.hasAttribute("download") || a.origin !== location.origin || a.pathname === location.pathname || a.hash) return;
      e.preventDefault();
      passer(
        () =>
          new Promise<void>((r) => {
            affichee.current = r;
            router.push(a.pathname + a.search);
          }),
      );
    };
    // en premier (capture), avant le lien lui-même
    document.addEventListener("click", clic, true);
    return () => document.removeEventListener("click", clic, true);
  }, [router]);
  return <Maree />;
}
