# Règles pour Emergent

Le site est complet : pages, textes, référencement, panier, commande, pages légales, cookies. Il reste **le design**.

## Ce qu'on peut changer
- `app/globals.css`, `app/achat.css`, `app/composer.css` : couleurs, polices, tailles, espaces, arrondis, ombres. Tout part des réglages en haut de `globals.css`, y compris les couleurs des deux affiches (`.monde-mousse`, `.monde-latex`).
- La mise en page dans `components/` : l'ordre des blocs, la forme des cases, l'en-tête, le menu, le pied de page.
- Les images de `public/accueil/`, `public/affiches/`, `public/rayons/` et `public/produits/` : garder les mêmes noms de fichiers.

## L'idée du design, à garder
Simple à utiliser comme un site de vêtements, et belle à regarder. **Une seule chambre bleue, au soleil** : la même pièce revient partout, de la grande photo de l'accueil aux vignettes du menu. Les deux matelas ont chacun leur affiche, un mot géant derrière la vraie photo : MOUSSE en bleu ciel, LATEX en or pâle. Le blanc fait le calme entre les deux.

## Ce qui doit rester simple
1. **C'est une boutique, comme un site de vêtements.** On voit les cases tout de suite, on touche, on choisit sa taille, c'est dans le panier. Ne pas ajouter d'étape.
2. **Le menu s'ouvre à gauche**, avec les catégories en premier. La rangée des cinq catégories reste visible sans ouvrir le menu.
3. **Le téléphone d'abord.** Dans le premier écran (390 × 664), sans descendre : la photo, le prix, la taille et le bouton sur la page d'un produit ; la photo, le prix et le bouton de la première case sur la page d'une catégorie.
4. **Un seul bouton d'achat voyant** par écran (le doré). Les autres restent bleus ou en contour.
5. **Trois animations, pas plus**, et chacune sert à quelque chose : la photo touchée grandit jusqu'à la page suivante, le lit prend la taille choisie, le fauteuil se lève. Aucune ne retient la page quand on descend, aucune ne suit le défilement.
6. Pas de hauteur en `vh` ou `svh` sur téléphone : c'est ce qui fait trembler la page sur iPhone.
7. **Jamais de date précise à la commande.** Le client dit ses jours en général (« le mardi ou le jeudi, le matin »), la maison l'appelle et fixe la date avec lui.

## Ce qu'on ne touche pas
- Les textes, les adresses des pages, les H1, les balises title et description, les données pour Google (JSON-LD).
- `data/`, `lib/`, `functions/`, `.github/`, `outils/`, `app/sitemap.ts`, `app/robots.ts`, `public/_headers`, `public/_redirects`, `public/bon/`, `public/lit-net/`, `public/legal/`, `app/lit.css`.
- Le mécanisme : `components/boutique/` (panier, commande, bon, suivi, gestion, lit complet), `Achat.tsx`, `MaTaille.tsx`, `FeuilleTaille.tsx`, `LitEnDirect.tsx`, `FauteuilPositions.tsx`, `Passage.tsx`, `Cookies.tsx`. On change leur habillage dans les fichiers CSS.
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
