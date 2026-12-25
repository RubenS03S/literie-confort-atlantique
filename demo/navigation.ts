// Démonstration : remplace next/navigation.
import { useEffect, useState } from "react";
import { quandLaPageChange, route } from "./route";
const ici = () => {
  const h = route();
  return h === "accueil" ? "/" : "/" + h.replace("--", "/");
};
export function usePathname() {
  const [p, setP] = useState(ici);
  useEffect(() => quandLaPageChange(() => setP(ici())), []);
  return p;
}
