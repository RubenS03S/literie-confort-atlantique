// La peur d'acheter un matelas sans l'essayer, traitée de face. Textes conformes à la loi française.
import Link from "next/link";
import { SITE } from "@/data/site";
export default function Garanties() {
  return (
    <section className="pl gar" id="garanties">
      <div className="in gar-g">
        <div className="gar-jours">
          <h2>Vous pouvez changer d'avis</h2>
          <ul>
            <li><b>14 jours</b><span>sur tout ce que vous achetez en ligne, à partir de la livraison. Même si vous avez déballé et essayé le matelas.</span></li>
            <li><b>15 jours</b><span>sur nos matelas premier prix : si le confort ne vous va pas, on vous rembourse.</span></li>
          </ul>
          <p><Link href="/retractation">Comment ça marche</Link></p>
        </div>
        <div className="cert">
          <img src="/logo-320.webp" srcSet="/logo-320.webp 320w, /logo-640.webp 640w" sizes="160px" alt="" width={160} height={78} loading="lazy" />
          <h3>Certificat de garantie</h3>
          <p>Tous nos produits ont la garantie légale de conformité de 2 ans. Certains matelas sont garantis jusqu'à 5 ans.</p>
          <p>La durée est écrite sur la fiche du produit et sur ce certificat, remis à la livraison.</p>
          <p className="petit">{SITE.nom}, {SITE.adresse.ville}</p>
        </div>
      </div>
    </section>
  );
}
