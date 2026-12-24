# Message de départ pour Emergent (à coller tel quel)

---

Bonjour ! On reprend le design de la boutique en ligne **Literie Confort Atlantique**, à Nantes. La boutique marche déjà : les pages, le panier, la commande, le paiement, le bon de commande et le suivi. Ton travail, c'est de l'embellir, section par section, sans rien casser.

**À lire d'abord :** `REGLES-EMERGENT.md` (à la racine), puis `docs/mise-en-place.md` et `docs/version-noble.md`.

**Le téléphone d'abord.** C'est là que les clients achètent. Chaque section tient dans un écran, les boutons font 44 px de haut, les contours sont fins. Rien n'est collé à l'écran quand on descend, et rien ne tremble.

**Ce que tu peux changer :** les couleurs, les polices, les espacements, les boutons, les cartes, l'en-tête, le pied de page et l'habillage des sections. L'habit de cette version est dans `app/noble.css`, chargé après `app/globals.css`.

**Ce que tu ne touches pas :** les textes, `data/`, `lib/`, `functions/`, les adresses des pages, les balises pour Google, et le mécanisme du lit (`components/boutique/net/`, `public/lit-net/`).

**Ce qu'on garde, quoi qu'il arrive :** « Composez votre lit » (le lit se monte couche par couche), « Juste une pièce à changer ? », la chambre avec tous les produits (en haut de l'accueil), « Quelle couette choisir ? » et le bon de commande.

**Le style de cette version :** une maison de literie, noble et calme. Trois signes, pas un de plus : la toile à matelas rayée, le fil rouge, et le Garamond des anciens tarifs. Tout est à angle droit, sur des tons clairs et froids. Pas de beige ni de doré partout, pas de personnage dessiné.

**Comment on travaille :** une section à la fois. Je te dis laquelle, tu me proposes, on valide, on passe à la suivante. Pas de tests automatiques, pas de captures d'écran, pas de suggestions en plus.

**On commence par l'en-tête et le premier écran de l'accueil.** Dis-moi ce que tu proposes avant de coder.

Merci !
