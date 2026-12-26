"use client";
// Le premier écran, sur un téléphone : mettre la page sur l'écran d'accueil, comme une appli. Sur Android un seul bouton, sur iPhone trois gestes (Apple n'en permet pas moins).
import { useEffect, useState } from "react";
import { Check, Copy, DotsThree, DotsThreeVertical, DownloadSimple, Export, PlusSquare } from "@phosphor-icons/react/dist/ssr";
import { Haut } from "./outils";

type Invite = Event & { prompt: () => Promise<void> };
/** ouverte depuis l'écran d'accueil */
export const enAppli = () => matchMedia("(display-mode: standalone)").matches || !!(navigator as Navigator & { standalone?: boolean }).standalone;
export const telephone = () => (/iPhone|iPad|iPod/.test(navigator.userAgent) ? "iphone" : /Android/.test(navigator.userAgent) ? "android" : "");

export default function Installer({ sur, passer }: { sur: string; passer: () => void }) {
  const [invite, setInvite] = useState<Invite | null>(null),
    [fait, setFait] = useState(false),
    [copie, setCopie] = useState(false);
  useEffect(() => {
    const a = (e: Event) => {
        e.preventDefault();
        setInvite(e as Invite);
      },
      b = () => setFait(true);
    addEventListener("beforeinstallprompt", a);
    addEventListener("appinstalled", b);
    return () => {
      removeEventListener("beforeinstallprompt", a);
      removeEventListener("appinstalled", b);
    };
  }, []);
  if (fait)
    return (
      <>
        <Haut titre="C'est installé !" />
        <div className="pa-corps centre">
          <Icone />
          <p className="pa-grand">Fermez cette page et ouvrez l'appli « Commandes » sur votre écran d'accueil.</p>
        </div>
      </>
    );
  return (
    <>
      <Haut titre="Mettez l'appli sur votre téléphone" sous="À faire une seule fois." />
      <div className="pa-corps">
        <Icone />
        {invite ? (
          <button type="button" className="pa-b or" onClick={() => invite.prompt()}>
            <DownloadSimple size={24} weight="bold" aria-hidden /> Installer l'appli
          </button>
        ) : (
          <ol className="pa-gestes">
            {sur === "iphone" ? (
              <>
                <li>
                  <span>
                    En bas de l'écran, touchez{" "}
                    <i className="ic">
                      <DotsThree size={26} weight="bold" role="img" aria-label="les trois points" />
                    </i>{" "}
                    puis <b>Partager</b>{" "}
                    <i className="ic">
                      <Export size={24} weight="bold" aria-hidden />
                    </i>
                    <small>Pas de trois points ? Touchez directement Partager.</small>
                  </span>
                </li>
                <li>
                  <span>
                    Descendez et touchez <b>Sur l'écran d'accueil</b>{" "}
                    <i className="ic">
                      <PlusSquare size={24} weight="bold" aria-hidden />
                    </i>
                  </span>
                </li>
                <li>
                  <span>
                    En haut, touchez <b>Ajouter</b>
                  </span>
                </li>
              </>
            ) : (
              <>
                <li>
                  <span>
                    En haut à droite, touchez{" "}
                    <i className="ic">
                      <DotsThreeVertical size={26} weight="bold" role="img" aria-label="les trois points" />
                    </i>
                  </span>
                </li>
                <li>
                  <span>
                    Touchez <b>Ajouter à l'écran d'accueil</b>
                  </span>
                </li>
                <li>
                  <span>
                    Touchez <b>Installer</b>
                  </span>
                </li>
              </>
            )}
          </ol>
        )}
        <p className="pa-grand">Ensuite, fermez cette page et ouvrez l'appli « Commandes ».</p>
        {!invite && (
          <div className="pa-note">
            <p>Vous ne trouvez pas ces boutons ? Copiez le lien et ouvrez-le dans {sur === "iphone" ? "Safari" : "Chrome"}.</p>
            <button
              type="button"
              className="pa-b"
              onClick={() =>
                navigator.clipboard
                  ?.writeText(location.origin + location.pathname)
                  .then(() => setCopie(true))
                  .catch(() => {})
              }
            >
              {copie ? <Check size={20} weight="bold" aria-hidden /> : <Copy size={20} weight="bold" aria-hidden />} {copie ? "Lien copié" : "Copier le lien"}
            </button>
          </div>
        )}
        <button type="button" className="pa-lien" onClick={passer}>
          Continuer sans l'installer
        </button>
      </div>
    </>
  );
}
const Icone = () => (
  <div className="pa-icone">
    <img src="/appli/icone-192.png" alt="" width={84} height={84} />
    <span>Commandes</span>
  </div>
);
