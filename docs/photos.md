# Les images

| Dossier | Ce que c'est |
| --- | --- |
| `public/vitrine/` | Les sept articles sans fond, pour le haut de l'accueil et les affiches. Les deux matelas et les deux fauteuils sont de vraies photos du fournisseur, détourées. Le sommier, le surmatelas et l'oreiller sont des images calculées. `m/` et `g/` : les mêmes, en petit et en moyen, pour les téléphones. `p/` : les petites images à toucher. `lumiere-t.webp` et `lumiere-o.webp` : l'ombre de la fenêtre (téléphone, ordinateur). |
| `public/fauteuils/` | Les deux fauteuils sans fond : deux couleurs, trois positions. Vraies photos du fournisseur, détourées. `m/` : les mêmes en petit. |
| `public/promesses/` | Les objets des quatre promesses, sans fond : le camion aux couleurs de la maison, le lit en trois couches (sommier, matelas, couette), l'ancien matelas rayé sur son diable, le matelas à moitié sorti de son film. Images calculées. `m/` : les mêmes en petit. Le camion n'est pas une photo du vrai camion : à remplacer par une vraie photo détourée si la maison en a une. |
| `public/qui/` | « 2001 » écrit avec quatre matelas, pour « Qui sommes-nous ». Image calculée. |
| `public/affiches/` | Le sommier, le surmatelas et l'oreiller dans la chambre bleue : images calculées. Une grande, et la même en petit (`-m`) pour les téléphones. |
| `public/produits/` | Les autres photos des fiches : de près, sur le lit, sans fond. |
| `public/produits/m/` et `public/photos/m/` | Les mêmes en petit, pour les téléphones. |
| `public/photos/` | Les photos d'origine du fournisseur : dix par fauteuil, les matelas, le surmatelas. Trois ne servent pas encore : la chambre, le matelas livré, le matelas vu de près. |
| `public/photos/fauteuil-parties/` | Les vraies photos des deux fauteuils, découpées en morceaux, pour la télécommande. Ne pas y toucher. |
| `public/rayons/` | Les petites photos du menu et de la rangée des catégories. |
| `public/accueil/` | Les trois tailles de lit et la case « Le lit complet ». |
| `public/guides/` | Une image par guide. |
| `public/villes/` | Le matelas en forme de chaque commune, et la grande carte de livraison. |
| `public/lit-net/` | Les calques du lit en direct (page produit et « Composez votre lit »). Ne pas y toucher. |

Pour changer une photo de produit : remplacer les deux fichiers (grand et petit) en gardant le même nom. La liste est dans `data/images.ts`.

Pour changer un objet des promesses : garder le même nom, un fond transparent, et corriger sa taille dans `data/promesses.ts`. Les trois couches du lit ont toutes le même cadre.
