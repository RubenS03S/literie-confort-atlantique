// La petite image d'un article, sans fond, sur sa couleur : le menu, le panier, la feuille des tailles.
import { FAUTEUILS } from "@/data/images";
import { articleDe } from "@/data/vitrine";

export default function Vignette({ slug, dim, className = "" }: { slug: string; dim?: string; className?: string }) {
  const a = articleDe(slug);
  const f = FAUTEUILS[slug];
  const src = f && dim && f.vues[dim] ? `/fauteuils/m/${f.modele}-${dim.toLowerCase()}-assis.webp` : `/vitrine/m/${a.img}.webp`;
  return (
    <span className={`petite-image ${a.monde} ${className}`}>
      <img src={src} alt="" width={96} height={72} loading="lazy" decoding="async" />
    </span>
  );
}
