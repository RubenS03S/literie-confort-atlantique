"use client";
// Rouvre le choix des cookies. Sert dans le pied de page et sur la page Cookies.
export default function GererCookies({ bouton }: { bouton?: boolean }) {
  return (
    <button type="button" className={bouton ? "bouton" : "lien"} onClick={() => window.dispatchEvent(new Event("ouvrir-cookies"))}>
      Gérer les cookies
    </button>
  );
}
