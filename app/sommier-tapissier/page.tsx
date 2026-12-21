import { GUIDES } from "@/data/guides";
import { meta } from "@/lib/seo";
import PageGuide from "@/components/PageGuide";

const g = GUIDES.find((x) => x.slug === "sommier-tapissier")!;
export const metadata = meta({ title: g.metaTitle, description: g.metaDesc, path: "/sommier-tapissier" });
export default function Page() {
  return <PageGuide slug="sommier-tapissier" />;
}
