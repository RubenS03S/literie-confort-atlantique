// L'affiche d'un matelas : sa couleur, son mot géant, et la vraie photo devant.
// Sert sur l'accueil, dans les cases, et en première image sur la page du produit.
import { AFFICHES } from "@/data/images";

export default function Scene({ slug, sizes, vite }: { slug: string; sizes: string; vite?: boolean }) {
  const a = AFFICHES[slug];
  return (
    <span className={`scene ${a.monde}`}>
      <span className="scene-in">
        <span className="scene-mot" aria-hidden="true">
          {a.mot}
        </span>
        <i className="scene-lumiere" aria-hidden="true" />
        <img
          src={a.img}
          srcSet={`${a.petite} 900w, ${a.img.replace("/vitrine/", "/vitrine/g/")} 1300w, ${a.img} ${a.l}w`}
          sizes={sizes}
          alt=""
          width={a.l}
          height={a.h}
          loading={vite ? "eager" : "lazy"}
          fetchPriority={vite ? "high" : "auto"}
        />
      </span>
    </span>
  );
}
