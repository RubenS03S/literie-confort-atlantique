// Pose les réglages du moment sur le catalogue et les horaires. Sert au navigateur (components/Direct.tsx) et au serveur (functions/api).
import { rafraichir } from "../data/catalogue";
import { HORAIRES, SITE } from "../data/site";
import { direHoraires, REGLAGES, type Reglages, schemaHoraires } from "./reglages";

/** Vrai si quelque chose a changé. Des réglages plus vieux que ceux qu'on a déjà ne comptent pas. */
export function appliquer(r: Reglages) {
  if (!r.v || r.v <= (REGLAGES.v || "")) return false;
  for (const k of Object.keys(REGLAGES)) delete REGLAGES[k as keyof Reglages];
  Object.assign(REGLAGES, r);
  rafraichir();
  SITE.horaires = direHoraires(HORAIRES());
  SITE.horairesSchema = schemaHoraires(HORAIRES());
  return true;
}
