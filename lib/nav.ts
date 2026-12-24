// Lecture des paramètres de l'adresse (?taille=140x190), côté navigateur uniquement.
export const requete = () => new URLSearchParams(typeof location === "undefined" ? "" : location.search);
/** Le mot après le # de l'adresse, au moment où la page s'ouvre. */
export const ancre = () => (typeof location === "undefined" ? "" : location.hash.slice(1));
/** Change de page. */
export const aller = (url: string) => location.assign(url);
