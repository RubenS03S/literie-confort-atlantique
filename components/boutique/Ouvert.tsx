"use client";
// Dit si William peut répondre maintenant (heure de Paris). Horaires : du lundi au samedi, de 7 h à 23 h.
import { useEffect, useState } from "react";
import { SITE } from "@/data/site";

export default function Ouvert() {
  const [t, setT] = useState("");
  useEffect(() => {
    const dire = () => {
      const f = Object.fromEntries(new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
      const h = +f.hour, dim = f.weekday.startsWith("dim"), sam = f.weekday.startsWith("sam");
      setT(!dim && h >= 7 && h < 23 ? "Vous pouvez appeler maintenant" : !dim && h < 7 ? "On répond à partir de 7 h" : sam || dim ? "On répond lundi à partir de 7 h" : "On répond demain à partir de 7 h");
    };
    dire(); const x = setInterval(dire, 60000); return () => clearInterval(x);
  }, []);
  return <p className="ouv"><strong>{t || "Au téléphone"}</strong><span>{SITE.horaires}</span></p>;
}
