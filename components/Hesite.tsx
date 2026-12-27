"use client";
// « Vous hésitez ? » Trois questions, et on montre le bon matelas avec son prix. Les règles sont dans lib/conseil.ts.
// Une petite carte le propose une seule fois, au bout de quarante secondes passées à regarder les matelas. Elle ne vient pas si le panier est déjà rempli,
// si une fenêtre est ouverte ou si on est en train d'écrire. Le même outil s'ouvre avec le grand bloc (BlocHesite), sur l'accueil et la page des matelas.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, CaretRight, Phone, X } from "@phosphor-icons/react/dist/ssr";
import { euros } from "@/data/catalogue";
import { SITE } from "@/data/site";
import { articleDe } from "@/data/vitrine";
import { ouvrirFenetre } from "@/lib/fenetre";
import { budgets, conseil, GOUTS, LITS, type Gout } from "@/lib/conseil";
import { fr } from "@/lib/typo";
import { usePanier } from "./boutique/Panier";
import Vignette from "./Vignette";

const CLE = "lca-hesite";
const OU = /^\/($|matelas|produit\/matelas|comment-choisir)/;
const APRES = 40; // secondes
export const hesiter = (dim?: string) => dispatchEvent(new CustomEvent("hesiter", { detail: dim }));

/** Le grand bloc, au-dessus des matelas : la première question est déjà là. On touche son lit, la feuille s'ouvre sur la deuxième. */
export function BlocHesite() {
  return (
    <section className="bloc-hes" aria-labelledby="bloc-hes-titre">
      <div className="bloc-hes-pile" aria-hidden="true">
        {["luxe", "latex", "mousse"].map((n) => (
          <img key={n} src={`/vitrine/m/${n}.webp`} alt="" loading="lazy" decoding="async" />
        ))}
      </div>
      <div>
        <h2 id="bloc-hes-titre">{fr("Vous hésitez ?")}</h2>
        <p>{fr("Trois questions, et on vous montre le bon matelas. D'abord, c'est pour quel lit ?")}</p>
        <ul>
          {LITS.map((x) => (
            <li key={x.v}>
              <button type="button" onClick={() => hesiter(x.v)} aria-haspopup="dialog">
                <strong>{x.t}</strong>
                <small>{x.v}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Hesite() {
  const ici = usePathname();
  const { nombre, ajouter } = usePanier();
  const d = useRef<HTMLDialogElement>(null),
    tete = useRef<HTMLHeadingElement>(null),
    temps = useRef(0);
  const [la, setLa] = useState(false),
    [et, setEt] = useState(0),
    [dim, setDim] = useState(""),
    [gout, setGout] = useState<Gout | "">(""),
    [gamme, setGamme] = useState(0);

  const vu = () => {
    setLa(false);
    try {
      localStorage.setItem(CLE, "1");
    } catch {
      /* navigation privée */
    }
  };
  useEffect(() => {
    const f = (e: Event) => {
      const lit = e instanceof CustomEvent && typeof e.detail === "string" ? e.detail : "";
      vu();
      setDim(lit);
      setGout("");
      setEt(lit ? 1 : 0);
      ouvrirFenetre(d.current);
    };
    addEventListener("hesiter", f);
    return () => removeEventListener("hesiter", f);
  }, []);
  // les secondes ne comptent que sur les pages des matelas, quand l'onglet est regardé
  useEffect(() => {
    if (!OU.test(ici) || nombre) return setLa(false);
    try {
      if (localStorage.getItem(CLE)) return;
    } catch {
      return;
    }
    const t = setInterval(() => {
      if (document.hidden) return;
      temps.current++;
      if (temps.current < APRES || document.querySelector("dialog[open], .cookies.la, :is(input, textarea, select):focus") || scrollY < 300) return;
      const b = document.querySelector(".bloc-hes")?.getBoundingClientRect();
      if (b && b.top < innerHeight && b.bottom > 0) return; // le grand bloc est déjà sous les yeux
      clearInterval(t);
      setLa(true);
    }, 1000);
    return () => clearInterval(t);
  }, [ici, nombre]);

  const va = (k: number) => {
    setEt(k);
    setTimeout(() => tete.current?.focus({ preventScroll: true }));
  };
  const fermer = () => d.current?.close();
  const r = et === 3 && dim && gout ? conseil(dim, gout, gamme) : null;
  const lien = (slug: string) => `/produit/${slug}?taille=${encodeURIComponent(dim)}`;
  return (
    <>
      <aside className={"hesite" + (la ? " la" : "")} inert={!la} aria-label="Aide pour choisir">
        <button type="button" className="hesite-oui" onClick={() => hesiter()} aria-haspopup="dialog">
          <Vignette slug="matelas-confort-25-cm" />
          <span>
            <strong>{fr("Vous hésitez ?")}</strong>3 questions, et on vous montre le bon matelas.
          </span>
        </button>
        <button type="button" className="hesite-non" onClick={vu} aria-label="Non merci">
          <X size={18} aria-hidden />
        </button>
      </aside>
      <dialog ref={d} className="feuille hes" aria-labelledby="hes-titre" onClick={(e) => e.target === d.current && fermer()}>
        <div className="feuille-in">
          <header>
            {et > 0 && (
              <button type="button" className="rond" onClick={() => va(et - 1)} aria-label="Question d'avant">
                <ArrowLeft size={22} aria-hidden />
              </button>
            )}
            <h2 id="hes-titre" ref={tete} tabIndex={-1}>
              {fr(["C'est pour quel lit ?", "Vous l'aimez comment ?", "Quel budget ?", "On vous conseille celui-ci"][et])}
            </h2>
            <button type="button" className="rond" onClick={fermer} aria-label="Fermer">
              <X size={22} aria-hidden />
            </button>
          </header>
          <div className="hes-pas" role="img" aria-label={et < 3 ? `Question ${et + 1} sur 3` : "Terminé"}>
            {[0, 1, 2].map((k) => (
              <i key={k} className={k < et ? "fait" : k === et ? "la" : ""} />
            ))}
          </div>
          {!r ? (
            <ul className="hes-choix" key={et}>
              {(et === 0
                ? LITS.map((x) => ({ t: x.t, d: `${x.v} cm`, on: dim === x.v, f: () => setDim(x.v) }))
                : et === 1
                  ? GOUTS.map((x) => ({ t: x.t, d: x.d, on: gout === x.v, f: () => setGout(x.v) }))
                  : budgets(dim).map((x) => ({ t: x.t, d: x.d, on: false, f: () => setGamme(x.v) }))
              ).map((x) => (
                <li key={x.t}>
                  <button
                    type="button"
                    aria-pressed={x.on}
                    onClick={() => {
                      x.f();
                      va(et + 1);
                    }}
                  >
                    <span>
                      <strong>{fr(x.t)}</strong>
                      <small>{fr(x.d)}</small>
                    </span>
                    <CaretRight size={18} weight="bold" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="hes-fin">
              <Link href={lien(r.choix.slug)} onClick={fermer} className="hes-un">
                <Vignette slug={r.choix.slug} />
                <strong>{fr(articleDe(r.choix.slug).nom)}</strong>
              </Link>
              <p>{fr(r.choix.pourquoi)}</p>
              <p className="hes-prix">
                <strong>{r.choix.prix !== null ? euros(r.choix.prix) : "Prix sur demande"}</strong> <span>{fr(`en ${dim} cm, livré et installé`)}</span>
              </p>
              <div className="hes-b">
                {r.choix.prix !== null && (
                  <button
                    type="button"
                    className="bouton bouton-or"
                    onClick={() => {
                      fermer();
                      ajouter([{ slug: r.choix.slug, dim, qte: 1 }]);
                    }}
                  >
                    Ajouter au panier
                  </button>
                )}
                <Link className="bouton bouton-ligne" href={lien(r.choix.slug)} onClick={fermer}>
                  Voir le matelas
                </Link>
              </div>
              {r.autre && (
                <Link href={lien(r.autre.slug)} onClick={fermer} className="hes-deux">
                  <Vignette slug={r.autre.slug} />
                  <span>
                    <small>À regarder aussi</small>
                    <strong>{fr(articleDe(r.autre.slug).nom)}</strong>
                  </span>
                  <b>{euros(r.autre.prix!)}</b>
                </Link>
              )}
              <p className="hes-tel">
                {fr("Encore un doute ?")}{" "}
                <a href={`tel:${SITE.telephoneLien}`}>
                  <Phone size={17} weight="fill" aria-hidden /> {SITE.telephone}
                </a>
              </p>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
