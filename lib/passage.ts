// D'une page à l'autre, la vague du logo monte et cache l'écran, la page change dessous, puis la vague redescend et la découvre.
// La vague est dans components/Maree.tsx, ses couleurs et ses tailles dans app/passage.css.
// Rien que des déplacements : c'est la même chose sur tous les téléphones. Pas de « view transition » du navigateur ici :
// sur iPhone, dans une page ouverte par une application, l'écran restait noir.
let enCours = false;
const attendre = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const auPlus = (p: Promise<unknown>, ms: number) => Promise.race([p.catch(() => {}), attendre(ms)]);
const calme = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** la grande photo de la nouvelle page : la vague ne redescend que quand elle est prête à être vue */
const photoPrete = async () => {
  const i = document.querySelector<HTMLImageElement>("[data-arrivee] img, main img:not([loading='lazy'])");
  await i?.decode?.();
};

/** Change de page sous la vague. `changer` rend la main quand la nouvelle page est affichée. */
export async function passer(changer: () => void | Promise<void>) {
  const m = document.getElementById("maree");
  if (!m || !("animate" in m) || enCours || calme()) return void changer();
  enCours = true;
  // trois feuilles l'une derrière l'autre : l'or ouvre la marche, puis le blanc, puis le bleu
  const feuilles = [...m.children] as HTMLElement[];
  const bouger = (de: string, a: string, duree: number, courbe: string, retards: number[]) =>
    feuilles.map((f, i) => f.animate({ transform: [de, a] }, { duration: duree, delay: retards[i], easing: courbe, fill: "both" }));
  const BAS = "translate3d(0, 100%, 0)",
    HAUT = "translate3d(0, 0, 0)";
  let a: Animation[] = [];
  try {
    m.classList.add("la");
    m.showPopover?.(); // au-dessus de tout, même d'un panier ouvert
    a = bouger(BAS, HAUT, 300, "cubic-bezier(0.4, 0, 0.3, 1)", [0, 26, 40]);
    await auPlus(Promise.all(a.map((x) => x.finished)), 420);
    await auPlus(Promise.resolve(changer()), 5000);
    await auPlus(photoPrete(), 500);
    const avant = a;
    a = bouger(HAUT, BAS, 420, "cubic-bezier(0.55, 0, 0.25, 1)", [64, 26, 0]);
    avant.forEach((x) => x.cancel());
    await auPlus(Promise.all(a.map((x) => x.finished)), 620);
  } finally {
    m.classList.remove("la");
    m.hidePopover?.();
    a.forEach((x) => x.cancel());
    enCours = false;
  }
}

/** Le même changement en simple fondu, d'un écran à l'autre d'une même page (les étapes de la commande). */
export async function fondre(quoi: HTMLElement | null, changer: () => void) {
  if (!quoi?.animate || calme()) return changer();
  const s = quoi.animate({ opacity: [1, 0] }, { duration: 110, easing: "ease-in", fill: "forwards" });
  await auPlus(s.finished, 200);
  changer();
  quoi.animate({ opacity: [0, 1] }, { duration: 240, easing: "ease-out" });
  s.cancel();
}
