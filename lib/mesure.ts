// Ce que Google Ads et Google Analytics doivent savoir : un appel, une demande, une commande. Rien ne part sans l'accord du visiteur (components/Cookies.tsx).
// Pour Google Ads, chaque action a son étiquette, à mettre dans les variables du site (docs/achat.md). Sans étiquette, l'action ne compte que dans Analytics.
import { SITE } from "@/data/site";

type Action = "appel" | "demande" | "commande";
type Fenetre = Window & { gtag?: (...a: unknown[]) => void; mesures?: [Action, number?, string?][] };
const NOMS = { appel: "appel_telephone", demande: "generate_lead", commande: "purchase" };

/** `valeur` et `n` : le total et le numéro de la commande. Google ne compte jamais deux fois le même numéro. */
export function mesurer(quoi: Action, valeur?: number, n?: string) {
  const w = window as Fenetre;
  // Google n'est pas (encore) chargé : on garde, et ça part seulement si le visiteur accepte
  if (!w.gtag) return void (w.mesures ||= []).push([quoi, valeur, n]);
  const plus = { ...(valeur ? { value: valeur, currency: "EUR" } : {}), ...(n ? { transaction_id: n } : {}) };
  if (SITE.gaId) w.gtag("event", NOMS[quoi], { send_to: SITE.gaId, ...plus });
  const etiquette = SITE.ads[quoi];
  if (SITE.ads.id && etiquette) w.gtag("event", "conversion", { send_to: `${SITE.ads.id}/${etiquette}`, ...plus });
}
/** Google vient d'être chargé : ce qui attendait part. */
export function rattraper() {
  const w = window as Fenetre,
    l = w.mesures || [];
  w.mesures = [];
  l.forEach((x) => mesurer(...x));
}
