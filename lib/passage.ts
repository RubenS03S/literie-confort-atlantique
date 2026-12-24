// Les pages s'enchaînent sans coupure : la photo touchée grandit jusqu'à sa place dans la page suivante.
// Le navigateur fait tout (document.startViewTransition). S'il ne sait pas le faire, la page change normalement.
type Navigateur = Document & { startViewTransition?: (changer: () => Promise<void>) => { finished: Promise<void>; ready: Promise<void> } };
let enCours = false;

/** @param depuis le lien touché  @param changer change la page, et rend la main quand la nouvelle est affichée */
export function passer(depuis: Element | null, changer: () => void | Promise<void>) {
  const d = document as Navigateur;
  if (!d.startViewTransition || enCours || matchMedia("(prefers-reduced-motion: reduce)").matches) return void changer();
  const case_ = depuis?.closest("article, .vi"),
    photo = depuis?.closest<HTMLElement>("[data-photo]") || case_?.querySelector<HTMLElement>("[data-photo]");
  // une photo coupée par le haut ou le bas de l'écran ne grandit pas : elle surgirait de nulle part
  const b = photo?.getBoundingClientRect(),
    vue = b && b.top > 40 && b.bottom < innerHeight + b.height * 0.35;
  // la vague posée sur la photo passe d'une page à l'autre avec elle, et reste devant
  const vague = case_?.querySelector<SVGElement>(".affiche-vague, .fa-vague");
  enCours = true;
  if (photo && vue) photo.style.viewTransitionName = "photo";
  if (vague && vue) vague.style.viewTransitionName = "vague";
  const attente = new Promise<void>((r) => setTimeout(r, 900));
  let arrivee: HTMLElement | null = null;
  const t = d.startViewTransition(async () => {
    await Promise.race([changer(), attente]);
    if (photo) photo.style.viewTransitionName = "";
    if (vague) vague.style.viewTransitionName = "";
    arrivee = vue ? document.querySelector<HTMLElement>("[data-arrivee]") : null;
    if (arrivee) arrivee.style.viewTransitionName = "photo";
  });
  t.ready.catch(() => {}); // l'écran a tourné ou le clavier s'est fermé pendant le passage : la page change sans fondu
  t.finished.finally(() => {
    enCours = false;
    if (arrivee) arrivee.style.viewTransitionName = "";
  });
}
