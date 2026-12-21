# Prompt de départ pour Emergent (à coller tel quel)

---

Bonjour ! Nouveau projet : le **design du site de Literie Confort Atlantique**, un vendeur de literie à Nantes (matelas, sommiers, oreillers, couettes) qui **livre, installe et reprend l'ancienne literie gratuitement** dans un rayon de 100 km.

**Ce qui est déjà fait :** avec Claude, tout le contenu, le référencement et la technique sont faits dans ce dépôt GitHub (Next.js 15 en export statique, mis en ligne sur Cloudflare). Il y a l'accueil, 4 rayons, des fiches produits, 11 pages types et guides (matelas mémoire de forme, 140x190, sommier tapissier…), 45 pages villes, la commande, le contact, la livraison, la reprise, les CGV et les mentions légales. Le style actuel est volontairement très simple : **tout le design est pour toi**.

**À lire d'abord :** `REGLES-EMERGENT.md` (à la racine) et `docs/design-emergent.md`.

**Ce qui compte pour nous :**
1. **Mobile d'abord.** C'est un site de vente : le chemin rayon → fiche produit → Commander doit être évident et rapide.
2. Les **3 engagements** (livraison gratuite, installation offerte, reprise de l'ancienne literie) doivent sauter aux yeux.
3. Couleurs du logo : bleu marine et doré. Un style propre, rassurant, haut de gamme mais « au meilleur prix ».
4. **On ne touche pas au référencement** : textes, adresses des pages, balises title/meta, JSON-LD, dossier `data/`, `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts`, `public/_headers`, `functions/`, `.github/`.
5. **Vitesse** : rester au-dessus de 90 sur Lighthouse (images WebP, pas de grosse bibliothèque).
6. `npm run build` doit passer avant chaque envoi sur `main`.

**Pour commencer :** ton avis franc et un plan d'attaque (ordre des pages, 2 ou 3 directions de style pour l'accueil). On valide ensemble avant que tu codes.

Merci !
