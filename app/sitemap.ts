import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { RAYONS, PRODUITS } from "@/data/catalogue";
import { VILLES } from "@/data/villes";
import { GUIDES } from "@/data/guides";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => ({ url: SITE.url + p });
  return [
    u(""),
    ...RAYONS.map((r) => u(`/${r.slug}`)),
    ...PRODUITS.filter((p) => !p.exemple).map((p) => u(`/produit/${p.slug}`)),
    ...GUIDES.map((g) => u(`/${g.slug}`)),
    ...VILLES.map((v) => u(`/literie-${v.slug}`)),
    u("/livraison-installation-gratuite"),
    u("/reprise-ancienne-literie"),
    u("/garanties-satisfait-ou-rembourse"),
    u("/zone-de-livraison"),
    u("/composer-mon-lit"),
    u("/contact"),
    u("/conditions-generales-de-vente"),
    u("/mentions-legales"),
    u("/confidentialite"),
    u("/cookies"),
    u("/garantie-legale"),
    u("/retractation"),
  ];
}
