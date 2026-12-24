// Démonstration : remplace next/navigation.
import { useEffect, useState } from "react";
const ici = () => {
  const h = location.hash.slice(1);
  return !h || h === "accueil" ? "/" : "/" + h.replace("--", "/");
};
export function usePathname() {
  const [p, setP] = useState(ici);
  useEffect(() => {
    const f = () => setP(ici());
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  return p;
}
