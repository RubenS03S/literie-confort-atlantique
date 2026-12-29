// Avant chaque fabrication du site : recopie les réglages de la boutique (prix, épuisés, message, horaires) dans data/reglages.json.
// Sur GitHub, si on n'arrive pas à les lire, on s'arrête : le site en ligne reste comme il est, plutôt que de revenir aux anciens prix.
// Sur un ordinateur, on garde le fichier tel quel.
import fs from "node:fs";
const SOURCE = process.env.REGLAGES_URL || "https://literie-confort-atlantique.pages.dev/api/reglages";
const strict = !!process.env.CI || !!process.env.REGLAGES_URL;
// un changement met jusqu'à une minute à être visible partout chez Cloudflare : on attend celui qui a lancé la fabrication
const attendu = process.env.REGLAGES_ATTENDUS || "";
let derniere;
for (let i = 0; i < (attendu ? 14 : strict ? 4 : 1); i++) {
  if (i) await new Promise((r) => setTimeout(r, attendu ? 10000 : 5000));
  try {
    const r = await fetch(SOURCE, { signal: AbortSignal.timeout(strict ? 15000 : 4000) });
    if (r.status === 404) {
      console.log("Réglages de la boutique : pas encore de page pour les lire, on garde ceux du dépôt.");
      process.exit(0);
    }
    const { reglages } = r.ok ? await r.json() : {};
    if (!reglages || typeof reglages !== "object") throw new Error("réponse " + r.status);
    if ((reglages.v || "") < attendu) throw new Error("le changement du " + attendu + " n'est pas encore visible");
    fs.writeFileSync("data/reglages.json", JSON.stringify(reglages, null, 2) + "\n");
    console.log("Réglages de la boutique : " + (reglages.v ? "du " + reglages.v : "aucun changement de sa part"));
    process.exit(0);
  } catch (e) {
    derniere = e;
  }
}
if (strict) throw derniere;
console.log("Réglages de la boutique : pas lus ici, on garde ceux du dépôt.");
