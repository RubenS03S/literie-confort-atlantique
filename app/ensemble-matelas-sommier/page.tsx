import { GUIDES } from "@/data/guides";
import { meta } from "@/lib/seo";
import PageGuide from "@/components/PageGuide";

const g = GUIDES.find((x) => x.slug === "ensemble-matelas-sommier")!;
export const metadata = meta({ title: g.metaTitle, description: g.metaDesc, path: "/ensemble-matelas-sommier" });
export default function Page() {
  return <PageGuide slug="ensemble-matelas-sommier" />;
}
