// Avis clients. RIEN ne s'affiche tant qu'il n'y a pas de vrais avis Google dans data/avis.ts.
// Inventer un avis est interdit par la loi : ne jamais en mettre un faux, même « pour voir ».
import { Star } from "@phosphor-icons/react/dist/ssr";
import { AVIS, LIEN_AVIS } from "@/data/avis";
export default function Avis() {
  if (!AVIS.length) return null;
  const note = AVIS.reduce((n, a) => n + a.note, 0) / AVIS.length;
  return (
    <section className="pl" id="avis"><div className="in"><h2>Ils dorment dessus</h2>
      <p className="chapo">{note.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} sur 5, {AVIS.length} avis Google. <a href={LIEN_AVIS}>Tous les lire</a></p>
      <ul className="avis">{AVIS.slice(0, 6).map((a) => <li key={a.prenom + a.date}><span aria-label={`${a.note} sur 5`}>{Array.from({ length: a.note }, (_, i) => <Star key={i} size={18} weight="fill" aria-hidden />)}</span><blockquote>{a.texte}</blockquote><p>{a.prenom}, {a.ville}<br /><span className="petit">{a.produit}, {a.date}</span></p></li>)}</ul>
    </div></section>
  );
}
