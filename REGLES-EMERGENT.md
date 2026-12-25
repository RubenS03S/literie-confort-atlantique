# Règles pour Emergent

Le site est complet : pages, textes, référencement, panier, commande, pages légales, cookies. Il reste **le design**.

## Ce qu'on peut changer
- Les fichiers CSS de `app/` : `globals.css` (les réglages, tout en haut), `vague.css` (la vague du logo, les titres et les quatre promesses), `vitrine.css` (le haut de l'accueil et les fauteuils), `article.css` (le catalogue et les pages des articles), `joindre.css` (le numéro et « Être rappelé »), `menu.css` (le menu), `pied.css` (le pied de page et les cookies), `faq.css` (les questions), `qui.css` (« Qui sommes-nous »), `achat.css`, `composer.css`. Couleurs, polices, tailles, espaces, arrondis, ombres. La couleur de chaque article est au début de `globals.css` (`.monde-mousse`, `.monde-latex`, `.monde-sommier`, `.monde-royal`, `.monde-oreiller`, `.monde-paris`, `.monde-bordeaux`).
- La mise en page dans `components/` : l'ordre des blocs, la forme des cases, l'en-tête, le menu, le pied de page.
- Les images de `public/` : garder les mêmes noms de fichiers et les mêmes tailles. La liste est dans `docs/photos.md`.

## L'idée du design, à garder
Simple à utiliser comme un site de vêtements, et belle à regarder.
- **Le thème, c'est la vague jaune et bleue du logo.** Un ruban d'or, un filet blanc, puis le bleu. Elle passe sous le logo dans l'en-tête, sous chaque article, derrière les titres et les quatre promesses, entre les parties de la page, au bord du menu et au-dessus du pied de page. Une seule vague, partout la même : ne pas en dessiner d'autres. Les tracés sont calculés dans `lib/vague.ts`, posés par `components/Vague.tsx`, colorés dans `app/vague.css`.
- **Le bleu de la vague (`--mer`) porte ce qui se lit et s'achète, l'or (`--or`) est le bouton d'achat.** Les questions sont sur fond d'or.
- **Chaque article a sa couleur et son mot géant**, écrit derrière lui : MOUSSE bleu ciel, LATEX terre cuite, SOMMIER vert, ROYAL bleu roi, OREILLER lilas, PARIS or, BORDEAUX rouge vin. Le soleil passe par la même fenêtre sur toutes les couleurs.
- **Le haut de l'accueil** montre un article à la fois, posé sur la vague. On glisse avec le doigt et la vague avance avec lui ; on peut aussi toucher une flèche ou une petite image. À l'arrivée, un doigt montre le geste.
- **Les quatre promesses** (« Tout est compris ») suivent le ruban : le camion arrive, le lit se monte, l'ancien matelas s'en va sur son diable, le neuf se déballe.
- **Chaque article a sa page, dans sa couleur** : l'article dans une chambre, posé sur la vague, la photo avec ses vraies mesures, ses vraies photos de près, ce qui n'appartient qu'à lui, ses questions, et ce qui va avec.
- **Le catalogue, ce sont des cases toutes pareilles, comme dans toutes les boutiques** : l'article chez soi, dans une chambre claire, son nom, ce que c'est en trois mots, ses tailles, son prix, « Ajouter au panier ». On doit comprendre ce qu'on achète sans ouvrir la page. Un mur bleu, un mur jaune, en alternance.
- **Joindre la boutique est toujours à portée de pouce** : le téléphone sur un rond d'or dans l'en-tête, la pastille avec le numéro en bas de l'écran, et la case d'or et de bleu « Une question ? » juste sous les articles, avec le formulaire. Ne pas redescendre cette case en bas de page.
- **Le reste se passe dans une seule chambre bleue, au soleil** : le lit à composer, la carte, « 2001 » écrit en matelas. Les questions sont une pile de matelas, à plat : blancs à liseré d'or, celui qu'on ouvre devient bleu.
- Le blanc fait le calme entre les couleurs.

## Ce qui doit rester simple
1. **C'est une boutique, comme un site de vêtements.** On voit les cases tout de suite, on touche, on choisit sa taille, « C'est dans votre panier », « Commander ». Ne pas ajouter d'étape.
2. **Le menu s'ouvre à gauche**, avec les catégories en premier. Tout ce qui se vend se voit aussi sans l'ouvrir : les sept petites images en haut de l'accueil, la ligne des catégories en haut de chaque catégorie.
3. **Le téléphone d'abord.** Dans le premier écran (390 × 664), sans descendre : la photo, le prix, la taille et le bouton sur la page d'un produit ; la même chose pour le premier article d'une catégorie.
4. **Le bouton d'achat est toujours doré**, partout. Les autres boutons restent bleus, blancs ou au trait.
5. **Les animations servent à comprendre** : on glisse d'un article à l'autre, la vague monte et la page suivante est derrière, le lit prend la taille choisie, le fauteuil s'allonge ou se lève, la réponse se déplie dans son matelas, le menu arrive en trois vagues. Quelques-unes partent toutes seules, une fois, quand elles arrivent à l'écran : le doigt qui montre comment glisser, les quatre promesses, le ruban d'un titre, la vague de « Comment ça se passe », qui vient jusqu'au milieu de la chambre, les traits des mesures. Ne pas en ajouter. Aucune ne retient la page quand on descend, aucune ne suit le défilement.
6. Pas de hauteur en `vh` ou `svh` sur téléphone : c'est ce qui fait trembler la page sur iPhone.
7. **Dans « Composez votre lit », le bouton dit toujours l'étape suivante** (« Suivant : le sommier »). On ne parle du prix ou du panier qu'à la dernière étape.
8. **Rien ne se pose sur « Tout est compris »** : ni les cookies, ni la pastille du téléphone. On voit la vague se dessiner en entier.
9. **Jamais de date précise à la commande.** Le client dit ses jours en général (« le mardi ou le jeudi, le matin »), la maison l'appelle et fixe la date avec lui.

## Ce qu'on ne touche pas
- Les textes, les adresses des pages, les H1, les balises title et description, les données pour Google (JSON-LD).
- `data/`, `lib/`, `functions/`, `.github/`, `outils/`, `app/sitemap.ts`, `app/robots.ts`, `public/_headers`, `public/_redirects`, `public/bon/`, `public/lit-net/`, `public/legal/`, `app/lit.css`.
- Le mécanisme : `components/boutique/` (panier, commande, bon, suivi, gestion, lit complet), `Vitrine.tsx` (le geste de glisser), `Promesses.tsx`, `lib/vague.ts`, `Volets.tsx`, `Achat.tsx`, `MaTaille.tsx`, `FeuilleTaille.tsx`, `Photos.tsx`, `Joindre.tsx`, `LitEnDirect.tsx`, `FauteuilPositions.tsx`, `Passage.tsx`, `Maree.tsx`, `Avance.tsx`, `CommentCaSePasse.tsx`, `Menu.tsx`, `Cookies.tsx`. On change leur habillage dans les fichiers CSS.
- `output: "export"` dans `next.config.mjs`. Pas de serveur, pas de base de données, pas de `backend/`.

## Demandé par la loi, à garder tel quel
- Le texte du bouton de commande (« Commander et payer X € » ou « Commander avec obligation de paiement ») et la case des conditions de vente.
- « Refuser » et « Accepter » sur la carte des cookies : même taille, même style, côte à côte.
- « Renoncer à une commande ici » et « Gérer les cookies » en bas de chaque page.
- La notice européenne sur la garantie légale : visible en bas de chaque page, jamais redessinée ni recolorée.
- Les morceaux jaunes « À compléter » : ils restent tant que l'information manque.

## Interdit
- Une fausse photo, un faux avis, une note, un prix, un label ou une promesse inventés.
- Une trace d'Emergent sur le site : badge, script, mention, commentaire.
- Une grosse bibliothèque (animations, interface). Garder `package-lock.json` à jour avec **npm**, pas yarn.

## Pour économiser les crédits
- Lire ce fichier et `README.md`, puis seulement les fichiers à modifier.
- Un gros message par lot : 1) réglages, en-tête, menu, pied ; 2) accueil et cases ; 3) catégorie et produit ; 4) panier et commande ; 5) le reste.
- Pas de captures, de tests ni de suggestions à chaque étape. À la fin d'un lot : `npm run build && npm run controle`.
- Enregistrer sur la branche `boutique-elegante`. **Jamais sur `main`** : `main` met le site en ligne.
