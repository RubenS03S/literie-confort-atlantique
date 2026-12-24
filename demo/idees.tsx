// Une page à part, légère : les cinq idées l'une après l'autre, dans les deux habits de la boutique.
import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import "@fontsource-variable/red-hat-display"; import "@fontsource-variable/red-hat-text";
import "../app/globals.css"; import "./demo.css"; import "./idees.css";
import PoserMain from "../components/boutique/PoserMain"; import QuinzeNuits from "../components/boutique/QuinzeNuits"; import AgeMatelas from "../components/boutique/AgeMatelas"; import LitPieces from "../components/boutique/LitPieces"; import MaisonPieces from "../components/boutique/MaisonPieces";
import { PanierFournisseur } from "../components/boutique/Panier";

const I: [string, string, string, () => React.JSX.Element][] = [
  ["quelle-piece", "Choisir", "« Je ne sais pas par où commencer. » On touche une pièce, sa lampe s'allume, le bon lit est là.", MaisonPieces],
  ["posez-la-main", "Toucher", "« Je ne peux pas le toucher. » Alors on appuie, et chaque matière répond.", PoserMain],
  ["quinze-nuits", "Essayer", "« Et s'il ne me va pas ? » Quinze nuits d'essai, le temps que la lune devienne pleine.", QuinzeNuits],
  ["quel-age", "Changer", "« Le mien peut encore attendre. » Le client voit son matelas vieillir, et fait le test chez lui.", AgeMatelas],
  ["piece-par-piece", "Composer", "« Qu'est-ce qu'il me faut ? » Le lit se monte sous les yeux, et le prix monte avec.", LitPieces],
];
function App() {
  const [noble, setNoble] = useState(() => location.hash.includes("noble"));
  useEffect(() => { const l = document.getElementById("noble") as HTMLLinkElement; l.media = noble ? "all" : "not all"; }, [noble]);
  return (
    <PanierFournisseur>
      <header className="id-h"><h1>Cinq idées pour la boutique</h1>
        <nav aria-label="Les idées">{I.map(([a, t]) => <button key={a} type="button" onClick={() => document.getElementById(a)!.previousElementSibling!.scrollIntoView({ behavior: "smooth" })}>{t}</button>)}</nav>
        <p className="id-v" role="group" aria-label="L'habit de la boutique"><button type="button" aria-pressed={!noble} onClick={() => setNoble(false)}>Version bleue</button><button type="button" aria-pressed={noble} onClick={() => setNoble(true)}>Version noble</button></p></header>
      <main>{I.map(([a, t, d, S]) => <div key={a} className="id-i"><p className="id-n"><b>{t}</b>{d}</p><S /></div>)}</main>
      <footer className="id-f">Images de synthèse d'après les vrais produits, sauf le fauteuil : c'est sa photo. Vrais prix : 149, 890 et 1{"\u00a0"}990 €. Les autres sont des exemples.</footer>
    </PanierFournisseur>
  );
}
// les liens de la boutique n'ont pas de page ici : on le dit, plutôt que de ne rien faire
const mot = Object.assign(document.createElement("p"), { id: "id-mot" }); mot.setAttribute("role", "status"); mot.setAttribute("popover", "manual"); document.body.append(mot); let fin = 0;
document.addEventListener("click", (e) => {
  if (!(e.target as HTMLElement).closest("a")) return; e.preventDefault(); e.stopPropagation(); clearTimeout(fin);
  try { mot.hidePopover(); mot.showPopover(); } catch { mot.style.display = "block"; }
  mot.textContent = "Ici on ne montre que les idées. Dans la boutique, ce bouton ouvre la bonne page."; fin = window.setTimeout(() => { try { mot.hidePopover(); } catch { mot.style.display = "none"; } }, 3200);
}, true);
createRoot(document.getElementById("app")!).render(<App />);
