// Les réseaux de la boutique : en bas des pages et dans le menu. Les adresses sont dans data/site.ts.
import { FacebookLogo, TiktokLogo } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";

export default function Reseaux() {
  return (
    <ul className="reseaux">
      <li>
        <a href={SITE.reseaux.facebook} target="_blank" rel="noopener" aria-label="Notre Facebook, dans un nouvel onglet">
          <FacebookLogo size={24} weight="fill" aria-hidden />
        </a>
      </li>
      <li>
        <a href={SITE.reseaux.tiktok} target="_blank" rel="noopener" aria-label="Notre TikTok, dans un nouvel onglet">
          <TiktokLogo size={24} weight="fill" aria-hidden />
        </a>
      </li>
    </ul>
  );
}
