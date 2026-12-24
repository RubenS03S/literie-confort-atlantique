// Le produit s'envole vers le panier, puis le panier « encaisse » le choc.
export function voler(source: Element | null | undefined): Promise<void> {
  const cible = document.querySelector(".b-panier"),
    img = source && (source.matches("img") ? source : source.querySelector("img"));
  if (!img || !cible || matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve();
  const a = img.getBoundingClientRect(),
    b = cible.getBoundingClientRect();
  if (!a.width || a.bottom < 0 || a.top > innerHeight) return Promise.resolve();
  const c = img.cloneNode() as HTMLImageElement;
  c.className = "vole";
  c.removeAttribute("alt");
  c.ariaHidden = "true";
  Object.assign(c.style, {
    left: a.left + "px",
    top: a.top + "px",
    width: a.width + "px",
    height: a.height + "px",
    objectFit: getComputedStyle(img).objectFit,
  });
  document.body.append(c);
  const dx = b.left + b.width / 2 - a.left - a.width / 2,
    dy = b.top + b.height / 2 - a.top - a.height / 2,
    s = 40 / a.width;
  const an = c.animate(
    [
      { transform: "none", opacity: 1 },
      { transform: `translate(${dx * 0.35}px, ${dy * 0.35 - 90}px) scale(.62) rotate(-7deg)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(5deg)`, opacity: 0.85 },
    ],
    { duration: 720, easing: "cubic-bezier(.5,.05,.3,1)" },
  );
  return an.finished
    .catch(() => {})
    .then(() => {
      c.remove();
      cible.animate([{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }], { duration: 320, easing: "ease-out" });
    });
}

/** Même vol, à partir de la photo du lit composé : elle part du milieu du cadre. */
export async function volerPhoto(src: string | undefined, depuis?: DOMRect) {
  if (!src || !depuis) return;
  const i = new Image();
  i.src = src;
  i.alt = "";
  i.className = "cl-vol";
  Object.assign(i.style, { left: depuis.left + depuis.width * 0.5 - 120 + "px", top: depuis.top + depuis.height * 0.5 - 80 + "px" });
  document.body.append(i);
  const v = voler(i);
  i.remove();
  await v;
}
