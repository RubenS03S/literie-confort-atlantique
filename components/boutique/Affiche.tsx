// Le premier écran des pages guides : une grande photo du studio, le titre sur le mur bleu.
// Une image large pour l'ordinateur, une image haute pour le téléphone (public/guides/<img>.webp et t-<img>.webp).
import type { ReactNode } from "react";

export const Photo = ({ img, alt = "", tot = true, className }: { img: string; alt?: string; tot?: boolean; className?: string }) => (
  <picture className={className}>
    <source media="(max-width: 860px)" srcSet={`/guides/t-${img}.webp`} width={1170} height={1360} />
    <img src={`/guides/${img}.webp`} alt={alt} width={2400} height={1360} {...(tot ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} />
  </picture>
);
type Props = { fil: ReactNode; titre: ReactNode; /** la photo, ou ce qui la remplace (la ligne à glisser de la reprise) */ photo: ReactNode; /** texte et boutons */ children: ReactNode; className?: string };
export default function Affiche({ fil, titre, photo, children, className = "" }: Props) {
  return (
    <section className={"pl af " + className}>
      <div className="af-i"><div className="af-x">{photo}</div></div>
      <div className="in af-t">{fil}<h1>{titre}</h1></div>
      <div className="in af-b">{children}</div>
    </section>
  );
}
