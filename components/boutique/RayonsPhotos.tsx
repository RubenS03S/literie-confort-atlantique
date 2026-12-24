// Les 5 rayons, pris dans la même chambre que le haut de l'accueil. Une tuile large, quatre plus petites : pas une grille monotone.
import Link from "next/link";
const R = [
  { h: "/matelas", n: "Matelas", d: "Mousse, latex. Fabriqués en France.", i: "/chambre/r-matelas.webp", w: 1180, t: 680, c: "r-mat" },
  { h: "/sommiers", n: "Sommiers et ensembles", d: "Montés dans votre chambre.", i: "/chambre/r-sommier.webp", w: 1180, t: 680, c: "r-som" },
  { h: "/oreillers-couettes", n: "Oreillers et couettes", d: "Livrés avec votre lit.", i: "/chambre/r-oreillers.webp", w: 900, t: 578, c: "r-ore" },
  { h: "/accessoires-literie", n: "Surmatelas et protection", d: "Redonner du confort à un lit trop ferme.", i: "/chambre/r-surmatelas.webp", w: 900, t: 579, c: "r-sur" },
  { h: "/fauteuils-releveurs", n: "Fauteuils releveurs", d: "Installés et branchés chez vous.", i: "/chambre/r-fauteuil.webp", w: 900, t: 579, c: "r-fau" },
];
export default function RayonsPhotos() {
  return (
    <section className="pl" id="rayons">
      <div className="in">
        <h2>Nos rayons</h2>
        <ul className="rayons">{R.map((r) => <li key={r.h} className={r.c}><Link href={r.h}><span className="r-img"><img src={r.i} alt="" width={r.w} height={r.t} loading="lazy" /></span><span className="r-txt"><strong>{r.n}</strong><span>{r.d}</span></span></Link></li>)}</ul>
      </div>
    </section>
  );
}
