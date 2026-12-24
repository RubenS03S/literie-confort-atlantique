# Le message à coller dans Emergent

Dépôt : `RubenS03S/literie-confort-atlantique`. Branche : `boutique-elegante`.

---

On démarre un nouveau projet : le design de la boutique en ligne Literie Confort Atlantique, un vendeur de literie à Nantes (matelas, sommiers, surmatelas, oreillers, fauteuils releveurs) qui livre et installe gratuitement à 100 km. Dépôt : RubenS03S/literie-confort-atlantique, branche boutique-elegante. Pas la branche main.

Le site est déjà complet et il marche : le haut de l'accueil où on glisse d'un article à l'autre, menu à gauche, catégories, choix de la taille, lit à composer, fauteuils dans leurs trois positions, « Qui sommes-nous », questions, panier, commande, suivi, pages légales, cookies, 45 pages villes. Tout le texte et le référencement sont terminés. Tu ne changes aucun texte, aucune adresse de page, aucun H1, aucune balise title ou description, et tu ne touches pas aux dossiers data/, lib/, functions/, outils/ et .github/. Tu travailles seulement sur le design.

Avant de commencer, lis REGLES-EMERGENT.md et README.md à la racine, puis seulement les fichiers que tu modifies.

Technique : Next.js 15 en export statique, avec npm. Pas de backend, pas de base de données. Pour l'aperçu, lance `npm install` puis `npm run dev`. S'il te faut un dossier frontend/ pour l'aperçu, crée-le : il est ignoré par git.

Le style voulu :
- Simple à utiliser comme un bon site de vêtements, et élégant : la grande photo, le nom, le prix, un bouton. Rien de plus sur une case.
- Deux idées déjà en place, que tu pousses plus loin sans les casser. La première : chaque article a sa couleur et son mot géant derrière lui (MOUSSE bleu ciel, LATEX terre cuite, SOMMIER vert, ROYAL bleu roi, OREILLER lilas, PARIS or, BORDEAUX rouge vin), avec le soleil d'une fenêtre par-dessus. La deuxième : tout le reste se passe dans la même chambre bleue au soleil, jusqu'aux questions, rangées dans une pile de matelas, et à « 2001 » écrit en matelas.
- Les couleurs du logo : bleu marine et doré. Le bouton doré est réservé à l'action principale de l'écran ; sur la couleur d'un article, le bouton prend sa couleur la plus foncée.
- Rassurant et facile pour tout le monde, à 30 ans comme à 75 ans : textes bien lisibles, boutons fins mais faciles à toucher (44 px).
- Le téléphone d'abord. Sur la page d'un produit, la photo, le prix, la taille et le bouton d'achat tiennent dans le premier écran.
- Garde les animations qui existent (glisser d'un article à l'autre, la photo qui grandit d'une page à l'autre, le lit qui change de taille, le fauteuil qui s'allonge ou se lève, la réponse qui se déplie dans son matelas) et n'en ajoute pas. Jamais une qui bloque la page quand on descend, jamais une qui part toute seule.

Interdit : fausse photo, faux avis, faux prix, trace d'Emergent, grosse bibliothèque.

Commence par ton avis franc sur l'accueil et la page produit, en quelques lignes, avec deux directions de style possibles. Attends mon choix, puis fais le premier lot d'un coup : réglages, en-tête, menu, accueil et cases. Pas de captures ni de tests à chaque étape. À la fin du lot, lance `npm run build && npm run controle`, puis enregistre sur la branche boutique-elegante.

---

## L'autre haut d'accueil, à essayer

La branche `boutique-glisser` est la même boutique avec un autre haut d'accueil : on voit aussi l'article d'avant et celui d'après, sur les côtés. Elle ne se met pas en ligne toute seule.

Pour la choisir pour de bon, il suffit d'un mot dans `components/Accueil.tsx` : remplacer `<Vitrine />` par `<Vitrine voisins />`. Pour revenir en arrière, enlever `voisins`.
