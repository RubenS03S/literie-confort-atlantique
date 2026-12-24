# Règles pour Emergent (à respecter sur tout le projet)

1. **Emergent fait uniquement le design** : couleurs, typographie, mise en page, composants visuels, animations légères.
2. **Ne pas modifier** : les textes, le dossier `data/`, `lib/seo.ts`, les adresses des pages, les balises title/meta, les données structurées (JSON-LD), `app/sitemap.ts`, `app/robots.ts`, `public/_headers`, `public/_redirects`, `functions/`, `.github/`.
3. **Un gros message par section** : on travaille section par section, sans aller-retour inutiles.
4. **Pas de captures d'écran, pas de tests automatiques, pas de suggestions non demandées** : ça consomme des crédits pour rien.
5. **Aucune trace d'Emergent** visible sur le site livré.
6. **Aucune fausse photo** : seulement les vraies photos fournies. Les illustrations et décors sont acceptés.
7. `npm run build` doit passer avant chaque envoi sur `main`.
8. **Le téléphone d'abord** : chaque section tient dans un écran. Pas de `position: sticky` ni de hauteur en `vh` ou `svh` dans les sections, c'est ce qui faisait trembler le lit. Boutons de 44 px, contours fins.
9. **Ne pas toucher au mécanisme** : `components/boutique/net/` (le lit qui se compose), `lib/`, `functions/`, `public/bon/`, `public/lit-net/`, `public/chambre/`, `public/couette/`, `public/main/`, `public/nuits/`, `public/age/`, `public/pieces/`, `public/maison/`, `data/lit-net.json`, `data/lit-pieces.json`, `data/main-zone.json`. Leur habillage se change dans les fichiers CSS.
10. **La commande** : le texte du bouton (« Commander et payer X € »), la case des conditions de vente et la page de rétractation sont demandés par la loi.
