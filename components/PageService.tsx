// Une page de service : un titre, une phrase, des étapes en images, des questions.
import { fr } from "@/lib/typo";
import Questions from "./Questions";
import Rappel from "./Rappel";
import { FilAriane } from "./ui";

type Props = {
  nom: string;
  lien: string;
  titre: string;
  intro: string;
  etapes: { img?: string; alt?: string; titre: string; texte: React.ReactNode }[];
  faq: { q: string; a: string }[];
  children?: React.ReactNode;
};

export default function PageService({ nom, lien, titre, intro, etapes, faq, children }: Props) {
  return (
    <>
      <div className="in page-tete">
        <FilAriane items={[{ nom, url: lien }]} />
        <h1>{fr(titre)}</h1>
        <p>{fr(intro)}</p>
      </div>
      <section className="bloc etapes">
        <div className="in">
          <ul>
            {etapes.map((e, i) => (
              <li key={e.titre}>
                {e.img && (
                  <img
                    src={`/guides/m/${e.img}.webp`}
                    srcSet={`/guides/m/${e.img}.webp 640w, /guides/${e.img}.webp 1120w`}
                    sizes="(max-width: 899px) 94vw, 400px"
                    alt={e.alt || ""}
                    width={1120}
                    height={840}
                    loading={i ? "lazy" : "eager"}
                  />
                )}
                <h2>{fr(e.titre)}</h2>
                <p>{e.texte}</p>
              </li>
            ))}
          </ul>
          {children}
        </div>
      </section>
      <div className="bloc in">
        <Rappel />
      </div>
      <Questions faq={faq} fin />
    </>
  );
}
