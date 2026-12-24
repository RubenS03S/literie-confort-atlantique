// Bandeau des engagements, juste sous le haut de page.
import Link from "next/link";
import { Truck, Wrench, Recycle, ArrowUUpLeft, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
const S = [
  { I: Truck, t: "Livraison gratuite", d: "À 100 km de Nantes", h: "/livraison-installation-gratuite" },
  { I: Wrench, t: "Installation offerte", d: "Dans la chambre", h: "/livraison-installation-gratuite" },
  { I: Recycle, t: "Ancien lit repris", d: "Le jour même", h: "/reprise-ancienne-literie" },
  { I: ArrowUUpLeft, t: "14 jours pour changer d'avis", d: "Même matelas déballé", h: "/garanties-satisfait-ou-rembourse" },
  { I: ShieldCheck, t: "Matelas français", d: "Certificat de garantie remis", h: "/garanties-satisfait-ou-rembourse" },
];
export default function Services() {
  return (
    <section className="pl services" id="services" aria-label="Nos engagements">
      <ul className="in">{S.map(({ I, t, d, h }) => <li key={t}><Link href={h}><I size={30} weight="light" aria-hidden /><span><strong>{t}</strong><span>{d}</span></span></Link></li>)}</ul>
    </section>
  );
}
