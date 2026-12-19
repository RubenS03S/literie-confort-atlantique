import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Merci | Literie Confort Atlantique", robots: { index: false } };

export default function Merci() {
  return (
    <header className="entete-page">
      <h1>Merci, c'est bien reçu !</h1>
      <p className="intro">On vous rappelle rapidement pour tout confirmer avec vous.</p>
      <p><Link href="/" className="bouton">Retour à l'accueil</Link></p>
    </header>
  );
}
