"use client";
// La recherche : une feuille avec un champ, les réponses arrivent pendant qu'on écrit. Tout se passe dans le navigateur, rien n'est envoyé.
// La loupe est dans l'en-tête sur ordinateur ; au téléphone, le champ est en haut du menu et du catalogue.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CaretRight, MagnifyingGlass, Phone, X } from "@phosphor-icons/react/dist/ssr";
import { ENSEMBLE, euros, PRODUITS, vedette } from "@/data/catalogue";
import { SITE } from "@/data/site";
import { ouvrirFenetre } from "@/lib/fenetre";
import { fr } from "@/lib/typo";
import { chercher, type Fiche, type Trouve } from "@/lib/recherche";

const IDEES = ["Matelas 140 × 190", "Mal de dos", "Sommier", "Fauteuil releveur", "Suivre ma commande"];
const ouvrir = () => dispatchEvent(new Event("chercher"));
/** le fichier de la recherche est fabriqué d'avance : on y remet les prix du moment */
const duMoment = (f: Fiche): Fiche[] => {
  if (f.u === "/#offre") return vedette(ENSEMBLE) ? [f] : [];
  const p = f.i && PRODUITS.find((x) => f.u === `/produit/${x.slug}`);
  if (!p) return [f];
  const v = vedette(p);
  return [{ ...f, p: v?.prix ?? null, v: v?.dimensions, x: p.tailles.map((t) => [t.dimensions, t.prix]), e: p.epuise }];
};
let fiches: Promise<Fiche[]> | null = null;
const charger = () =>
  (fiches ??= fetch("/recherche.json")
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((l: Fiche[]) => l.flatMap(duMoment))
    .catch(() => {
      fiches = null; // on réessaiera à la prochaine lettre
      return [];
    }));

export const Loupe = () => (
  <button type="button" className="entete-loupe" onClick={ouvrir} aria-haspopup="dialog" aria-label="Chercher sur le site">
    <MagnifyingGlass size={24} aria-hidden />
  </button>
);
/** un bouton qui ressemble à un champ : au téléphone, on comprend tout de suite */
export const ChampRecherche = ({ avant }: { avant?: () => void }) => (
  <button
    type="button"
    className="champ-loupe"
    aria-haspopup="dialog"
    onClick={() => {
      ouvrir();
      avant?.();
    }}
  >
    <MagnifyingGlass size={22} aria-hidden /> Que cherchez-vous ?
  </button>
);

const adresse = (f: Trouve) => f.u + (f.taille ? `?taille=${encodeURIComponent(f.taille)}` : "");
const prix = (f: Trouve) => (f.taille ? f.x!.find(([d]) => d === f.taille)![1] : f.p);

export default function Recherche() {
  const d = useRef<HTMLDialogElement>(null),
    champ = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState(""),
    [r, setR] = useState<Trouve[] | null>(null);
  const router = useRouter();
  useEffect(() => {
    const f = () => {
      charger();
      ouvrirFenetre(d.current);
      champ.current?.focus();
      champ.current?.select();
    };
    addEventListener("chercher", f);
    return () => removeEventListener("chercher", f);
  }, []);
  useEffect(() => {
    let vivant = true;
    if (q.trim().length < 2) setR(null);
    else charger().then((l) => vivant && l.length && setR(chercher(q, l)));
    return () => {
      vivant = false;
    };
  }, [q]);
  const fermer = () => d.current?.close();
  return (
    <dialog ref={d} className="feuille recherche" aria-label="Chercher sur le site" onClick={(e) => e.target === d.current && fermer()}>
      <div className="feuille-in">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            champ.current?.blur(); // au téléphone, le clavier se range et on voit toutes les réponses
            if (r?.length === 1) {
              fermer();
              router.push(adresse(r[0]));
            }
          }}
        >
          <MagnifyingGlass size={22} aria-hidden />
          <input
            ref={champ}
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            aria-label="Que cherchez-vous ?"
            placeholder="Que cherchez-vous ?"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button type="button" className="rond" onClick={fermer} aria-label="Fermer">
            <X size={22} aria-hidden />
          </button>
        </form>
        <div aria-live="polite">
          {!r ? (
            <div className="rech-idees">
              {IDEES.map((x) => (
                <button key={x} type="button" onClick={() => setQ(x)}>
                  {x}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  fermer();
                  dispatchEvent(new Event("hesiter"));
                }}
              >
                Quel matelas pour moi ?
              </button>
            </div>
          ) : r.length ? (
            <ul className="rech-liste">
              {r.map((f) => (
                <li key={f.u}>
                  <Link href={adresse(f)} onClick={fermer}>
                    {f.i && (
                      <span className={`petite-image ${f.m}`}>
                        <img src={`/vitrine/p/${f.i}.webp`} alt="" width={96} height={72} />
                      </span>
                    )}
                    <span className="rech-nom">
                      <strong>{fr(f.t)}</strong>
                      <small>{f.d}</small>
                    </span>
                    {f.i ? (
                      <span className="rech-prix">
                        {prix(f) != null ? <strong>{euros(prix(f)!)}</strong> : <small>{f.e ? "Épuisé" : "Prix sur demande"}</small>}
                        {prix(f) != null && /^\d/.test(f.taille || f.v || "") && <small>en {f.taille || f.v}</small>}
                      </span>
                    ) : (
                      <CaretRight size={18} weight="bold" aria-hidden />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rech-rien">
              On n'a rien trouvé avec ces mots. Appelez-nous, on vous aide.
              <a className="bouton bouton-or" href={`tel:${SITE.telephoneLien}`}>
                <Phone size={20} weight="fill" aria-hidden /> {SITE.telephone}
              </a>
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
}
