// Ouvre une fenêtre (menu, panier, feuille du bas). C'est elle qui prend le focus, pas son premier bouton :
// sinon Safari l'entoure de bleu à l'ouverture. Au clavier, la touche Tab va ensuite au premier bouton, comme d'habitude.
export function ouvrirFenetre(d: HTMLDialogElement | null) {
  if (!d || d.open) return;
  d.tabIndex = -1;
  d.showModal();
  d.focus({ preventScroll: true });
}
