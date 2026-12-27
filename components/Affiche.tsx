"use client";
// La page des matelas : chaque matelas en grand, chez soi, posé sur la vague du logo. On fait glisser ses photos, on touche sa taille, le prix suit, on ajoute au panier.
import Link from "next/link";
import { garantieDe, PRODUITS, STOCK, type Produit } from "@/data/catalogue";
import { articleDe } from "@/data/vitrine";
import { fr } from "@/lib/typo";
import { offre, TAILLES_LIT } from "@/lib/boutique";
import { MER, DEBOUT } from "@/lib/vague";
import { BoutonAchat } from "./Achat";
import Eco from "./boutique/Eco";
import Prix from "./boutique/Prix";
import Francais, { Garanti } from "./Francais";
import { useMaTaille } from "./MaTaille";
import { Piste, usePhotos, Vignettes } from "./Photos";
import Vague from "./Vague";

/** `suite` : au téléphone, elle vient sous une autre, et la vague du dessus descend sur elle */
export function Affiche({ p, vite, suite }: { p: Produit; vite?: boolean; suite?: boolean }) {
  const { taille, choisir } = useMaTaille();
  // rien de choisi : la taille dont on montre le prix est déjà prise, bien visible sur son bouton
  const o = offre(p, taille || offre(p).montre?.dimensions);
  const ph = usePhotos(p.slug);
  const a = articleDe(p.slug);
  const prise = o.choisie?.dimensions;
  // beaucoup de tailles : les plus demandées ici, toutes les autres sur la page de l'article
  const beaucoup = p.tailles.length > 5;
  const tailles = beaucoup ? p.tailles.filter((t) => TAILLES_LIT.some((x) => x.dim === t.dimensions)) : p.tailles;
  return (
    <article className={`affiche ${a.monde}`}>
      <div className="affiche-scene">
        <Piste ph={ph} sizes="(max-width: 899px) 100vw, 50vw" lien={o.adresse} vite={vite} />
      </div>
      {suite && <Vague haut />}
      <div className="affiche-bas">
        <svg className="affiche-vague" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="v-or" d={MER.or} />
          <path className="v-filet" d={MER.filet} />
          <path className="v-corps" d={MER.corps} />
        </svg>
        <svg className="affiche-debout" viewBox="340 0 60 1200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="v-or" d={DEBOUT.or} />
          <path className="v-filet" d={DEBOUT.filet} />
          <path className="v-corps" d={DEBOUT.bleu} />
        </svg>
        {p.gamme && <p className="gamme">{p.gamme}</p>}
        <h3>
          <Link href={o.adresse}>{a.nom}</Link>
        </h3>
        <p className="affiche-dit">{fr(a.dit)}</p>
        {(p.francais || garantieDe(p)) && (
          <p className="surs">
            {p.francais && <Francais />}
            <Garanti p={p} />
          </p>
        )}
        <div className="affiche-tailles" role="group" aria-label={`La taille : ${a.nom}`}>
          {tailles.map((t) => (
            <button key={t.dimensions} type="button" aria-pressed={prise === t.dimensions} onClick={() => choisir(taille === t.dimensions ? "" : t.dimensions)}>
              {t.dimensions}
            </button>
          ))}
        </div>
        <div className="affiche-achat">
          <p className="affiche-prix" aria-live="polite">
            {o.montre?.prix != null ? (
              <strong>
                {o.varie && <span className="des">dès </span>}
                <Prix n={o.montre.prix} /> <span className="ttc">TTC</span>
              </strong>
            ) : (
              <strong className="sans-prix">Prix sur demande</strong>
            )}
            {o.absente ? <small>{o.detail}</small> : o.montre?.exemple && <small>prix d'exemple</small>}
            {o.choisie && <Eco n={o.choisie.eco} />}
          </p>
          <BoutonAchat p={p} o={o} />
        </div>
        {p.stock && <p className="stock">{STOCK}</p>}
        <Vignettes ph={ph} />
        <p className="voir-page">
          <Link href={o.adresse}>{beaucoup ? `Voir les ${p.tailles.length} tailles et toutes les photos` : "Voir toutes les photos et les détails"}</Link>
        </p>
      </div>
    </article>
  );
}

/** Les articles d'un rayon (matelas, sommiers), chacun dans sa couleur, d'un bord à l'autre de l'écran. */
export default function LesMatelas({ vite, rayon = "matelas" }: { vite?: boolean; rayon?: string }) {
  return (
    <div className="affiches">
      {PRODUITS.filter((p) => p.rayon === rayon).map((p, i) => (
        <Affiche key={p.slug} p={p} vite={vite && !i} suite={i > 0} />
      ))}
    </div>
  );
}
