# Les images

| Dossier | Ce que c'est |
| --- | --- |
| `public/vitrine/` | Les sept articles sans fond : le haut de l'accueil, les affiches, le catalogue, le menu, le panier. Six sont de vraies photos du fournisseur, détourées : les deux matelas, le surmatelas, l'oreiller, les deux fauteuils. Le sommier est une image calculée, en attendant sa photo. `m/` et `g/` : les mêmes, en petit et en moyen, pour les téléphones. `p/` : les petites images à toucher. `lumiere-t.webp` et `lumiere-o.webp` : l'ombre de la fenêtre (téléphone, ordinateur). |
| `public/fauteuils/` | Les deux fauteuils sans fond : deux couleurs, trois positions. Vraies photos du fournisseur, détourées. `m/` : les mêmes en petit. |
| `public/promesses/` | Les objets des quatre promesses, sans fond : le camion aux couleurs de la maison, le lit en trois couches (sommier, matelas, couette), l'ancien matelas rayé sur son diable, le matelas à moitié sorti de son film. Images calculées. `m/` : les mêmes en petit. Le camion n'est pas une photo du vrai camion : à remplacer par une vraie photo détourée si la maison en a une. |
| `public/qui/` | « 2001 » écrit avec quatre matelas, pour « Qui sommes-nous ». Image calculée. |
| `public/photos/` | Les vraies photos du fournisseur, montrées en grand sur la page de chaque article : dix par fauteuil, trois par matelas, trois pour le surmatelas, deux pour l'oreiller. `m/` : les mêmes en petit, pour les téléphones. Le relief des deux tissus blancs a été accentué pour qu'il se voie. |
| `public/affiches/` et `public/produits/` | Le sommier dans la chambre bleue : images calculées, en attendant de vraies photos. |
| `public/photos/fauteuil-parties/` | Les vraies photos des deux fauteuils, découpées en morceaux, pour la télécommande. Ne pas y toucher. |
| `public/rayons/` | La petite photo « Le lit complet » du menu. |
| `public/accueil/` | Les trois tailles de lit et la case « Le lit complet ». |
| `public/guides/` | Une image par guide. `vieux-lit`, `lit-neuf` et `vieux-matelas` servent aux pages Livraison et Reprise. |
| `public/jour/` | « Comment ça se passe » : la même chambre jaune à quatre moments (`avant`, `depart`, `neuf`, `soir`). Images calculées. `g/` : moyennes. `m/` : pour le téléphone. Pour en changer une, garder exactement le même cadrage que les trois autres, et un haut de mur uni : #ecb41e le jour, #a26a03 le soir. |
| `public/villes/` | Le matelas en forme de chaque commune, et la grande carte de livraison. |
| `public/lit-net/` | Les calques du lit en direct (page d'un article et « Composez votre lit »). Ne pas y toucher. |

Pour changer une photo d'article : remplacer les deux fichiers (grand et petit) en gardant le même nom. La liste est dans `data/images.ts`. Les mesures écrites sur la photo détourée sont placées dans `data/pages-articles.ts` : à recaler si l'image change.

Pour changer un objet des promesses : garder le même nom, un fond transparent, et corriger sa taille dans `data/promesses.ts`. Les trois couches du lit ont toutes le même cadre.
