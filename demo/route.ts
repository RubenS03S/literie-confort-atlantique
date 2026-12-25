// Quelle page est ouverte dans la maquette. On la garde en mémoire, sans toucher à l'adresse :
// dans l'application Claude sur iPhone, changer l'adresse d'une page à l'autre pouvait laisser un écran noir.
const depart = () => location.hash.slice(1) || "accueil";
let h = depart();
const evenement = "page-ouverte";
/** seule dans son onglet : la touche Retour du navigateur marche. Dans le cadre d'une application, on n'y touche pas. */
const seule = window === window.parent;

export const route = () => h;
export const quandLaPageChange = (f: () => void) => {
  window.addEventListener(evenement, f);
  return () => window.removeEventListener(evenement, f);
};
export function ouvrir(page: string) {
  h = page;
  if (seule)
    try {
      history.pushState({ page }, "");
    } catch {}
  window.dispatchEvent(new Event(evenement));
}
if (seule)
  window.addEventListener("popstate", (e) => {
    if (e.state?.etape) return; // une étape de la commande : la page ne change pas
    h = e.state?.page || depart();
    window.dispatchEvent(new Event(evenement));
  });
