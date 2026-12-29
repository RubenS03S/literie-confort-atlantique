"use client";
// Les prix de la boutique, en direct. Les pages sont fabriquées d'avance ; si la boutique a changé quelque chose depuis, on le pose ici, dès l'ouverture.
// Rien de neuf (presque toujours) : rien ne bouge. Sinon la page se redessine une fois avec les bons prix. Le serveur, lui, vérifie toujours la commande.
import { Fragment, useEffect, useState } from "react";
import { SITE } from "@/data/site";
import { DEMO } from "@/lib/commander";
import { appliquer } from "@/lib/direct";
import type { Reglages } from "@/lib/reglages";
import { fr } from "@/lib/typo";

// demandé tout de suite, pendant que la page finit de s'ouvrir
const demande: Promise<Reglages | null> =
  typeof window === "undefined" || DEMO || location.pathname.startsWith("/gestion")
    ? Promise.resolve(null)
    : fetch("/api/reglages")
        .then((r) => (r.ok ? r.json() : null))
        .then((x) => x?.reglages || null)
        .catch(() => null);

export default function Direct({ children }: { children: React.ReactNode }) {
  const [tour, setTour] = useState(0);
  useEffect(() => {
    let i = 0;
    const pose = (r: Reglages) => {
      // on ne coupe jamais quelqu'un qui écrit ou qui a une fenêtre ouverte
      if (document.querySelector("dialog[open]") || document.activeElement?.matches("input, textarea, select")) i = window.setTimeout(() => pose(r), 1000);
      else if (appliquer(r)) setTour((n) => n + 1);
    };
    let vivant = true;
    demande.then((r) => vivant && r && pose(r));
    return () => {
      vivant = false;
      clearTimeout(i);
    };
  }, []);
  return <Fragment key={tour}>{children}</Fragment>;
}

/** Les horaires, dans les morceaux de page fabriqués d'avance. */
export const Heures = () => <>{fr(SITE.horaires)}</>;
