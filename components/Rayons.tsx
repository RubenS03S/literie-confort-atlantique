// Les cinq catégories, toujours visibles sans ouvrir le menu.
import Link from "next/link";
import { CATEGORIES } from "@/data/images";

export default function Rayons({ actif }: { actif?: string }) {
  return (
    <nav className={"rayons" + (actif ? " rayons-page" : "")} aria-label="Les catégories de la boutique">
      <ul className="in">
        {CATEGORIES.map((c) => (
          <li key={c.slug}>
            <Link href={`/${c.slug}`} aria-current={actif === c.slug ? "page" : undefined}>
              <span className="vignette">
                <img src={c.img} alt="" width={480} height={360} />
              </span>
              {c.nom}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
