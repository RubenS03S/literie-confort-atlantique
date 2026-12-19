"use client";
export default function GererCookies() {
  return (
    <button type="button" className="lien-bouton" onClick={() => window.dispatchEvent(new Event("ouvrir-cookies"))}>
      Gérer les cookies
    </button>
  );
}
