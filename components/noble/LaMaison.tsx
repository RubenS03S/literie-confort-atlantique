// La maison : qui vient chez vous. La tenue accrochée au mur dit le métier, sans montrer personne.
// ⚠️ La tenue est une idée : à garder seulement si William et ses livreurs en portent une.
import Link from "next/link";
import { SITE } from "@/data/site";
export default function LaMaison() {
  return (
    <section className="pl mai" id="la-maison">
      <div className="mai-g">
        <img src="/noble/tenue.webp" width={1200} height={1300} alt="Un tablier bleu brodé au nom de la maison, accroché à une patère dans la lumière" loading="lazy" />
        <div className="mai-t">
          <h2>On ne vous laisse pas un carton devant la porte</h2>
          <p>Le jour venu, on monte chez vous, on installe le lit dans la chambre, et on repart avec l'ancien et les emballages. Vous n'avez rien à porter.</p>
          <p>Nos premiers matelas ont été vendus en 2001. Aujourd'hui on vend en direct, sans magasin, pour garder les prix bas.</p>
          {SITE.telephone ? <a className="lien-fil" href={`tel:${SITE.telephoneLien}`}>Nous appeler au {SITE.telephone.replace(/ /g, "\u00a0")}</a> : <Link className="lien-fil" href="/contact">Nous écrire</Link>}
        </div>
      </div>
    </section>
  );
}
