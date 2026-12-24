import { notFound } from "next/navigation";
import { PRODUITS, RAYONS } from "@/data/catalogue";
import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";
import { FilAriane, JsonLd } from "@/components/ui";
import Fiche from "@/components/Fiche";
import Grille from "@/components/Grille";
import Rappel from "@/components/Rappel";
import { AVEC } from "@/data/images";

export function generateStaticParams() {
  return PRODUITS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PRODUITS.find((x) => x.slug === slug);
  if (!p) return {};
  return meta({
    title: `${p.nom} | ${SITE.nom}`,
    description: `${p.nom} : ${p.accroche} Livraison et installation gratuites à 100 km autour de Nantes, reprise de l'ancienne literie.`,
    path: `/produit/${p.slug}`,
    image: p.photo,
  });
}

export default async function PageProduit({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PRODUITS.find((x) => x.slug === slug);
  if (!p) notFound();
  const r = RAYONS.find((x) => x.slug === p.rayon)!;
  const prix = p.tailles.filter((t) => t.prix !== null);
  return (
    <>
      <div className="in">
        <FilAriane
          items={[
            { nom: r.nom, url: `/${r.slug}` },
            { nom: p.nom, url: `/produit/${p.slug}` },
          ]}
        />
      </div>
      {!p.exemple && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.nom,
            description: p.accroche,
            ...(p.photo ? { image: SITE.url + p.photo } : {}),
            brand: { "@type": "Brand", name: SITE.nom },
            ...(prix.length
              ? {
                  offers: prix.map((t) => ({
                    "@type": "Offer",
                    name: t.dimensions,
                    price: t.prix,
                    priceCurrency: "EUR",
                    availability: "https://schema.org/InStock",
                    url: `${SITE.url}/produit/${p.slug}`,
                  })),
                }
              : {}),
          }}
        />
      )}
      <Fiche p={p} />
      <Grille
        titre={p.rayon === "fauteuils-releveurs" ? "L'autre modèle" : "Pour aller avec"}
        produits={AVEC[p.slug]}
        litComplet={p.rayon !== "fauteuils-releveurs"}
        sansTailles
      />
      <Rappel fauteuil={p.rayon === "fauteuils-releveurs"} />
    </>
  );
}
