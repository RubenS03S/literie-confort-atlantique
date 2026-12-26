"use client";
// Le bon de commande, à l'écran : la même feuille que le PDF, au nom de la maison, avec son numéro rouge, son cachet et son talon de livraison.
// On ne le voit qu'une fois la commande passée (page Merci, suivi, gestion).
import { useState } from "react";
import { DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { dateLongue, dateTampon, enCm, eur, souhaits, type Commande } from "@/lib/bon";
import { telechargerBon } from "@/lib/commander";
import { code39 } from "@/lib/code39";

export default function BonDeCommande({ c }: { c: Commande }) {
  const cb = code39(c.n),
    A = SITE.adresse,
    nb = c.lignes.reduce((s, l) => s + l.qte, 0),
    eco = c.lignes.reduce((s, l) => s + (l.eco || 0) * l.qte, 0),
    assis = c.lignes.every((l) => /fauteuil/i.test(l.nom)),
    ex = c.lignes.some((l) => l.exemple);
  return (
    <article className="bdc" aria-label={`Bon de commande ${c.n}`}>
      <div className="bdc-f">
        <header className="bdc-h">
          <img src="/logo-640.webp" alt={SITE.nom} width={640} height={311} />
          <div>
            <h2>Bon de commande</h2>
            <p className="bdc-n">N° {c.n}</p>
            <p>
              {A.ville}, <span style={{ whiteSpace: "nowrap" }}>le {dateLongue(c.le)}</span>
            </p>
          </div>
          <p className="bdc-m">
            <span>
              {A.rue}, {A.codePostal} {A.ville}
            </span>
            <b>{SITE.telephone}</b>
            <span>{SITE.url.replace("https://", "")}</span>
          </p>
        </header>
        <div className="bdc-2">
          <section>
            <h3>Client et adresse de livraison</h3>
            <p>
              <b>{c.nom}</b>
              <br />
              {c.adresse}
              <br />
              <b>
                {c.cp} {c.ville}
              </b>
            </p>
            <p className="bdc-g">
              {c.telephone}
              {c.email && (
                <>
                  <br />
                  {c.email}
                </>
              )}
            </p>
          </section>
          <section>
            <h3>Livraison</h3>
            <dl>
              {souhaits(c).map(([t, v]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            {c.detail && <p className="bdc-g">{c.detail}</p>}
          </section>
        </div>
        <table className="bdc-t">
          <thead>
            <tr>
              <th scope="col">Désignation</th>
              <th scope="col">Taille ou couleur</th>
              <th scope="col">Qté</th>
              <th scope="col">Prix</th>
              <th scope="col">Montant</th>
            </tr>
          </thead>
          <tbody>
            {c.lignes.map((l) => (
              <tr key={l.nom + l.dim}>
                <th scope="row">
                  {l.nom}
                  <small>
                    {enCm(l.dim)}
                    {l.qte > 1 && `, ${l.qte} × ${eur(l.prix)}`}
                  </small>
                </th>
                <td>{enCm(l.dim)}</td>
                <td>{l.qte}</td>
                <td>{eur(l.prix)}</td>
                <td>{eur(l.prix * l.qte)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan={4}>
                {assis ? "Livraison chez vous, installation et branchement" : "Livraison dans la chambre, montage du lit"}
                {c.reprise && ", reprise de l'ancienne literie"}
              </th>
              <td>Offert</td>
            </tr>
          </tfoot>
        </table>
        <div className="bdc-p">
          <p>
            {c.paye ? (
              <>
                <b>Payé par carte bancaire</b>
                <br />
                le {dateLongue(c.paye)}
              </>
            ) : (
              <>
                <b>À régler par carte bancaire</b>
                <br />
                On vous appelle pour confirmer la commande et le paiement.
              </>
            )}
          </p>
          <div className="bdc-k" aria-hidden="true">
            <img src="/bon/cachet.webp" alt="" width={480} height={480} />
            <span>
              {c.paye ? (
                <>
                  <b>PAYÉ</b>
                  <i>{dateTampon(c.paye)}</i>
                </>
              ) : (
                <>
                  <i>REÇU LE</i>
                  <b className="d">{dateTampon(c.le)}</b>
                </>
              )}
            </span>
          </div>
          <div className="bdc-s">
            <p>
              <span>Total TTC</span>
              <strong>{eur(c.total)}</strong>
            </p>
            {eco > 0 && <small>dont {eur(eco)} d'éco-participation</small>}
            {SITE.tvaNonApplicable && <small>TVA non applicable, article 293 B du CGI</small>}
            {ex && <small className="bdc-ex">Contient des prix d'exemple</small>}
          </div>
        </div>
        <footer className="bdc-ta">
          <p className="bdc-tt">
            <b>Talon de livraison, à signer sur place</b>
            <span className="bdc-n">N° {c.n}</span>
          </p>
          <p>
            <b>{c.nom}</b>, {c.ville}
            <br />
            <span className="bdc-g">
              {nb} article{nb > 1 ? "s" : ""}
              {c.paye ? ", déjà payé" + (nb > 1 ? "s" : "") : ""}
            </span>
          </p>
          <svg viewBox={`0 0 ${cb.largeur} 26`} preserveAspectRatio="none" aria-hidden="true">
            {cb.barres.map(([x, l]) => (
              <rect key={x} x={x} width={l} height={26} />
            ))}
          </svg>
          <span className="bdc-si">Signature du client</span>
        </footer>
        <p className="bdc-l">
          {SITE.nom}, {SITE.raisonSociale}, SIRET {SITE.siret.replace(/(\d{3})(\d{3})(\d{3})(\d{5})/, "$1 $2 $3 $4")}
        </p>
      </div>
    </article>
  );
}

export function BoutonBon({ c, classe = "bouton bouton-or", nom = "Télécharger mon bon" }: { c: Commande; classe?: string; nom?: string }) {
  const [e, setE] = useState<"" | "attente" | "rate">("");
  return (
    <>
      <button
        type="button"
        className={classe}
        disabled={e === "attente"}
        onClick={async () => {
          setE("attente");
          try {
            await telechargerBon(c);
            setE("");
          } catch {
            setE("rate");
          }
        }}
      >
        <DownloadSimple size={20} aria-hidden /> {e === "attente" ? "Préparation…" : nom}
      </button>
      {e === "rate" && (
        <p className="err" role="alert">
          Le fichier n'a pas pu se préparer. Il est aussi dans votre e-mail de confirmation.
        </p>
      )}
    </>
  );
}
