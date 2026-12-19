import { RAYONS } from "@/data/catalogue";
import { meta } from "@/lib/seo";
import PageRayon from "@/components/PageRayon";

const r = RAYONS.find((x) => x.slug === "oreillers-couettes")!;
export const metadata = meta({ title: r.metaTitle, description: r.metaDesc, path: "/oreillers-couettes" });
export default function Page() {
  return <PageRayon slug="oreillers-couettes" />;
}
