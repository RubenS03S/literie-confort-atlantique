"use client";
// Le haut de toutes les pages : le menu à gauche, le logo dans le creux de la vague, le panier à droite.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "@phosphor-icons/react/dist/ssr";
import { CATEGORIES } from "@/data/images";
import { SITE } from "@/data/site";
import { CREUX } from "@/lib/vague";
import { BoutonPanier } from "./boutique/Panier";
import Menu from "./Menu";

export default function Entete() {
  const ici = usePathname();
  return (
    <>
      <aside className="annonce" aria-label="Livraison">
        Livraison, installation et reprise gratuites
      </aside>
      <header className="entete">
        <div className="in entete-in">
          <Menu />
          <Link href="/" className="marque">
            <svg className="entete-vague" viewBox="0 0 320 22" aria-hidden="true" focusable="false">
              <path className="v-or" d={CREUX.or} />
              <path className="v-corps" d={CREUX.corps} />
            </svg>
            <img src="/logo-320.webp" srcSet="/logo-320.webp 320w, /logo-640.webp 640w" sizes="150px" alt={SITE.nom} width={320} height={156} />
          </Link>
          <nav className="entete-liens" aria-label="Catégories">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/${c.slug}`} aria-current={ici === `/${c.slug}` ? "page" : undefined}>
                {c.nom}
              </Link>
            ))}
          </nav>
          {SITE.telephone && (
            <a className="entete-tel" href={`tel:${SITE.telephoneLien}`}>
              <Phone size={18} aria-hidden /> {SITE.telephone}
            </a>
          )}
          <BoutonPanier />
        </div>
      </header>
    </>
  );
}
