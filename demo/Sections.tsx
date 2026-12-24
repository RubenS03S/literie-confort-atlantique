import { aller } from "./link";
const G: [string, [string, string, string][]][] = [
  ["L'achat, du panier à la livraison", [
    ["1. Le panier", "Avec la photo du lit que le client vient de composer.", "panier"],
    ["2. La commande en trois écrans", "L'adresse, la livraison, le paiement. Sur téléphone, un écran à la fois, sans rien faire défiler.", "commander"],
    ["3. Le bon de commande", "Une vraie feuille au nom de la maison, avec la toile rayée, le numéro rouge et le cachet. Le client la télécharge, et la reçoit par e-mail.", "/merci"],
    ["4. Suivre ma commande", "Le client voit où ça en est, sans appeler.", "/suivi"],
    ["5. La page de la maison", "Pour William, sur son téléphone : qui appeler, où livrer. Il fixe le jour, le client est prévenu tout seul.", "/gestion"],
    ["Renoncer à une commande", "Obligatoire en France depuis juin 2026 pour vendre en ligne.", "/retractation"]]],
  ["À voir en premier, sur le téléphone", [
    ["La chambre", "Tout ce que William vend, dans une seule image très nette. On glisse les fiches, la vue s'approche et le lit se découvre jusqu'au produit.", "/#chambre"],
    ["La couverture", "Une seule image, le titre posé sur le mur de la chambre.", "/"],
    ["Le tarif de la maison", "Comme sur les anciens catalogues : on choisit sa taille une fois, tous les prix suivent. Le + met au panier.", "/#produits"],
    ["La maison", "Le tablier brodé, le mètre et le fil rouge. La tenue est une idée, à garder si William en porte une.", "/#la-maison"],
    ["Composez votre lit", "Taille, matelas, sommier, surmatelas, oreillers. Le lit change sous les yeux, tout tient dans un écran.", "/#lit-complet"],
    ["Juste une pièce à changer ?", "Le sommier, le surmatelas ou les oreillers vendus seuls. Ce qu'on achète est en vrai, le lit du client reste pâle.", "/sommiers#une-piece"],
    ["Mousse ou latex ?", "Les deux matelas sur le même lit. On glisse la ligne, on compare les prix.", "/matelas#comparatif"],
    ["Trois questions, un matelas", "La ligne avance à chaque réponse. À la fin : un modèle, un prix, un bouton.", "/comment-choisir-son-matelas#guide"],
    ["La fiche produit", "La vraie photo, le produit sur un lit à la taille choisie, puis le tissu de près.", "/produit/matelas-mousse-21-cm"]]],
  ["Vendre", [
    ["Produits avec achat direct", "Taille, prix et panier sur la carte. Pas besoin d'ouvrir la fiche.", "/matelas#produits"],
    ["Quelle couette ?", "On règle la température de la chambre, la couette gonfle ou s'allège sur le lit..", "/oreillers-couettes#quelle-couette"],
    ["Le fauteuil qui bouge", "Le client garde le doigt sur la télécommande, le vrai fauteuil se lève ou s'allonge.", "/#fauteuil"]]],
  ["Les pages que Google envoie", [
    ["Une page par ville", "La commune du client en forme de matelas, avec son nom brodé, au soleil. 45 villes.", "/literie-reze"],
    ["Même page, autre ville", "Chaque ville a sa forme, ses voisines, son texte.", "/literie-les-herbiers"],
    ["La zone de livraison", "100 km autour de Nantes, en un seul matelas. Le client tape son code postal, sa punaise tombe.", "/zone-de-livraison"],
    ["Le latex", "La housse se relève, on voit les petits canaux d'air.", "/matelas-latex"],
    ["La mémoire de forme", "Une main laisse son empreinte.", "/matelas-memoire-de-forme"],
    ["Les ressorts ensachés", "La boule de bowling et le verre d'eau qui ne bouge pas.", "/matelas-ressorts-ensaches"],
    ["Le mal de dos", "Un dormeur sur trois matelas coupés en deux : juste, trop mou, trop ferme.", "/matelas-mal-de-dos"],
    ["Une taille", "Le lit avec ses mesures, et les autres tailles à portée de main.", "/matelas-140x190"],
    ["Le lit démonté", "Oreillers, matelas, sommier, avec leur prix.", "/ensemble-matelas-sommier"],
    ["Le sommier coffre", "Ouvert, avec les couettes rangées dedans.", "/sommier-coffre"],
    ["Comment choisir", "Les quatre matières coupées, puis les trois questions.", "/comment-choisir-son-matelas"]]],
  ["Rassurer", [
    ["La livraison en trois maquettes", "Le camion, l'escalier, la chambre.", "/livraison-installation-gratuite"],
    ["L'ancien contre le neuf", "On fait glisser la ligne : le vieux matelas creusé, puis le neuf.", "/reprise-ancienne-literie"],
    ["Le certificat de garantie", "Accroché au mur, avec ce qui est écrit dessus.", "/garanties-satisfait-ou-rembourse"],
    ["Changer d'avis", "Répond à la grande peur : acheter un matelas sans l'avoir essayé.", "/#garanties"],
    ["Est-ce qu'on livre chez vous ?", "Le client tape son code postal, il a la réponse et la distance.", "/#zone"],
    ["Questions avant d'acheter", "Les réponses qui débloquent, balisées pour Google.", "/#questions"],
    ["Être rappelé", "Deux champs. Pour ne pas perdre celui qui hésite.", "/#rappel"],
    ["Contact", "Le numéro de William écrit en matelas. Un doigt dessus, ça appelle.", "/contact"]]],
];
import { usePanier } from "../components/boutique/Panier";
export default function Sections() {
  const { ajouter } = usePanier();
  const { lignes, ouvrir } = usePanier(), va = (u: string) => { if (u === "panier") ajouter([{ slug: "matelas-mousse-21-cm", dim: "140 × 190", qte: 1 }]); else if (u === "commander") { if (!lignes.length) { ajouter([{ slug: "matelas-latex-mal-de-dos", dim: "160 × 200", qte: 1 }, { slug: "sommier", dim: "160 × 200", qte: 1 }]); ouvrir(false); } aller("/commander"); } else aller(u); };
  return (
    <section className="pl" style={{ paddingTop: 40 }}><div className="in">
      <h1>Toutes les sections</h1><p className="chapo">Clique sur un nom pour voir la section en vrai, à sa place sur le site.</p>
      {G.map(([t, l]) => <div className="sec-g" key={t}><h2>{t}</h2><ul>{l.map(([n, d, u]) => <li key={n}><button className="v" type="button" onClick={() => va(u)}><strong>{n}</strong><span>{d}</span></button></li>)}</ul></div>)}
      <div className="sec-n">
        <div><h2>Ce qui est vrai</h2><ul><li>Les photos : matelas, chambre, fauteuils</li><li>Le numéro de William</li><li>149 €, 890 €, 1 590 € et 1 990 €</li><li>Les distances par code postal</li></ul></div>
        <div><h2>Ce qui est provisoire</h2><ul><li>Les prix marqués « prix d'exemple »</li><li>Le paiement par carte : tout est prêt et essayé, il manque la clé myPOS de William</li><li>Les e-mails partent pour de vrai sur le site, pas dans cette maquette</li><li>Les images de la chambre claire et de la tenue sont fabriquées en 3D d'après les vrais matelas. Le sommier, le surmatelas, les oreillers et la couette sont à faire valider par William, ou à remplacer par ses photos</li><li>Les vues coupées (mousse, latex, ressorts, mémoire de forme) montrent le principe, pas un modèle précis</li></ul></div>
        <div><h2>Ce qui est prêt mais caché</h2><ul><li>Les avis clients : la section s'affiche au premier vrai avis Google</li><li>Le vrai paiement : il s'active quand le compte myPOS est relié</li></ul></div>
      </div></div></section>
  );
}
