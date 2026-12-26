import { notFound } from "next/navigation";
import { VILLES } from "@/data/villes";
import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";
import PageVille from "@/components/PageVille";

export const dynamicParams = false;
export function generateStaticParams() {
  return VILLES.map((v) => ({ ville: `literie-${v.slug}` }));
}

const trouver = (param: string) => VILLES.find((v) => `literie-${v.slug}` === param);

export async function generateMetadata({ params }: { params: Promise<{ ville: string }> }) {
  const v = trouver((await params).ville);
  if (!v) return {};
  return meta({
    title: `Literie ${v.nom} : matelas livré et installé | ${SITE.nom}`,
    description: `${v.accroche} Matelas et sommiers, livraison gratuite (${v.cp}).`,
    path: `/literie-${v.slug}`,
    image: `/villes/${v.slug}.webp`,
  });
}

export default async function Page({ params }: { params: Promise<{ ville: string }> }) {
  const v = trouver((await params).ville);
  if (!v) notFound();
  return <PageVille slug={v.slug} />;
}
