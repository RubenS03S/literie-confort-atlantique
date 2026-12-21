import { GUIDES } from "@/data/guides";
import { meta } from "@/lib/seo";
import PageGuide from "@/components/PageGuide";

const g = GUIDES.find((x) => x.slug === "comment-choisir-son-matelas")!;
export const metadata = meta({ title: g.metaTitle, description: g.metaDesc, path: "/comment-choisir-son-matelas" });
export default function Page() {
  return <PageGuide slug="comment-choisir-son-matelas" />;
}
