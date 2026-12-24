// La couverture : une seule grande image de la chambre, le titre posé sur le mur.
import Link from "next/link";
export default function Couverture() {
  return (
    <section className="pl couv">
      <picture>
        <source media="(min-width: 861px)" srcSet="/noble/couverture-large.webp" width={2400} height={1100} />
        <img src="/noble/couverture.webp" width={1170} height={1400} alt="Un lit fait, dans une chambre aux boiseries claires et au parquet en point de Hongrie" fetchPriority="high" />
      </picture>
      <div className="in couv-t">
        <h1>Literie à Nantes, livrée et installée chez vous</h1>
        <p>Des matelas fabriqués en France. On monte le lit dans la chambre, et on repart avec l'ancien.</p>
        <div className="couv-b"><Link className="bouton" href="/matelas">Voir les matelas</Link><a className="lien-fil" href="#lit-complet">Composer mon lit</a></div>
      </div>
    </section>
  );
}
