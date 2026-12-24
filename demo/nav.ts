export const requete = () => new URLSearchParams((window as any).__q || "");
export const ancre = () => String((window as any).__ancre || "");
export { aller } from "./link";
