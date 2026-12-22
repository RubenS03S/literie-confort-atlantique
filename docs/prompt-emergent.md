# Prompt de départ pour Emergent (à coller tel quel)

---

Bonjour ! Nouveau projet : le **design du site de Literie Confort Atlantique**, un vendeur de literie à Nantes (matelas, sommiers, surmatelas, oreillers, et aussi des fauteuils releveurs électriques) qui **livre, installe et reprend l'ancienne literie gratuitement** dans un rayon de 100 km.

**Ce qui est déjà fait :** avec Claude, tout le contenu, le référencement et la technique sont faits dans ce dépôt GitHub (Next.js 15 en export statique, mis en ligne sur Cloudflare). Il y a l'accueil, 5 rayons (dont fauteuils releveurs), des fiches produits, 11 pages types et guides (matelas mémoire de forme, 140x190, sommier tapissier…), 45 pages villes, la commande, le contact, la livraison, la reprise, les CGV et les mentions légales. Le style actuel est volontairement très simple : **tout le design est pour toi**.

**À lire d'abord :** `REGLES-EMERGENT.md` (à la racine) et `docs/design-emergent.md`.

**Ce qui compte pour nous :**
1. **Mobile d'abord.** C'est un site de vente : le chemin rayon → fiche produit → Commander doit être évident et rapide.
2. **C'est une boutique, pas un site d'artisan.** L'accueil montre tout de suite les rayons et les produits (photo, prix « à partir de », bouton). Pas de grande section « Qui sommes-nous » : deux lignes suffisent.
3. Les **6 engagements** (livraison gratuite, installation offerte, reprise de l'ancienne literie, satisfait ou remboursé, matelas fabriqués en France, garantie 2 à 5 ans avec certificat) doivent sauter aux yeux : un bandeau visible partout.
4. **Fiche produit** : grande photo + galerie, choix de la taille ou de la couleur, prix bien visible, gros bouton « Commander », et les engagements juste en dessous.
5. Couleurs du logo : bleu marine et doré. Un style propre, rassurant, haut de gamme mais « au meilleur prix ».
6. **On ne touche pas au référencement** : textes, adresses des pages, balises title/meta, JSON-LD, dossier `data/`, `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts`, `public/_headers`, `functions/`, `.github/`.
7. **Vitesse** : rester au-dessus de 90 sur Lighthouse (images WebP, pas de grosse bibliothèque).
8. `npm run build` doit passer avant chaque envoi sur `main`.

**Prix :** les vrais prix arrivent plus tard. Pour le design, mets des prix fictifs réalistes et des badges (ex. « Prix de lancement », « Fabriqué en France », « Livraison offerte ») pour voir le rendu, mais garde-les dans un seul endroit facile à remplacer (`data/catalogue.ts`). Aucun faux prix ne doit rester à la mise en ligne.

**Le parcours d'achat à dessiner :** rayon (grille de produits) → fiche produit (photos, choix de la taille ou de la couleur, prix qui change avec la taille, bouton « Commander ») → page Commander (coordonnées, adresse de livraison, ancienne literie à reprendre ou non) → paiement par carte (myPOS, branché à la fin) → page de confirmation. Pas de compte client, pas de panier compliqué : une commande = un ou quelques produits.

**Photos :** elles sont déjà dans `public/photos/`, en WebP, renommées pour le référencement (liste et usage dans `docs/photos.md`). Utilise-les telles quelles, ne les renomme pas.

**Pour commencer :** ton avis franc et un plan d'attaque (ordre des pages, 2 ou 3 directions de style pour l'accueil). On valide ensemble avant que tu codes.

Merci !
