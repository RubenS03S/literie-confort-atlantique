// Les photos arrivent avant le doigt : dès que le premier écran est affiché, celles du reste de la page se chargent toutes seules,
// dans l'ordre où on les verra, trois à la fois. Sans ça, elles ne partent que quand on arrive dessus, et on les voit apparaître en retard.
const FINI = "photos-pretes";
let pretes = false;

/** Charge d'avance les photos de `racine`. Rend de quoi s'arrêter (on a changé de page). */
export function prendreDeLAvance(racine: ParentNode) {
  pretes = false;
  const fini = () => {
    pretes = true;
    window.dispatchEvent(new Event(FINI));
  };
  const c = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (c?.saveData || /2g/.test(c?.effectiveType || "")) {
    fini(); // le client économise ses données : chaque photo attend son tour
    return () => {};
  }
  let arret = false,
    enRoute = 3;
  const photos = [...racine.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')].filter((i) => !i.closest("dialog, details:not([open])"));
  const suivante = async () => {
    while (!arret && photos.length) {
      const i = photos.shift()!;
      if (!i.isConnected || !i.getClientRects().length) continue;
      i.loading = "eager";
      await i.decode().catch(() => {});
    }
    if (!--enRoute && !arret) fini();
  };
  for (let k = 0; k < 3; k++) suivante();
  return () => {
    arret = true;
  };
}

/** Pour ce qui n'est pas encore à l'écran (une autre couleur, une autre taille) : après les photos de la page. */
export function apresLesPhotos(f: () => void) {
  if (pretes) {
    f();
    return () => {};
  }
  const t = setTimeout(va, 6000); // réseau très lent : on n'attend pas toujours
  function va() {
    clearTimeout(t);
    window.removeEventListener(FINI, va);
    f();
  }
  window.addEventListener(FINI, va);
  return () => {
    clearTimeout(t);
    window.removeEventListener(FINI, va);
  };
}
