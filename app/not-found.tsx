import type { Metadata } from "next";
import Link from "next/link";
import { RAYONS } from "@/data/catalogue";
import ChiffresMatelas from "@/components/boutique/ChiffresMatelas";

export const metadata: Metadata = { title: "Page introuvable | Literie Confort Atlantique", description: "Cette page n'existe pas ou plus. Retrouvez nos matelas, sommiers et fauteuils livrés à 100 km autour de Nantes.", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="pl perdu"><img className="zn-s" src="/villes/sol.webp" alt="" width={2400} height={1040} /><div className="in">
      <ChiffresMatelas texte="404" tailles="(max-width: 760px) 48vw, 28vw" />
      <h1>Cette page dort encore</h1>
      <p className="chapo">Elle n'existe plus, ou l'adresse est mal écrite. Nos matelas, eux, sont bien là.</p>
      <p className="appel"><Link href="/matelas" className="bouton">Voir les matelas</Link><Link href="/" className="bouton bouton-ligne">Retour à l'accueil</Link></p>
      <ul>{RAYONS.filter((r) => r.slug !== "matelas").map((r) => <li key={r.slug}><Link href={`/${r.slug}`}>{r.nom}</Link></li>)}<li><Link href="/zone-de-livraison">Zone de livraison</Link></li></ul>
    </div></section>
  );
}
