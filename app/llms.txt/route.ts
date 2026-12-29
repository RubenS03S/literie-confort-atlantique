// /llms.txt : la boutique en une page de texte, pour ChatGPT, Perplexity, Claude… Tout vient de data/, rien n'est écrit à la main ici.
import { PRODUITS, RAYONS, sansPrix } from "@/data/catalogue";
import { GUIDES } from "@/data/guides";
import { ENGAGEMENTS, SITE as S } from "@/data/site";
import { VILLES } from "@/data/villes";

export const dynamic = "force-static";
const eur = (x: number) => `${x.toLocaleString("fr-FR")} €`.replace(/\u202f/g, " ");

export function GET() {
  const t = `# ${S.nom}

> ${S.nom} vend et livre de la literie à Nantes et jusqu'à ${S.rayonKm} km autour : matelas, sommiers, surmatelas, oreillers et fauteuils releveurs. La livraison, l'installation et la reprise de l'ancienne literie sont gratuites.

- Adresse : ${S.adresse.rue}, ${S.adresse.codePostal} ${S.adresse.ville}
- Téléphone : ${S.telephone}
- Horaires : ${S.horaires}
- Site : ${S.url}

## Ce qui est compris

${ENGAGEMENTS.map((e) => `- ${e.titre} : ${e.texte}`).join("\n")}

## Les articles et leurs prix

${PRODUITS.map((p) => `- [${p.nom}](${S.url}/produit/${p.slug}) : ${p.tailles.map((x) => `${x.dimensions}, ${x.prix ? eur(x.prix) : sansPrix(p).toLowerCase()}`).join(" ; ")}`).join("\n")}

## Les rayons

${RAYONS.map((r) => `- [${r.nom}](${S.url}/${r.slug})`).join("\n")}

## Les guides

${GUIDES.map((g) => `- [${g.nom}](${S.url}/${g.slug})`).join("\n")}

## Les villes livrées

${VILLES.map((v) => `- [${v.nom}](${S.url}/literie-${v.slug})`).join("\n")}
`;
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
