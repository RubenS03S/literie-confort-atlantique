# Cinq sections de plus (nuit du 23 au 24 décembre 2026)

Elles existent dans les deux versions (bleue et noble), dans `components/boutique/`. Aucune n'est encore posée sur une page de la boutique : Ruben choisit.
Pour les voir : `node demo/build-idees.mjs <dossier>`, une page à part avec un bouton « Version bleue / Version noble ».

| Section | Fichier | À quoi elle répond | Où la poser |
|---|---|---|---|
| C'est pour quelle pièce ? | `MaisonPieces.tsx` | « Je ne sais pas par où commencer » | Accueil, après la chambre |
| Posez la main dessus | `PoserMain.tsx` | « Je ne peux pas le toucher » | Rayon matelas |
| Quinze nuits pour l'essayer | `QuinzeNuits.tsx` | « Et s'il ne me va pas ? » | Garanties, fiche du matelas mousse |
| Quel âge a votre matelas ? | `AgeMatelas.tsx` | « Le mien peut encore attendre » | Reprise de l'ancien, accueil |
| Le lit complet, pièce par pièce | `LitPieces.tsx` | « Qu'est-ce qu'il me faut ? » | Ensemble matelas et sommier |

Pour poser une section : l'importer dans la page et la mettre directement dans la page (pas dans un autre bloc), elle prend toute la largeur toute seule.
Le bouton « Ajouter » remplit le vrai panier. Sans animations (réglage du téléphone), chaque section montre directement son état final.

Les images sont préparées d'avance (`public/maison`, `main`, `nuits`, `age`, `pieces`) : rien n'est calculé en 3D sur le téléphone.
Prix : ceux de `data/catalogue.ts`. Quand un prix manque, le bouton devient « Demander le prix ».
« 5 centimes la nuit » : 149 € divisés par 8 ans de nuits (2 920). Si le prix change, le chiffre suit tout seul.
Images de synthèse : le sommier, le surmatelas, l'oreiller et la couette sont des modèles, en attendant les photos de William. Le fauteuil du salon est sa vraie photo.
