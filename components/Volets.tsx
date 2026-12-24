"use client";
// Ouvre et ferme en douceur les volets <details> qu'on met dedans : la réponse se déplie, elle n'apparaît pas d'un coup.
// Chrome et Android le font déjà avec le CSS (globals.css, « les volets »). Ici, on le fait pour les autres, dont l'iPhone.
// Le contenu à déplier est l'élément qui suit <summary>. Sans JavaScript, ou si le visiteur a demandé moins d'animations, les volets marchent quand même.
export default function Volets({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={className}
      onClick={(e) => {
        const s = (e.target as Element).closest("summary");
        const c = s?.nextElementSibling as HTMLElement | null | undefined;
        if (!s || !c?.animate || CSS.supports("interpolate-size", "allow-keywords") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        e.preventDefault();
        const d = s.parentElement as HTMLDetailsElement;
        const ouvre = !d.open || "ferme" in d.dataset;
        const h0 = d.open ? c.getBoundingClientRect().height : 0;
        c.getAnimations().forEach((a) => a.cancel());
        if (ouvre) {
          d.open = true;
          delete d.dataset.ferme;
        } else d.dataset.ferme = "";
        const h = c.getBoundingClientRect().height;
        const a = c.animate([{ height: `${h0}px` }, { height: ouvre ? `${h}px` : "0px" }], {
          duration: ouvre ? 340 : 240,
          easing: "cubic-bezier(.3, 0, .15, 1)",
          fill: ouvre ? "none" : "forwards",
        });
        if (!ouvre)
          a.onfinish = () => {
            d.open = false;
            delete d.dataset.ferme;
            a.cancel();
          };
      }}
    >
      {children}
    </div>
  );
}
