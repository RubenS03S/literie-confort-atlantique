import Link from "next/link";
export default function NotFound() {
  return (
    <header className="entete-page">
      <h1>Page introuvable</h1>
      <p><Link href="/" className="bouton">Retour à l'accueil</Link></p>
    </header>
  );
}
