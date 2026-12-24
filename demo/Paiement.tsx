// Maquette seulement : à la place de la vraie page de paiement myPOS, qui n'appartient pas au site.
import { useEffect, useState } from "react";
import { CreditCard } from "@phosphor-icons/react/dist/ssr";
import { eur, type Commande } from "../lib/bon";
import { derniere } from "../lib/commander";
import { allerDoux as aller } from "./link";
export default function PaiementExemple() {
  const [c, setC] = useState<Commande | null>(null);
  useEffect(() => setC(derniere()), []);
  return (
    <section className="pl">
      <div className="in sui-f">
        <p className="demo-note">Maquette : ici, le client est sur la page sécurisée de myPOS. C'est myPOS qui l'affiche, pas le site.</p>
        <h1>
          <CreditCard size={34} weight="light" aria-hidden /> {c ? eur(c.total) : "Paiement"}
        </h1>
        <p>
          {c ? (
            <>
              Commande <b>{c.n}</b>. Le client tape sa carte, sa banque confirme sur son téléphone, puis il revient sur le site.
            </>
          ) : (
            "Aucune commande en cours."
          )}
        </p>
        <div className="fin-b">
          <button type="button" className="bouton bouton-or" onClick={() => aller(`/merci?paye=${c?.n || ""}`)}>
            Faire comme si c'est payé
          </button>
          <button type="button" className="bouton bouton-ligne" onClick={() => aller("/commander?annule=1")}>
            Faire comme si la carte est refusée
          </button>
        </div>
      </div>
    </section>
  );
}
