// Maquette seulement : la page de la boutique répond toute seule, avec la commande que le visiteur vient de passer.
import { derniere } from "../lib/commander";
import { pourDeFaux } from "../lib/gestion-essai";
(window as unknown as { __gestion: unknown }).__gestion = (corps?: Record<string, unknown>, q = "") => pourDeFaux(corps, q, derniere());
