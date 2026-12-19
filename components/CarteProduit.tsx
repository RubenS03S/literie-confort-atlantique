import Link from "next/link";
import { type Produit, prixDepuis, euros } from "@/data/catalogue";

export default function CarteProduit({ p }: { p: Produit }) {
  const prix = prixDepuis(p);
  return (
    <article className="carte-produit">
      <div className="carte-photo">
        {p.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.photo} alt={p.nom} loading="lazy" width={600} height={450} />
        ) : (
          <span className="photo-attente">Photo à venir</span>
        )}
      </div>
      {p.exemple && <span className="badge-exemple">Exemple — à remplacer</span>}
      <h3><Link href={`/produit/${p.slug}`}>{p.nom}</Link></h3>
      <p>{p.accroche}</p>
      <p className="prix">{prix !== null ? `À partir de ${euros(prix)}` : "Prix sur demande"}</p>
      <p className="tailles">{p.tailles.map((t) => t.dimensions).join(" · ")} cm</p>
    </article>
  );
}
