import { GUIDES } from "@/data/guides";
import { meta } from "@/lib/seo";
import PageGuide from "@/components/PageGuide";

const g = GUIDES.find((x) => x.slug === "matelas-mal-de-dos")!;
export const metadata = meta({ title: g.metaTitle, description: g.metaDesc, path: "/matelas-mal-de-dos" });
export default function Page() {
  return <PageGuide slug="matelas-mal-de-dos" />;
}
