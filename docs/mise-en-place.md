# Boutique Literie Confort Atlantique : mise en place

Next.js en export statique, Cloudflare Pages, sans abonnement.

1. `npm install`, puis `npm run build` : le site sort dans `out/`.
2. Voir la maquette seule : `node demo/build.mjs maquette`. Le dossier `demo/` ne part pas en ligne.
3. L'achat (paiement, e-mails, suivi, page de la maison) : tout est dans `docs/achat.md`.

## Sur téléphone, d'abord
- Chaque section tient dans un écran. Rien n'est collé à l'écran pendant qu'on descend, et rien ne dépend de la hauteur de l'écran : c'est ce qui faisait trembler le lit. Ne pas remettre de `svh`, `vh` ou `position: sticky` dans les sections.
- Boutons de 44 px de haut, contours fins.

## Le studio
Toutes les images du lit viennent du même studio : un mur, un parquet, le soleil par une fenêtre. Elles sont calculées une fois, très nettes, puis servies comme de simples photos. Aucune 3D calculée dans le téléphone.

- `public/lit-net/` : le lit en calques (sommier, matelas, surmatelas, oreillers, lit fait), aux trois tailles. `m/` pour les petits écrans, `v/` les vignettes, `pres-*` le tissu de près, `fmou-*` et `fan-*` le lit du client en pâle.
- `data/lit-net.json` : la place de chaque calque. `components/boutique/net/studio.ts` les empile et les fait bouger.
- Il sert à cinq endroits : `ComposeLit` (composer son lit), `UnePiece` (sommier, surmatelas ou oreillers vendus seuls), `Comparer` (mousse ou latex), `GuideMatelas` (trois questions), `FicheProduit`.
- `Chambre` : le haut de l'accueil. Une grande image de la chambre (`public/chambre/` : `t1`/`t2` téléphone, `o1`/`o2` ordinateur, la petite d'abord, la grande juste après) et cinq morceaux posés dessus quand on change de produit (`matelas`, `latex`, `sommier`, `surmatelas`, `couette`, et `m/` pour les téléphones). La vue se déplace, l'image reste nette. Pour ajouter un produit : une ligne dans le tableau `A` de `Chambre.tsx`.
- `RayonsPhotos` : les cinq rayons sont des morceaux de cette même chambre (`public/chambre/r-*.webp`).
- « Comment ça se passe ? » (dans `components/Accueil.tsx`) : les trois maquettes de la livraison, `public/guides/camion`, `escalier` et `chambre`.
- `QuelleCouette` : quatre photos dans `public/couette/`, de la plus légère à la plus chaude. On glisse la température de la chambre, la couette gonfle. Les grammages sont les repères courants des guides d'achat pour une couette synthétique, à caler sur les couettes que William vend.
- Le bouton « Être rappelé » de cette section dit à William de quel produit il s'agit (attribut `data-sujet`, lu par `Rappel.tsx`).

## Les autres images
- `public/guides/` : `nom.webp` (ordinateur), `t-nom.webp` (téléphone), `v-nom.webp` (vignette). Pour changer une photo, remplacer les trois. Le choix par page est dans `data/guides-visuels.ts`.
- `public/villes/` : le matelas en forme de chaque commune, d'après les contours officiels (Etalab, IGN) rangés dans `data/communes.json`.
- `ChiffresMatelas.tsx` écrit un nombre en matelas (le numéro de téléphone, 404).

## À remplir
- Prix, tailles, éco-participation et photos : `data/catalogue.ts`. Sans prix, le site affiche « Prix sur demande ».
- Avis : `data/avis.ts` (vrais avis Google seulement ; vide, la section est cachée).
- Médiateur de la consommation : `data/site.ts`.

## Ce qui est une image fabriquée, à faire valider par William ou à remplacer
- Le sommier, le surmatelas, l'oreiller et la couette : fabriqués sans photo de ses vrais produits.
- Les matelas mousse et latex du studio : fabriqués d'après ses photos. Sur les cartes, ce sont ses vraies photos.
- Les vues coupées, le dormeur, le camion, l'escalier, la chambre : des démonstrations.

## Changements de fond, en dehors du design
- CGV article 5 : un matelas déballé peut être rendu (CJUE C-681/17).
- `/retractation` : obligatoire depuis le 19 juin 2026.
- Des oreillers sans literie : le panier demande d'appeler, comme c'était déjà écrit sur le rayon.
- « Literie aux Herbiers », et les autres noms de villes qui commencent par Les ou Le.

## À voir avec William
Les pages « mémoire de forme », « ressorts ensachés », « sommier coffre » et le 180 × 200 existent pour Google, mais ces produits ne sont pas dans la liste qu'il a donnée.
