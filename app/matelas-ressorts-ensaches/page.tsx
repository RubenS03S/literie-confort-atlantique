import { GUIDES } from "@/data/guides";
import { meta } from "@/lib/seo";
import PageGuide from "@/components/PageGuide";

const g = GUIDES.find((x) => x.slug === "matelas-ressorts-ensaches")!;
export const metadata = meta({ title: g.metaTitle, description: g.metaDesc, path: "/matelas-ressorts-ensaches" });
export default function Page() {
  return <PageGuide slug="matelas-ressorts-ensaches" />;
}
