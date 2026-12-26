// Ce que partagent les écrans de la page de la boutique : parler au serveur, le haut en vague, la photo d'un article, le bouton qui demande « sûr ? ».
import { useState } from "react";
import { ArrowLeft, Phone } from "@phosphor-icons/react/dist/ssr";
import { ARTICLES } from "@/data/vitrine";
import { DEMO } from "@/lib/commander";
import type { Rep } from "@/lib/gestion-essai";
import { fr } from "@/lib/typo";
import Vague from "../Vague";

export type Api = (corps?: Record<string, unknown>, q?: string) => Promise<Rep>;
export const vraie: Api = async (corps, q = "") => {
  if (DEMO) return (window as unknown as { __gestion: (c?: Record<string, unknown>, q?: string) => Rep }).__gestion(corps, q);
  try {
    const r = await fetch(
      "/api/gestion" + q,
      corps ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corps) } : undefined,
    );
    return await r.json();
  } catch {
    return { erreur: "reseau" };
  }
};
/** À l'essai, tout reste dans le téléphone. */
export const essai: Api = async (corps, q) => {
  await new Promise((r) => setTimeout(r, 250));
  return (await import("@/lib/gestion-essai")).pourDeFaux(corps, q);
};
export const ERR: Record<string, string> = {
  code: "Ce n'est pas le bon code. Regardez le dernier e-mail reçu.",
  mdp: "Ce n'est pas le bon mot de passe.",
  attendre: "Trop d'essais. Attendez un quart d'heure.",
  lien: "Ce lien ne marche plus. Demandez un code.",
  mail: "L'e-mail n'est pas parti. Réessayez dans une minute.",
  ferme: "La page n'est pas encore branchée.",
  reseau: "Pas de connexion. Réessayez.",
};
export const lire = (cle: string) => {
  try {
    return localStorage.getItem(cle) || "";
  } catch {
    return "";
  }
};
export const garder = (cle: string, v: string) => {
  try {
    if (v) localStorage.setItem(cle, v);
    else localStorage.removeItem(cle);
  } catch {}
};
export const prenom = (nom: string) => nom.trim().split(/\s+/)[0];
export const lienTel = (t: string) => `tel:${t.replace(/[^\d+]/g, "")}`;
export const carte = (lieux: string[]) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(lieux[lieux.length - 1])}${lieux.length > 1 ? `&waypoints=${encodeURIComponent(lieux.slice(0, -1).join("|"))}` : ""}`;
export const imageDe = (slug?: string) => `/rayon/c/${ARTICLES.find((a) => a.slug === slug)?.img || "lit"}.webp`;
export const Photo = ({ slug }: { slug?: string }) => <img className="pa-photo" src={imageDe(slug)} alt="" width={72} height={72} />;

export function Haut({ titre, sous, retour }: { titre: string; sous?: string; retour?: () => void }) {
  return (
    <header className={"pa-haut" + (retour ? " court" : "")}>
      {!retour && <img className="pa-logo" src="/logo-320.webp" alt="Literie Confort Atlantique" width={320} height={156} />}
      <div className="pa-bleu avec-vague">
        <Vague />
        {retour && (
          <button type="button" className="pa-retour" onClick={retour}>
            <ArrowLeft size={22} weight="bold" aria-hidden /> Retour
          </button>
        )}
        <h1>{fr(titre)}</h1>
        {sous && <p>{fr(sous)}</p>}
      </div>
    </header>
  );
}
export const Appeler = ({ tel, children }: { tel: string; children: React.ReactNode }) => (
  <a className="pa-b or" href={lienTel(tel)}>
    <Phone size={22} weight="fill" aria-hidden /> {children}
  </a>
);
/** Un bouton qui demande une fois avant d'agir : on ne se trompe pas avec le pouce. */
export function Sur({ children, oui, faire, classe = "", att }: { children: React.ReactNode; oui: string; faire: () => void; classe?: string; att: boolean }) {
  const [demande, setDemande] = useState(false);
  return demande ? (
    <div className="pa-sur" role="group" aria-label="Confirmer">
      <button
        type="button"
        className="pa-b bleu"
        disabled={att}
        autoFocus
        onClick={() => {
          setDemande(false);
          faire();
        }}
      >
        {fr(oui)}
      </button>
      <button type="button" className="pa-b" onClick={() => setDemande(false)}>
        Non
      </button>
    </div>
  ) : (
    <button type="button" className={"pa-b " + classe} disabled={att} onClick={() => setDemande(true)}>
      {children}
    </button>
  );
}
