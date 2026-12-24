// L'affiche d'un article, la même que le haut de l'accueil : sa couleur, son mot géant, le soleil par la fenêtre, l'article devant.
// Elle remplit la largeur de sa boîte, et sa hauteur vaut les trois quarts. La taille de chaque article est dans app/article.css.
import { articleDe, imagesDe } from "@/data/vitrine";

/** une autre photo de l'article (la couleur choisie d'un fauteuil) : sa largeur sur la grande affiche des fauteuils (Fauteuils.tsx),
    un peu réduite ici parce que l'affiche est moins haute, et le milieu du fauteuil dans la photo */
export type PhotoPoster = { src: string; petite: string; l: number; h: number; large: number; milieu: number };
type Props = { slug: string; sizes: string; vite?: boolean; photo?: PhotoPoster };

export default function Poster({ slug, sizes, vite, photo }: Props) {
  const a = articleDe(slug);
  return (
    <span className={`poster ${a.monde}`}>
      <span className={"poster-mot" + (a.debout ? " debout" : "")} aria-hidden="true">
        {a.mot}
      </span>
      <i className="poster-lumiere" aria-hidden="true" />
      <span
        className={`poster-article po-${a.img}`}
        style={photo && ({ "--l": photo.large * 0.86, "--dx": (50 - photo.milieu) * 0.86 } as React.CSSProperties)}
      >
        <img
          key={photo?.src}
          src={photo ? photo.petite : `/vitrine/m/${a.img}.webp`}
          srcSet={photo ? `${photo.petite} 1000w, ${photo.src} ${photo.l}w` : imagesDe(a)}
          sizes={sizes}
          alt=""
          width={photo?.l ?? a.l}
          height={photo?.h ?? a.h}
          loading={vite ? "eager" : "lazy"}
          fetchPriority={vite ? "high" : "auto"}
        />
      </span>
    </span>
  );
}
