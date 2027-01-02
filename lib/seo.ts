import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { VILLES } from "@/data/villes";
import { RAYONS } from "@/data/catalogue";

export function meta(o: { title: string; description: string; path: string; image?: string }): Metadata {
  const url = SITE.url + (o.path === "/" ? "" : o.path);
  let title = o.title;
  if (title.length > 62) title = title.replace(/ \| Literie Confort Atlantique$/, "");
  let description = o.description;
  if (description.length > 158) description = description.slice(0, 155).replace(/[ ,;:.]+[^ ]*$/, "") + "…";
  const image = SITE.url + (o.image || "/partage.jpg");
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.nom,
      locale: "fr_FR",
      type: "website",
      images: [o.image ? { url: image } : { url: image, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

// L'entreprise (affichée sur toutes les pages)
export function schemaEntreprise() {
  return {
    "@context": "https://schema.org",
    "@type": ["Store", "LocalBusiness"],
    "@id": SITE.url + "/#entreprise",
    name: SITE.nom,
    slogan: SITE.slogan,
    url: SITE.url,
    ...(SITE.telephoneLien ? { telephone: SITE.telephoneLien } : {}),
    email: SITE.email,
    logo: SITE.url + "/logo.png",
    sameAs: Object.values(SITE.reseaux),
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.adresse.rue,
      postalCode: SITE.adresse.codePostal,
      addressLocality: SITE.adresse.ville,
      addressRegion: SITE.adresse.region,
      addressCountry: SITE.adresse.pays,
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    openingHours: SITE.horairesSchema,
    priceRange: "€€",
    areaServed: [
      { "@type": "GeoCircle", geoMidpoint: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng }, geoRadius: SITE.rayonKm * 1000 },
      ...VILLES.map((v) => ({ "@type": "City", name: v.nom, url: `${SITE.url}/literie-${v.slug}` })),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Literie",
      itemListElement: RAYONS.map((r) => ({ "@type": "OfferCatalog", name: r.nom, url: `${SITE.url}/${r.slug}` })),
    },
    identifier: { "@type": "PropertyValue", propertyID: "SIRET", value: SITE.siret },
  };
}

export function schemaFaq(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function schemaFilAriane(items: { nom: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.nom, item: SITE.url + it.url })),
  };
}
