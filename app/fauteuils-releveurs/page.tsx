import { RAYONS } from "@/data/catalogue";
import { meta } from "@/lib/seo";
import PageRayon from "@/components/PageRayon";

const r = RAYONS.find((x) => x.slug === "fauteuils-releveurs")!;
export const metadata = meta({ title: r.metaTitle, description: r.metaDesc, path: "/fauteuils-releveurs" });
export default function Page() {
  return <PageRayon slug="fauteuils-releveurs" />;
}
