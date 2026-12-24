# La version noble

C'est le même site que la version bleu nuit : mêmes pages, mêmes textes, mêmes prix, même système d'achat. Seul l'habit change. Tout ce qui est dit dans `docs/mise-en-place.md` et `docs/achat.md` vaut ici aussi.

## Trois signes, pas un de plus
1. **La toile à matelas** (`public/coutil.webp`) : le tissu rayé bleu des vieux matelas. En liseré sous l'en-tête, au-dessus du pied de page, sur le bon de commande et autour du certificat.
2. **Le fil rouge** : celui qui servait à marquer le linge. Il avance avec le client (étapes du lit, étapes de la commande) et souligne ce qui est choisi. C'est la seule couleur d'accent.
3. **Le Garamond** des anciens tarifs imprimés, pour les titres et les prix. Red Hat Text reste pour lire et pour les boutons.

Tout est à angle droit, et aucune section n'est sombre avant le pied de page.

## Les fichiers qui changent
- `app/noble.css` : tout l'habit, chargé après `globals.css`. L'enlever remet la version bleu nuit (avec ses images).
- `app/polices/` : le Garamond (EB Garamond, licence libre OFL).
- `components/noble/` : `Couverture` (la première image), `Tarif` (une taille, tous les prix), `LaMaison` (la tenue au mur).
- `components/Accueil.tsx` : l'ordre des sections, plus court. « Tout pour votre chambre » (`Chambre`) vient juste après le tarif.
- `public/chambre/` : la même chambre que la version bleue, dans l'appartement clair.
- `public/lit-net/`, `public/noble/`, `public/guides/`, `public/villes/`, `public/chiffres/` : les mêmes images dans une pièce claire.
- `lib/pdf.ts`, `lib/bon.ts`, `public/bon/` : le bon de commande au même habit.

## À vérifier avec William
- **La tenue** : le tablier brodé au nom de la maison est une idée, pas une photo. À garder seulement s'il en porte une.
- « Nos premiers matelas ont été vendus en 2001 » : c'est vrai. Ne pas écrire « depuis 2001 », la vente n'a pas été continue.
- Rien ne dit que la maison fabrique les matelas : elle les vend, les livre et les installe.
