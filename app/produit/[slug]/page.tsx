import { notFound } from "next/navigation";
import { PRODUITS } from "@/data/catalogue";
import { VUES } from "@/data/images";
import { SITE } from "@/data/site";
import { articleDe } from "@/data/vitrine";
import { meta } from "@/lib/seo";
import { JsonLd } from "@/components/ui";
import PageArticle from "@/components/PageArticle";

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
  const prix = p.tailles.filter((t) => t.prix !== null);
  return (
    <>
      {!p.exemple && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.nom,
            description: p.accroche,
            image: [`/vitrine/${articleDe(slug).img}.webp`, ...(VUES[slug] || []).filter((v) => !v.calculee).map((v) => v.src)].slice(0, 6).map((x) => SITE.url + x),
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
      <PageArticle p={p} />
    </>
  );
}
