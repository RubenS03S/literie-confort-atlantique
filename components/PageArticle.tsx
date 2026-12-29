"use client";
// La page d'un article, dans sa couleur : l'achat en haut, ses vraies mesures, ses photos de près, ce qui n'appartient qu'à lui,
// ses détails, ses questions, et ce qui va avec. Les textes sont dans data/pages-articles.ts, les photos dans data/images.ts.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { garantieDe, type Produit } from "@/data/catalogue";
import { AVEC, CATEGORIES, FAUTEUILS, VUES } from "@/data/images";
import { PAGES, type PageArticle as Page, type Trait } from "@/data/pages-articles";
import { SITE } from "@/data/site";
import { articleDe, imagesDe, type Article } from "@/data/vitrine";
import { ajour, TAILLES_LIT } from "@/lib/boutique";
import { enImages } from "@/lib/lits";
import { fr } from "@/lib/typo";
import Avantages from "./Avantages";
import FauteuilPositions from "./FauteuilPositions";
import Fiche from "./Fiche";
import Grille from "./Grille";
import LitEnDirect from "./LitEnDirect";
import { useDimension } from "./MaTaille";
import Questions from "./Questions";
import Titre from "./Titre";
import { FilAriane } from "./ui";
import Vague from "./Vague";

export default function PageArticle({ p: dHier }: { p: Produit }) {
  const p = ajour(dHier);
  const d = useDimension(p);
  const a = articleDe(p.slug);
  const c = PAGES[p.slug];
  const r = CATEGORIES.find((x) => x.slug === p.rayon)!;
  const fauteuil = FAUTEUILS[p.slug];
  const auLit = p.tailles.some((t) => TAILLES_LIT.some((x) => x.dim === t.dimensions));
  return (
    <>
      <Fiche
        p={p}
        d={d}
        fil={
          <FilAriane
            items={[
              { nom: r.nom, url: `/${r.slug}` },
              { nom: a.nom, url: `/produit/${p.slug}` },
            ]}
          />
        }
      />
      <Mesures a={a} c={c} dim={d.dim} />
      <DePres p={p} />
      {fauteuil ? (
        <FauteuilPositions modele={fauteuil.modele as "paris" | "bordeaux"} />
      ) : (
        <section className="bloc propre" aria-labelledby="propre-titre">
          <div className={"in propre-in" + (c.propre.img || auLit ? "" : " seul")}>
            <div>
              <Titre id="propre-titre">{fr(c.propre.titre)}</Titre>
              <p className="propre-texte">{fr(c.propre.texte)}</p>
              {c.propre.lignes && (
                <dl className="propre-lignes">
                  {c.propre.lignes.map(([q, x]) => (
                    <div key={q}>
                      <dt>{q}</dt>
                      <dd>{fr(x)}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {auLit && !c.propre.img && <Tailles p={p} d={d} />}
            </div>
            {c.propre.img ? (
              <span className={`propre-img ${a.monde}`}>
                <img
                  src={c.propre.img.petite}
                  srcSet={`${c.propre.img.petite} 560w, ${c.propre.img.src} ${c.propre.img.l}w`}
                  sizes="(max-width: 899px) 100vw, 640px"
                  alt={c.propre.img.alt}
                  width={c.propre.img.l}
                  height={c.propre.img.h}
                  loading="lazy"
                />
                {c.propre.img.dit && <small>{fr(c.propre.img.dit)}</small>}
              </span>
            ) : (
              auLit && (
                <div className="propre-lit">
                  <LitEnDirect p={p} dim={d.dim} alt={a.nom} />
                </div>
              )
            )}
          </div>
        </section>
      )}
      <section className="bloc savoir" aria-labelledby="savoir-titre">
        <div className="in">
          <Titre id="savoir-titre">Tout savoir</Titre>
          <div className="savoir-in">
            <div>
              {p.description.map((x) => (
                <p key={x.slice(0, 30)}>{fr(x)}</p>
              ))}
              <p>
                <Link href="/livraison-installation-gratuite">Comment se passe la livraison</Link>
              </p>
            </div>
            <ul>
              {p.caracteristiques.map((x) => (
                <li key={x}>
                  <Check size={18} weight="bold" aria-hidden />
                  {fr(x)}
                </li>
              ))}
              {garantieDe(p) && (
                <li>
                  <Check size={18} weight="bold" aria-hidden />
                  {garantieDe(p)}
                </li>
              )}
              <li>
                <Check size={18} weight="bold" aria-hidden />
                <span>
                  Garantie légale de 2 ans : <Link href="/garantie-legale">la notice officielle</Link>
                </span>
              </li>
              {SITE.tvaNonApplicable && <li className="sans">TVA non applicable, article 293 B du CGI</li>}
            </ul>
          </div>
        </div>
      </section>
      <Avantages codePostal={false} fauteuil={!!fauteuil} />
      <Questions faq={c.faq} />
      <Grille titre={fauteuil ? "L'autre modèle" : "Pour aller avec"} produits={AVEC[p.slug]} litComplet={!fauteuil} vague />
    </>
  );
}

/** Les tailles, une deuxième fois, à côté du lit qui grandit : le choix est le même qu'en haut de la page. */
function Tailles({ p, d }: { p: Produit; d: ReturnType<typeof useDimension> }) {
  return (
    <div className="propre-tailles" role="group" aria-label="Voir le lit dans une autre taille">
      {p.tailles
        .filter((t) => enImages(p.slug, t.dimensions) && TAILLES_LIT.some((x) => x.dim === t.dimensions))
        .map((t) => (
          <button key={t.dimensions} type="button" aria-pressed={d.dim === t.dimensions} onClick={() => d.prendre(t.dimensions)}>
            {t.dimensions}
          </button>
        ))}
    </div>
  );
}

/** La bande de couleur : la photo détourée avec ses vraies mesures, et quatre choses à savoir. Les traits se tracent une fois, quand elle arrive. */
function Mesures({ a, c, dim }: { a: Article; c: Page; dim: string }) {
  const boite = useRef<HTMLElement>(null);
  const [vu, setVu] = useState(true);
  useEffect(() => {
    const b = boite.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || b.getBoundingClientRect().top < innerHeight * 0.8) return;
    setVu(false);
    const o = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setVu(true);
        o.disconnect();
      },
      { threshold: 0.35 },
    );
    o.observe(b);
    return () => o.disconnect();
  }, []);
  const { cadre, pres, traits, texte } = c.mesure;
  const f = FAUTEUILS[a.slug];
  const vue = f && Object.entries(f.vues)[0];
  const nom = vue && `${f.modele}-${vue[0].toLowerCase()}-assis.webp`;
  const [L, H] = vue ? [vue[1].l, vue[1].h] : [a.l, a.h];
  const [large, long] = dim.split(/\D+/);
  const dit = (t: Trait) => (t.dit === "largeur" ? `${large} cm` : t.dit === "longueur" ? `${long} cm` : t.dit);
  const [x, y, l, h] = cadre,
    [px, py, pl, ph] = pres || cadre;
  return (
    <section ref={boite} className={`mesures avec-vague ${a.monde}` + (vu ? " vu" : "") + (pres ? " de-pres" : "")} aria-labelledby="mesures-titre">
      <Vague haut sens={-1} />
      <div className="in mesures-in">
        <div
          className="mesures-photo"
          style={{ "--x1": px, "--y1": py, "--l1": pl, "--h1": ph, "--x2": x, "--y2": y, "--l2": l, "--h2": h, "--L": L, "--H": H } as React.CSSProperties}
        >
          <div>
            <img
              src={vue ? `/fauteuils/m/${nom}` : `/vitrine/m/${a.img}.webp`}
              srcSet={vue ? `/fauteuils/m/${nom} 1000w, /fauteuils/${nom} ${L}w` : imagesDe(a)}
              sizes={`(max-width: 899px) ${Math.round((L / pl) * 100)}vw, 640px`}
              alt={`${a.nom} : ${traits.map(dit).join(", ")}`}
              width={L}
              height={H}
              loading="lazy"
            />
            <svg viewBox={`0 0 ${L} ${H}`} aria-hidden="true" focusable="false">
              {traits.map((t, i) => {
                // de petites barres au bout de la ligne, en travers
                const dx = t.a[0] - t.de[0],
                  dy = t.a[1] - t.de[1],
                  n = Math.hypot(dx, dy),
                  u = texte * 0.24,
                  bx = (-dy / n) * u,
                  by = (dx / n) * u;
                return (
                  <g key={i} className={t.large ? "large" : undefined} style={{ "--i": i } as React.CSSProperties}>
                    <path pathLength={1} d={`M${t.de.join(" ")}L${t.a.join(" ")}`} />
                    <path className="bout" d={[t.de, t.a].map(([X, Y]) => `M${X - bx} ${Y - by}L${X + bx} ${Y + by}`).join("")} />
                    <text x={t.ou[0]} y={t.ou[1]} textAnchor={t.cale || "middle"} fontSize={texte}>
                      {dit(t)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
        <div>
          <h2 id="mesures-titre">{fr(c.titre)}</h2>
          <dl>
            {c.faits.map((x) => (
              <div key={x.gros}>
                <dt>{x.gros}</dt>
                <dd>{fr(x.petit)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <Vague bas />
    </section>
  );
}

/** Les vraies photos, en grand puis par deux. Un fauteuil en a dix : elles se suivent. */
function DePres({ p }: { p: Produit }) {
  const vues = VUES[p.slug];
  if (vues.some((v) => v.calculee)) return null; // pas de vraie photo : on ne met pas cette partie
  return (
    <section className={"pres" + (vues.length > 3 ? " beaucoup" : vues.length < 3 ? " deux" : "")} aria-labelledby="pres-titre">
      <div className="in">
        <Titre id="pres-titre">De près</Titre>
        <ul>
          {vues.map((v) => (
            <li key={v.src}>
              <figure>
                <span>
                  <img
                    src={v.petite}
                    srcSet={`${v.petite} 800w, ${v.src} ${v.l}w`}
                    sizes="(max-width: 899px) 94vw, 600px"
                    alt={v.alt}
                    width={v.l}
                    height={v.h}
                    loading="lazy"
                  />
                </span>
                <figcaption>{fr(v.dit)}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
