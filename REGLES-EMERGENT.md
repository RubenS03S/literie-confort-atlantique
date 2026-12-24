# Règles pour Emergent

Le site est complet : pages, textes, référencement, panier, commande, pages légales, cookies. Il reste **le design**.

## Ce qu'on peut changer
- Les fichiers CSS de `app/` : `globals.css` (les réglages, tout en haut), `vitrine.css` (le haut de l'accueil et les fauteuils), `pile.css` (les questions), `qui.css` (« Qui sommes-nous »), `achat.css`, `composer.css`. Couleurs, polices, tailles, espaces, arrondis, ombres. La couleur de chaque article est au début de `globals.css` (`.monde-mousse`, `.monde-latex`, `.monde-sommier`, `.monde-royal`, `.monde-oreiller`, `.monde-paris`, `.monde-bordeaux`).
- La mise en page dans `components/` : l'ordre des blocs, la forme des cases, l'en-tête, le menu, le pied de page.
- Les images de `public/` : garder les mêmes noms de fichiers et les mêmes tailles. La liste est dans `docs/photos.md`.

## L'idée du design, à garder
Simple à utiliser comme un site de vêtements, et belle à regarder.
- **Chaque article a sa couleur et son mot géant**, écrit derrière lui : MOUSSE bleu ciel, LATEX terre cuite, SOMMIER vert, ROYAL bleu roi, OREILLER lilas, PARIS or, BORDEAUX rouge vin. Le soleil passe par la même fenêtre sur toutes les couleurs.
- **Le haut de l'accueil** montre un article à la fois. On glisse avec le doigt, ou on touche une petite image.
- **Le reste se passe dans une seule chambre bleue, au soleil** : les cases, le lit à composer, la carte, « 2001 » écrit en matelas, et les questions rangées dans une pile de matelas.
- Le blanc fait le calme entre les couleurs.

## Ce qui doit rester simple
1. **C'est une boutique, comme un site de vêtements.** On voit les cases tout de suite, on touche, on choisit sa taille, c'est dans le panier. Ne pas ajouter d'étape.
2. **Le menu s'ouvre à gauche**, avec les catégories en premier. Tout ce qui se vend se voit aussi sans l'ouvrir : les sept petites images en haut de l'accueil, la rangée des cinq catégories sur les autres pages.
3. **Le téléphone d'abord.** Dans le premier écran (390 × 664), sans descendre : la photo, le prix, la taille et le bouton sur la page d'un produit ; la photo, le prix et le bouton de la première case sur la page d'une catégorie.
4. **Un seul bouton voyant** par écran. Il est doré, sauf sur la couleur d'un article : là, il prend sa couleur la plus foncée (ou la plus claire sur un fond sombre).
5. **Les animations répondent toutes à un geste** : on glisse d'un article à l'autre, la photo touchée grandit jusqu'à la page suivante, le lit prend la taille choisie, le fauteuil s'allonge ou se lève, la réponse se déplie dans son matelas. Ne pas en ajouter. Aucune ne retient la page quand on descend, aucune ne suit le défilement, rien ne bouge tout seul.
6. Pas de hauteur en `vh` ou `svh` sur téléphone : c'est ce qui fait trembler la page sur iPhone.
7. **Dans « Composez votre lit », le bouton dit toujours l'étape suivante** (« Suivant : le sommier »). On ne parle du prix ou du panier qu'à la dernière étape.
8. **Jamais de date précise à la commande.** Le client dit ses jours en général (« le mardi ou le jeudi, le matin »), la maison l'appelle et fixe la date avec lui.

## Ce qu'on ne touche pas
- Les textes, les adresses des pages, les H1, les balises title et description, les données pour Google (JSON-LD).
- `data/`, `lib/`, `functions/`, `.github/`, `outils/`, `app/sitemap.ts`, `app/robots.ts`, `public/_headers`, `public/_redirects`, `public/bon/`, `public/lit-net/`, `public/legal/`, `app/lit.css`.
- Le mécanisme : `components/boutique/` (panier, commande, bon, suivi, gestion, lit complet), `Vitrine.tsx` (le geste de glisser), `Volets.tsx`, `Achat.tsx`, `MaTaille.tsx`, `FeuilleTaille.tsx`, `LitEnDirect.tsx`, `FauteuilPositions.tsx`, `Passage.tsx`, `Cookies.tsx`. On change leur habillage dans les fichiers CSS.
- `output: "export"` dans `next.config.mjs`. Pas de serveur, pas de base de données, pas de `backend/`.

## Demandé par la loi, à garder tel quel
- Le texte du bouton de commande (« Commander et payer X € » ou « Commander avec obligation de paiement ») et la case des conditions de vente.
- « Tout refuser » et « Tout accepter » : même taille, même style, côte à côte.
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
