import { GUIDES } from "@/data/guides";
import { meta } from "@/lib/seo";
import PageGuide from "@/components/PageGuide";

const g = GUIDES.find((x) => x.slug === "matelas-90x190")!;
export const metadata = meta({ title: g.metaTitle, description: g.metaDesc, path: "/matelas-90x190" });
export default function Page() {
  return <PageGuide slug="matelas-90x190" />;
}
