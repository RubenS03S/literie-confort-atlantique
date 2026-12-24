/** Appelle f une seule fois, quand l'élément est assez visible, ou quand il remplit l'écran s'il est plus haut que lui (téléphone couché). */
export function quandVu(el: Element, part: number, f: () => void) {
  const o = new IntersectionObserver((L) => { const x = L[L.length - 1]; if (!x.isIntersecting) return; if (x.intersectionRatio < part && x.intersectionRect.height < 0.78 * (x.rootBounds?.height ?? innerHeight)) return; o.disconnect(); f(); }, { threshold: [0.15, 0.3, 0.45, 0.6, 0.7, 0.8, 0.9] });
  o.observe(el); return () => o.disconnect();
}
/** Un doigt qui glisse de côté, sans gêner le défilement de la page. Rend l'écart en pixels, puis `fin`. */
export function glisseur(debut: () => void, suit: (dx: number) => void, fin: () => void) {
  let d: { x: number; y: number; oui: boolean } | null = null;
  const lache = () => { if (d?.oui) fin(); d = null; };
  return {
    onPointerDown: (e: React.PointerEvent) => { if (e.button || (e.target as HTMLElement).closest("a,button,[role=slider]")) return; d = { x: e.clientX, y: e.clientY, oui: false }; },
    onPointerMove: (e: React.PointerEvent) => { if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.oui) { if (Math.abs(dx) < 7 || Math.abs(dx) < 1.3 * Math.abs(dy)) return; d.oui = true; d.x = e.clientX; debut(); return; } suit(dx); },
    onPointerUp: lache, onPointerCancel: lache, onPointerLeave: lache,
  };
}
