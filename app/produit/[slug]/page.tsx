import { notFound } from "next/navigation";
import Link from "next/link";
import { PRODUITS, RAYONS, euros } from "@/data/catalogue";
import { SITE } from "@/data/site";
import { meta } from "@/lib/seo";
import { FilAriane, Engagements, JsonLd } from "@/components/ui";

export function generateStaticParams() {
  return PRODUITS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PRODUITS.find((x) => x.slug === slug);
  if (!p) return {};
  return meta({
    title: `${p.nom} | ${SITE.nom}`,
    description: `${p.nom} : ${p.accroche} Livraison et installation gratuites à 100 km autour de Nantes, reprise de l'ancienne literie.`,
    path: `/produit/${p.slug}`,
    image: p.photo,
  });
}

export default async function PageProduit({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PRODUITS.find((x) => x.slug === slug);
  if (!p) notFound();
  const r = RAYONS.find((x) => x.slug === p.rayon)!;
  const prix = p.tailles.filter((t) => t.prix !== null);
  return (
    <>
      <FilAriane items={[{ nom: r.nom, url: `/${r.slug}` }, { nom: p.nom, url: `/produit/${p.slug}` }]} />
      {!p.exemple && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.nom,
            description: p.accroche,
            ...(p.photo ? { image: SITE.url + p.photo } : {}),
            brand: { "@type": "Brand", name: SITE.nom },
            ...(prix.length
              ? { offers: prix.map((t) => ({ "@type": "Offer", name: t.dimensions, price: t.prix, priceCurrency: "EUR", availability: "https://schema.org/InStock", url: `${SITE.url}/produit/${p.slug}` })) }
              : {}),
          }}
        />
      )}
      <article className="fiche-produit">
        <div className="carte-photo">
          {p.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.photo} alt={p.nom} width={800} height={600} />
          ) : (
            <span className="photo-attente">Photo à venir</span>
          )}
          {p.galerie && p.galerie.length > 0 && (
            <div className="galerie-produit">
              {p.galerie.map((g, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={g} src={g} alt={`${p.nom}, vue ${i + 2}`} width={200} height={133} loading="lazy" />
              ))}
            </div>
          )}
        </div>
        <div>
          {p.exemple && <span className="badge-exemple">Exemple — à remplacer par les vrais produits</span>}
          <h1>{p.nom}</h1>
          <p className="intro">{p.accroche}</p>
          <table className="tailles-prix">
            <caption>Tailles et prix</caption>
            <tbody>
              {p.tailles.map((t) => (
                <tr key={t.dimensions}>
                  <th scope="row">{t.dimensions} cm</th>
                  <td>{t.prix !== null ? euros(t.prix) : "Prix sur demande"}</td>
                  <td><Link className="bouton" href={`/commander?produit=${p.slug}&taille=${encodeURIComponent(t.dimensions)}`}>Commander</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mention">Livraison, installation et reprise de l'ancienne literie gratuites à 100 km autour de Nantes.</p>
          <h2>Caractéristiques</h2>
          <ul>{p.caracteristiques.map((c) => <li key={c}>{c}</li>)}</ul>
          <ul className="garanties-produit">
            {p.rayon !== "fauteuils-releveurs" && <li>Fabriqué en France</li>}
            {p.garantieAns && <li>Garantie {p.garantieAns} ans, certificat de garantie remis à la livraison</li>}
            {p.essaiGratuit && <li>Essai 15 jours, satisfait ou remboursé</li>}
          </ul>
          {p.description.map((d) => <p key={d.slice(0, 30)}>{d}</p>)}
        </div>
      </article>
      <Engagements />
    </>
  );
}
