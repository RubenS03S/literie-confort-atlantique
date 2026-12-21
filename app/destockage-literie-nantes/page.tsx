import { GUIDES } from "@/data/guides";
import { meta } from "@/lib/seo";
import PageGuide from "@/components/PageGuide";

const g = GUIDES.find((x) => x.slug === "destockage-literie-nantes")!;
export const metadata = meta({ title: g.metaTitle, description: g.metaDesc, path: "/destockage-literie-nantes" });
export default function Page() {
  return <PageGuide slug="destockage-literie-nantes" />;
}
