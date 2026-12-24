// Combien de temps le client est couvert, de la livraison jusqu'à 5 ans. Textes conformes à la loi française.
import { fr } from "@/lib/typo";
const F = [
  ["14 jours", "Vous changez d'avis", "Sur tout ce que vous achetez en ligne, même déballé.", 30],
  ["15 jours", "Vous essayez", "Sur nos matelas premier prix : satisfait ou remboursé.", 34],
  ["2 ans", "Garantie légale de conformité", "Sur tous nos produits.", 66],
  ["2 à 5 ans", "Garantie du matelas", "Selon la gamme, écrite sur votre certificat.", 100],
] as const;
export default function Frise() {
  return (
    <section className="pl fr-s" aria-labelledby="fr-t"><div className="in">
      <h2 id="fr-t">Combien de temps vous êtes couvert</h2>
      <p className="fr-j" aria-hidden="true">Le jour de la livraison</p>
      <ol className="fr">{F.map(([d, t, x, l]) => <li key={d} style={{ "--l": `${l}%` } as React.CSSProperties}><div><strong>{d}</strong><span><b>{t}</b>{fr(x)}</span></div></li>)}</ol>
    </div></section>
  );
}
