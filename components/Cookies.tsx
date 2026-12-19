"use client";
// Bandeau cookies (règles CNIL) : Google Analytics ne se charge qu'après « Accepter ».
// Refuser est aussi simple qu'accepter ; le choix est gardé 6 mois puis redemandé ;
// le lien « Gérer les cookies » du pied de page rouvre le bandeau.
import { useEffect, useState } from "react";
import Link from "next/link";

const CLE = "consentement-cookies";
const DUREE = 1000 * 60 * 60 * 24 * 182; // 6 mois

import { SITE } from "@/data/site";

function chargerGA(id: string) {
  if (document.getElementById("ga-src")) return;
  const s = document.createElement("script");
  s.id = "ga-src";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer.push(arguments); };
  w.gtag("js", new Date());
  w.gtag("config", id, { anonymize_ip: true });
  if (SITE.ads.id) w.gtag("config", SITE.ads.id); // balise Google Ads (pub), seulement après « Accepter »
  window.dispatchEvent(new Event("ga-pret"));
}

function lire(): string | null {
  try {
    const brut = localStorage.getItem(CLE);
    if (!brut) return null;
    if (brut === "oui" || brut === "non") return brut; // ancien format
    const { v, t } = JSON.parse(brut);
    return Date.now() - t < DUREE ? v : null;
  } catch { return null; }
}

export default function Cookies({ gaId }: { gaId: string }) {
  const [choix, setChoix] = useState<string | null>("?");
  useEffect(() => {
    const c = lire();
    setChoix(c);
    if (c === "oui") chargerGA(gaId);
    const rouvrir = () => setChoix(null);
    window.addEventListener("ouvrir-cookies", rouvrir);
    return () => window.removeEventListener("ouvrir-cookies", rouvrir);
  }, [gaId]);
  const repondre = (v: "oui" | "non") => {
    const avant = lire();
    try { localStorage.setItem(CLE, JSON.stringify({ v, t: Date.now() })); } catch {}
    setChoix(v);
    if (v === "oui") chargerGA(gaId);
    if (v === "non" && avant === "oui") location.reload(); // décharge Google Analytics
  };
  if (choix !== null) return null;
  return (
    <div role="dialog" aria-label="Cookies" className="cookies">
      <p>Mesure d'audience avec votre accord. <Link href="/confidentialite">En savoir plus</Link></p>
      <button className="cookies-btn" onClick={() => repondre("non")} data-testid="cookies-refuser">Refuser</button>
      <button className="cookies-btn cookies-oui" onClick={() => repondre("oui")} data-testid="cookies-accepter">Accepter</button>
    </div>
  );
}
