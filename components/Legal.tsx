// Le cadre commun des pages légales : le titre, les liens entre elles, le texte.
import Link from "next/link";
import { FilAriane } from "./ui";

const PAGES = [
  ["Mentions légales", "/mentions-legales"],
  ["Conditions de vente", "/conditions-generales-de-vente"],
  ["Garantie légale", "/garantie-legale"],
  ["Confidentialité", "/confidentialite"],
  ["Cookies", "/cookies"],
  ["Renoncer à une commande", "/retractation"],
];

export default function Legal({ titre, lien, children }: { titre: string; lien: string; children: React.ReactNode }) {
  return (
    <div className="in legal">
      <FilAriane items={[{ nom: titre, url: lien }]} />
      <h1>{titre}</h1>
      <nav aria-label="Pages légales">
        <ul>
          {PAGES.map(([nom, l]) => (
            <li key={l}>
              <Link href={l} aria-current={l === lien ? "page" : undefined}>
                {nom}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="texte">{children}</div>
    </div>
  );
}
