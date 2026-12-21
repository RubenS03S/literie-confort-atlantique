import { GUIDES } from "@/data/guides";
import { meta } from "@/lib/seo";
import PageGuide from "@/components/PageGuide";

const g = GUIDES.find((x) => x.slug === "matelas-memoire-de-forme")!;
export const metadata = meta({ title: g.metaTitle, description: g.metaDesc, path: "/matelas-memoire-de-forme" });
export default function Page() {
  return <PageGuide slug="matelas-memoire-de-forme" />;
}
