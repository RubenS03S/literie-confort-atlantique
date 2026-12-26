# Les pages des villes

45 pages, une par commune. Chacune a ses propres textes, dans `data/villes.ts` :

- **accroche** : la phrase du haut, reprise dans la description Google ;
- **logement** : ce que l'on trouve dans la ville (maisons, appartements, résidences de vacances, âge) et ce que ça change pour livrer un lit ;
- **secteur** : les quartiers, les accès, comment on arrive chez le client ;
- **chambre** : quel lit et quelle chambre pour les logements de cette ville ;
- **anecdote** : une histoire vraie de la ville, jamais une fausse histoire de client ;
- **conseil** : un conseil de literie, avec un lien vers une page du site ;
- **autour** : les quartiers et les communes voisines ;
- **faq** : sept questions ou plus, qui n'existent sur aucune autre page.

## D'où viennent les informations

- Logements, résidences secondaires, propriétaires, années de construction : Insee, recensement 2021 (fichier « Logement en 2021 », par commune).
- Population et communes voisines : geo.api.gouv.fr.
- Distances : à vol d'oiseau depuis le centre de Nantes.
- Histoire, quartiers, personnages : la page Wikipédia de chaque commune, relevée le 26/12/2026.

- Textes « secteur » et « chambre » : description générale des quartiers et conseils de literie. Le vendeur relit les détails d'accès avant l'ouverture.

## Avant d'ajouter ou de changer une ville

- Rien d'inventé : pas de chantier, d'avis ni de client imaginaires. Quand un vrai client de la ville est d'accord, son histoire remplace l'anecdote.
- Pas de promesse de date ni de délai : la date se fixe au téléphone.
- `npm run build` puis `npm run controle` : il refuse une page de moins de 600 mots propres, ou qui ressemble à plus de 15 % à une autre.
