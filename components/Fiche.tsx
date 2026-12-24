"use client";
// La page d'un produit : les photos qu'on fait glisser, la taille, le prix, le bouton. Les détails se déplient en dessous.
// Quand on touche une taille, la photo glisse jusqu'au lit en direct, et il prend cette taille.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUUpLeft, Recycle, Truck, Wrench } from "@phosphor-icons/react/dist/ssr";
import { euros, type Produit } from "@/data/catalogue";
import { AFFICHES, VUES } from "@/data/images";
import { SITE } from "@/data/site";
import { TAILLES_LIT, enCm } from "@/lib/boutique";
import { requete } from "@/lib/nav";
import { fr } from "@/lib/typo";
import Eco from "./boutique/Eco";
import { usePanier } from "./boutique/Panier";
import Prix from "./boutique/Prix";
import LitEnDirect from "./LitEnDirect";
import { useMaTaille } from "./MaTaille";
import Scene from "./Scene";
import Volets from "./Volets";

export default function Fiche({ p }: { p: Produit }) {
  const { ajouter } = usePanier();
  const { taille: maTaille, choisir } = useMaTaille();
  // la taille déjà donnée ailleurs sur le site, sinon la première
  const [dim, setDim] = useState(() => (p.tailles.find((x) => x.dimensions === maTaille) || p.tailles[0]).dimensions);
  const [vue, setVue] = useState(0);
  const [barre, setBarre] = useState(false);
  const decide = useRef(false); // la taille vient de l'adresse ou d'un appui : on ne la change plus tout seul
  const photos = useRef<HTMLUListElement>(null);
  const achat = useRef<HTMLDivElement>(null);

  const vues = VUES[p.slug] || [];
  const fauteuil = p.rayon === "fauteuils-releveurs";
  const unique = p.tailles.length === 1;
  const t = p.tailles.find((x) => x.dimensions === dim) || p.tailles[0];

  useEffect(() => {
    const existe = (x: string | null) => !!x && p.tailles.some((y) => y.dimensions === x);
    const demandee = requete().get("taille");
    if (decide.current) return;
    if (existe(demandee)) {
      decide.current = true;
      setDim(demandee!);
    } else if (existe(maTaille)) setDim(maTaille);
  }, [p, maTaille]);

  // la photo au milieu de l'écran est celle dont la vignette est entourée
  useEffect(() => {
    const piste = photos.current;
    if (!piste) return;
    const o = new IntersectionObserver((l) => l.forEach((e) => e.isIntersecting && setVue([...piste.children].indexOf(e.target))), {
      root: piste,
      threshold: 0.6,
    });
    [...piste.children].forEach((x) => o.observe(x));
    return () => o.disconnect();
  }, []);

  // la petite barre d'achat n'apparaît que quand le grand bouton est passé au-dessus de l'écran, et s'efface au pied de page
  useEffect(() => {
    const cible = achat.current;
    const pied = document.querySelector(".pied");
    let passe = false;
    let bas = false;
    const o = new IntersectionObserver(
      (l) => {
        for (const e of l) {
          if (e.target === cible) passe = !e.isIntersecting && e.boundingClientRect.top < 0;
          else bas = e.isIntersecting;
        }
        setBarre(passe && !bas);
      },
      { threshold: 0 },
    );
    if (cible) o.observe(cible);
    if (pied) o.observe(pied);
    return () => o.disconnect();
  }, []);

  const montrer = (i: number) =>
    photos.current?.scrollTo({ left: photos.current.clientWidth * i, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const prendre = (d: string) => {
    decide.current = true;
    setDim(d);
    if (TAILLES_LIT.some((x) => x.dim === d)) choisir(d);
    const i = vues.findIndex((v) => (fauteuil ? v.couleur === d : v.direct));
    if (i >= 0) montrer(i);
  };

  const bouton =
    t.prix !== null ? (
      <button type="button" className="bouton bouton-or" onClick={() => ajouter([{ slug: p.slug, dim, qte: 1 }])}>
        Ajouter au panier
      </button>
    ) : (
      <Link className="bouton bouton-or" href={`/commander?produit=${p.slug}&taille=${encodeURIComponent(dim)}`}>
        Demander le prix
      </Link>
    );

  return (
    <section className="fiche">
      <div className="in fiche-in">
        <div className="galerie">
          <ul ref={photos} tabIndex={0} aria-label={`Photos : ${p.nom}`}>
            {vues.map((v, i) => (
              <li key={v.src} className={v.fond ? (v.l === v.h ? "fond carree" : "fond") : ""} data-arrivee={i ? undefined : ""}>
                {v.scene ? (
                  <Scene slug={p.slug} sizes="(max-width: 899px) 100vw, 700px" vite />
                ) : v.direct ? (
                  <LitEnDirect p={p} dim={dim} alt={v.alt} />
                ) : (
                  <img
                    src={v.src}
                    srcSet={v.petite && `${v.petite} ${v.src.includes("/affiches/") ? 900 : 800}w, ${v.src} ${v.l}w`}
                    sizes="(max-width: 899px) 100vw, 700px"
                    alt={v.alt}
                    width={v.l}
                    height={v.h}
                    loading={i ? "lazy" : "eager"}
                    fetchPriority={i ? "auto" : "high"}
                  />
                )}
              </li>
            ))}
            {!vues.length && (
              <li>
                <span className="cadre-vide">Photo à fournir : {p.nom.toLowerCase()}</span>
              </li>
            )}
          </ul>
          {vues.length > 1 && (
            <div className="galerie-vignettes">
              {vues.map((v, i) => (
                <button
                  key={v.src}
                  type="button"
                  onClick={() => montrer(i)}
                  aria-label={`Photo ${i + 1} : ${v.alt}`}
                  aria-current={vue === i ? "true" : undefined}
                  className={v.scene ? AFFICHES[p.slug].monde + " fond" : v.fond ? "fond" : ""}
                >
                  <img src={v.petite || v.src} alt="" width={96} height={72} loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="fiche-achat">
          <h1>{p.nom}</h1>
          <p className="fiche-prix" aria-live="polite">
            <strong>{t.prix !== null ? <Prix n={t.prix} /> : "Prix sur demande"}</strong>
            {t.prix !== null && <span>{p.rayon === "oreillers-couettes" ? "livré avec votre literie" : "livré et installé"}</span>}
            {t.exemple && <small>prix d'exemple</small>}
            <Eco n={t.eco} />
          </p>

          {unique ? (
            <p className="fiche-une">Taille : {enCm(dim)}</p>
          ) : (
            <div className="choix" role="radiogroup" aria-labelledby="choix-titre">
              <p>
                <strong id="choix-titre">{fauteuil ? "Couleur" : "Taille"}</strong>
                {!fauteuil && <Link href="/matelas#tailles">{"Quelle taille choisir\u00a0?"}</Link>}
              </p>
              <div>
                {p.tailles.map((x) => (
                  <label key={x.dimensions}>
                    <input type="radio" name="taille" value={x.dimensions} checked={dim === x.dimensions} onChange={() => prendre(x.dimensions)} />
                    <span>
                      <strong>{x.dimensions}</strong>
                      <small>{fauteuil ? "" : x.prix !== null ? euros(x.prix) : "sur demande"}</small>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div ref={achat} className="fiche-bouton">
            {bouton}
          </div>

          <ul className="fiche-compris">
            <li>
              <Truck size={22} weight="light" aria-hidden /> Livraison gratuite à 100 km de Nantes
            </li>
            <li>
              <Wrench size={22} weight="light" aria-hidden /> {fauteuil ? "Installé et branché chez vous" : "Installé dans la chambre, cartons emportés"}
            </li>
            {!fauteuil && (
              <li>
                <Recycle size={22} weight="light" aria-hidden /> Ancienne literie reprise le jour même
              </li>
            )}
            <li>
              <ArrowUUpLeft size={22} weight="light" aria-hidden />{" "}
              {p.essaiGratuit ? "15 jours pour l'essayer, satisfait ou remboursé" : "14 jours pour changer d'avis"}
            </li>
          </ul>

          <Volets className="fiche-details">
            <details open>
              <summary>Description</summary>
              <div className="reponse">
                <p>
                  <strong>{fr(p.accroche)}</strong>
                </p>
                {p.description.map((d) => (
                  <p key={d.slice(0, 30)}>{fr(d)}</p>
                ))}
              </div>
            </details>
            <details>
              <summary>Caractéristiques</summary>
              <div className="reponse">
                <ul>
                  {p.caracteristiques.map((c) => (
                    <li key={c}>{fr(c)}</li>
                  ))}
                  {p.garantieAns && p.garantieAns > 2 && <li>Garantie {p.garantieAns} ans</li>}
                  {SITE.tvaNonApplicable && <li>TVA non applicable, article 293 B du CGI</li>}
                </ul>
              </div>
            </details>
            <details>
              <summary>Livraison et installation</summary>
              <div className="reponse">
                <p>
                  Gratuites à 100 km autour de Nantes. On vous appelle pour fixer la date ensemble, on monte tout chez vous et on repart avec les cartons
                  {fauteuil ? "" : " et l'ancienne literie"}.
                </p>
                <p>
                  <Link href="/livraison-installation-gratuite">Comment se passe la livraison</Link>
                </p>
              </div>
            </details>
            <details>
              <summary>Retours et garantie</summary>
              <div className="reponse">
                {p.essaiGratuit && <p>Vous avez 15 jours pour l'essayer. S'il ne vous convient pas, on vous rembourse.</p>}
                <p>Vous avez 14 jours après la livraison pour changer d'avis, même si le produit est déballé.</p>
                <p>
                  Il est couvert par la garantie légale de conformité pendant 2 ans. <Link href="/garantie-legale">Lire la notice officielle</Link>
                </p>
              </div>
            </details>
          </Volets>
        </div>
      </div>

      <div className={"barre-achat" + (barre ? " vue" : "")} inert={!barre}>
        <div className="in">
          <p>
            <strong>{t.prix !== null ? euros(t.prix) : "Prix sur demande"}</strong>
            <span>{unique ? p.nom : enCm(dim)}</span>
          </p>
          {bouton}
        </div>
      </div>
    </section>
  );
}
