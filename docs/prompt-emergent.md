# Le message à coller dans Emergent

Dépôt : `RubenS03S/literie-confort-atlantique`. Branche : `boutique-elegante`.

---

On démarre un nouveau projet : le design de la boutique en ligne Literie Confort Atlantique, un vendeur de literie à Nantes (matelas, sommiers, surmatelas, oreillers, fauteuils releveurs) qui livre et installe gratuitement à 100 km. Dépôt : RubenS03S/literie-confort-atlantique, branche boutique-elegante. Pas la branche main.

Le site est déjà complet et il marche : le haut de l'accueil où on glisse d'un article à l'autre, menu à gauche, catégories, une page complète par article avec ses vraies photos, choix de la taille, lit à composer, fauteuils dans leurs trois positions, les quatre promesses, « Qui sommes-nous », questions, panier, commande, suivi, pages légales, cookies, 45 pages villes. Tout le texte et le référencement sont terminés. Tu ne changes aucun texte, aucune adresse de page, aucun H1, aucune balise title ou description, et tu ne touches pas aux dossiers data/, lib/, functions/, outils/ et .github/. Tu travailles seulement sur le design.

Avant de commencer, lis REGLES-EMERGENT.md et README.md à la racine, puis seulement les fichiers que tu modifies.

Technique : Next.js 15 en export statique, avec npm. Pas de backend, pas de base de données. Pour l'aperçu, lance `npm install` puis `npm run dev`. S'il te faut un dossier frontend/ pour l'aperçu, crée-le : il est ignoré par git.

Le style voulu :
- Simple à utiliser comme un bon site de vêtements, et élégant : la photo de l'article dans une chambre, le nom, ce que c'est en trois mots, les tailles, le prix, un bouton. Rien de plus sur une case.
- Facile à joindre : le téléphone dans l'en-tête, la pastille avec le numéro en bas de l'écran, la case « Une question ? » avec le formulaire juste sous les articles.
- Trois idées déjà en place, que tu pousses plus loin sans les casser. La première, le thème du site : la vague jaune et bleue du logo (un ruban d'or, un filet blanc, puis le bleu). Elle passe sous le logo, sous chaque article, derrière les titres et les quatre promesses, entre les parties de la page, au bord du menu et au-dessus du pied de page. La deuxième : chaque article a sa couleur et son mot géant derrière lui (MOUSSE bleu ciel, LATEX terre cuite, SOMMIER vert, ROYAL bleu roi, OREILLER lilas, PARIS or, BORDEAUX rouge vin), avec le soleil d'une fenêtre par-dessus. La troisième : le reste se passe dans la même chambre bleue au soleil, jusqu'à « 2001 » écrit en matelas. Les questions sont une pile de matelas à plat, sur fond d'or.
- Les couleurs du logo : bleu marine et doré. Le bouton d'achat est doré, partout.
- Rassurant et facile pour tout le monde, à 30 ans comme à 75 ans : textes bien lisibles, boutons fins mais faciles à toucher (44 px).
- Le téléphone d'abord. Sur la page d'un produit, la photo, le prix, la taille et le bouton d'achat tiennent dans le premier écran.
- Garde les animations qui existent (glisser d'un article à l'autre, la vague qui passe d'une page à l'autre, le lit qui change de taille, le fauteuil qui s'allonge ou se lève, la réponse qui se déplie dans son matelas, le menu qui arrive en trois vagues, le doigt qui montre comment glisser, les promesses, les rubans et les mesures qui se jouent une fois) et n'en ajoute pas. Jamais une qui bloque la page quand on descend.

Interdit : fausse photo, faux avis, faux prix, trace d'Emergent, grosse bibliothèque.

Commence par ton avis franc sur l'accueil et la page produit, en quelques lignes, avec deux directions de style possibles. Attends mon choix, puis fais le premier lot d'un coup : réglages, en-tête, menu, accueil et cases. Pas de captures ni de tests à chaque étape. À la fin du lot, lance `npm run build && npm run controle`, puis enregistre sur la branche boutique-elegante.

---

La branche `avant-le-nouveau-catalogue` garde la version juste avant (les articles détourés sur un carré de couleur, le formulaire en bas de page). La branche `avant-le-catalogue` garde l'ancien catalogue, l'ancien menu et l'ancien pied de page. La branche `avant-la-vague` garde celle d'encore avant (sans la vague jaune et bleue). La branche `boutique-glisser` garde l'essai avec les articles voisins sur les côtés, qui n'a pas été retenu. Aucune ne se met en ligne.
