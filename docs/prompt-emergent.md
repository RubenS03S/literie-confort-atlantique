# Le message à coller dans Emergent

Dépôt : `RubenS03S/literie-confort-atlantique`. Branche : `boutique-simple`.

---

On démarre un nouveau projet : le design de la boutique en ligne Literie Confort Atlantique, un vendeur de literie à Nantes (matelas, sommiers, surmatelas, oreillers, fauteuils releveurs) qui livre et installe gratuitement à 100 km. Dépôt : RubenS03S/literie-confort-atlantique, branche boutique-simple. Pas la branche main.

Le site est déjà complet et il marche : menu à gauche, catégories, cases, choix de la taille, panier, commande, suivi, pages légales, cookies, 45 pages villes. Tout le texte et le référencement sont terminés. Tu ne changes aucun texte, aucune adresse de page, aucun H1, aucune balise title ou description, et tu ne touches pas aux dossiers data/, lib/, functions/, outils/ et .github/. Tu travailles seulement sur le design.

Avant de commencer, lis REGLES-EMERGENT.md et README.md à la racine, puis seulement les fichiers que tu modifies.

Technique : Next.js 15 en export statique, avec npm. Pas de backend, pas de base de données. Pour l'aperçu, lance `npm install` puis `npm run dev`. S'il te faut un dossier frontend/ pour l'aperçu, crée-le : il est ignoré par git.

Le style voulu :
- Simple comme un bon site de vêtements : beaucoup de blanc, de grandes photos nettes sur fond clair, le nom, le prix, un bouton. Rien de plus sur une case.
- Les couleurs du logo : bleu marine et doré. Le doré est réservé au bouton d'achat.
- Rassurant et facile pour tout le monde, à 30 ans comme à 75 ans : textes bien lisibles, boutons fins mais faciles à toucher (44 px).
- Le téléphone d'abord. Sur la page d'un produit, la photo, le prix, la taille et le bouton d'achat tiennent dans le premier écran.
- Deux ou trois animations courtes au maximum, et jamais une qui bloque la page quand on descend.

Interdit : fausse photo, faux avis, faux prix, trace d'Emergent, grosse bibliothèque.

Commence par ton avis franc sur l'accueil et la page produit, en quelques lignes, avec deux directions de style possibles. Attends mon choix, puis fais le premier lot d'un coup : réglages, en-tête, menu, accueil et cases. Pas de captures ni de tests à chaque étape. À la fin du lot, lance `npm run build && npm run controle`, puis enregistre sur la branche boutique-simple.
