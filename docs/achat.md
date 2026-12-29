# L'achat, du panier à la livraison

## Ce que voit le client

1. Il touche sa taille et « Ajouter au panier » sur une affiche ou une case, puis « Commander » dans le panier. La boutique garde sa taille de lit pour la suite.
2. `/commander` : trois écrans courts sur téléphone (son adresse, la livraison, le paiement), une seule page sur ordinateur. L'adresse se propose toute seule pendant qu'il écrit. Hors de la zone de 100 km, on le lui dit tout de suite. **Il ne choisit jamais de date** : il dit les jours où il est chez lui en général (« le mardi ou le jeudi, le matin »), et on lui écrit noir sur blanc qu'on l'appelle pour fixer la date ensemble.
3. Le bouton dit « Commander et payer X € » (obligatoire). Avec la clé myPOS, il part sur la page de paiement ; sans la clé, la maison le rappelle et il règle par carte.
4. `/merci` : son **bon de commande** au nom de la maison, à télécharger en PDF, et la suite étape par étape.
5. Un e-mail de confirmation avec le bon de commande en pièce jointe (la 2e page est le formulaire de rétractation demandé par la loi).
6. `/suivi` : il retrouve sa commande avec son numéro et son e-mail, ou avec le lien de l'e-mail.

Des oreillers sans literie : le panier demande d'appeler (règle écrite sur le rayon « Oreillers et couettes »). Pour l'enlever : `oreillersSeuls` dans `lib/boutique.ts` et la même ligne dans `functions/api/commande.ts`.

## Ce que voit la maison

- Un e-mail à chaque commande, avec le bon en PDF, l'adresse, l'étage, et les jours où le client est chez lui.
- `/gestion` : l'appli « Commandes » de la boutique, à mettre sur l'écran d'accueil du téléphone. La boutique a un lien à elle (`/gestion?cle=…`) : elle l'ouvre, elle met la page sur l'écran d'accueil, et l'appli s'ouvre ensuite toute seule. Ni mot de passe ni code. Pour obtenir ce lien : ouvrir `/gestion` et toucher « Recevoir mon lien », il part à `CONTACT_TO`. Lien perdu ou vu par quelqu'un d'autre : changer `GESTION_MDP` dans Cloudflare, l'ancien ne marche plus.
  - Quatre onglets : « À appeler », « À livrer » (jour par jour, avec le trajet), « Terminées », et « Boutique » (voir plus bas). Dans une commande, on appelle, on touche le jour et l'heure, on valide : le client reçoit la date par e-mail, et un SMS tout prêt est proposé.
  - « C'est payé », « C'est livré » et « Annuler » demandent toujours une confirmation. Une commande terminée peut être remise à faire.
- `/gestion/essai` : la même appli avec des clients inventés, pour apprendre et pour la montrer. Rien n'est envoyé, rien n'est gardé.
- La date limite est écrite sur chaque commande : 30 jours après l'achat, comme dans les conditions de vente.

## Réglages à faire dans Cloudflare (une seule fois)

Pages > le projet > Settings.

| Nom | Où | À quoi ça sert |
| --- | --- | --- |
| `RESEND_API_KEY` | Variables, secret | Envoyer les e-mails. Sert aussi à signer les liens de suivi. |
| `CONTACT_TO` | Variables | L'adresse qui reçoit les commandes. |
| `CONTACT_FROM` | Variables | L'expéditeur, sur le domaine vérifié chez Resend. |
| `COMMANDES` | Bindings > KV namespace | La mémoire des commandes (2 ans), pour le suivi et la page `/gestion`. À créer une fois : Storage & databases > KV > Create, nom `literie-commandes`, puis la relier ici sous le nom `COMMANDES` et relancer une mise en ligne. Sans elle, tout part quand même par e-mail, mais `/suivi` et `/gestion` restent fermés. |
| `GA_ID`, `ADS_ID` | GitHub, Actions > Variables | Google Analytics (`G-…`) et Google Ads (`AW-…`). |
| `ADS_APPEL`, `ADS_DEMANDE`, `ADS_COMMANDE` | GitHub, Actions > Variables | Les étiquettes des trois conversions Google Ads : un numéro touché, une demande envoyée, une commande (avec son montant). |
| `GESTION_MDP` | Variables, secret | Facultatif. N'importe quels mots : les changer change le lien de la boutique et ferme les téléphones déjà connectés. |
| `MYPOS_CONFIG` | Variables, secret | La clé donnée par myPOS (Checkout > Integration > Configuration Pack). |
| `MYPOS_TEST` | Variables | `1` pour essayer avec les cartes de test de myPOS. À enlever le jour de l'ouverture. |

Côté myPOS : Stores > eCommerce > créer une boutique (nom, adresse du site, euros), méthode « Checkout API ». L'adresse est le domaine seul, en https, sans page derrière : il faut donc que le vrai domaine soit branché avant. myPOS vérifie la boutique, jusqu'à 5 jours ouvrés. Supprimer la clé chez myPOS coupe le paiement tout de suite.

Ensuite, dans `data/site.ts`, passer `paiementEnLigne` à `true` : c'est ce qui affiche le paiement par carte.

Tout tient dans l'offre gratuite de Cloudflare : une commande demande moins de 10 ms de calcul, et le PDF est fabriqué sans bibliothèque.

## Ce que la boutique change elle-même

Dans `/gestion`, onglet « Boutique » : le prix de chaque taille, « Épuisé » pour un article, le message de la bande jaune, les horaires, et « Votre accès » (couper l'ancien lien et en recevoir un neuf).

- **Ses réglages passent avant `data/catalogue.ts`.** Pour changer un prix qu'elle a déjà touché, il faut le faire dans `/gestion`, pas dans le code. Ce qu'elle a réglé se lit sur `/api/reglages`.
- Gardés dans Cloudflare (`COMMANDES`, clé `reglages`). Chaque page les lit en s'ouvrant (`components/Direct.tsx`) : un prix changé est sur le site en une minute au plus, sans refaire le site et sans aucune clé. Quelques fois par jour, `.github/workflows/reglages.yml` refait quand même le site s'il y a du nouveau, pour Google et pour les prix cités dans les textes des villes ; `outils/reglages.mjs` les recopie dans `data/reglages.json` juste avant. Le fichier du dépôt reste vide.
- Un e-mail part à la boutique à chaque changement, avec l'ancien et le nouveau prix.
- Si un prix change pendant qu'un client commande, sa commande est arrêtée et on lui montre le nouveau prix.
- Le code : `components/patron/Boutique.tsx` (l'écran), `lib/reglages.ts`, `lib/direct.ts` (pose les réglages sur le catalogue), `lib/reglages-serveur.ts` (vérifie et garde), `functions/api/reglages.ts` (la lecture).

## Avant d'ouvrir la boutique

La liste est dans `docs/avant-ouverture.md`.

## Les fichiers

- `components/boutique/Commande.tsx`, `Merci.tsx`, `BonDeCommande.tsx`, `Suivi.tsx` : les pages.
- `components/patron/` : l'appli de la boutique (`Patron.tsx` la liste, `Fiche.tsx` une commande, `Entrer.tsx` pour redemander son lien). Style : `app/patron.css`. Son nom et ses icônes : `public/appli/`.
- `lib/bon.ts` : ce que contient une commande, et le PDF. `lib/pdf.ts` : le petit moteur PDF. `public/bon/` et `data/bon-pdf.json` : le début du PDF, déjà préparé.
- `functions/api/` : `commande.ts` (reçoit), `paiement.ts` (réponse de myPOS), `suivi.ts`, `gestion.ts`. Les prix sont toujours relus dans le catalogue, jamais pris dans le navigateur.

## Les formulaires et les e-mails

| Le client… | Il reçoit | La boutique reçoit |
| --- | --- | --- |
| demande à être rappelé (prénom, numéro) | « C'est noté » à l'écran, avec le numéro qui va l'appeler | « À rappeler : Luc, 06… », avec la page qu'il regardait |
| écrit depuis Contact | la même chose à l'écran, et un e-mail s'il a laissé son adresse | « Message : Marie, 06… » |
| demande un prix | un e-mail avec l'article en photo et la suite | « Prix à donner : Sophie, 06… », avec l'article, la taille et l'adresse |
| commande | la confirmation, la suite, le bon en PDF | « Nouvelle commande », ce qu'il faut faire, l'adresse, la date limite |
| paie par carte | « C'est payé, merci » et le bon | « Paiement en cours », puis « Commande payée » |
| a sa date fixée dans `/gestion` | la date, et quoi préparer | rien, c'est la boutique qui l'a fixée |
| renonce | l'accusé de réception daté (obligatoire) | « Rétractation », et le délai pour rembourser |

- Les textes : `lib/courriels-commande.ts` et `lib/courriels-messages.ts`. La mise en page : `lib/courriel.ts`. Les images : `public/mail/` (l'en-tête est une seule image, pour rester lisible en mode sombre).
- Si un envoi échoue, le client garde ce qu'il a écrit et voit le numéro à appeler.
- Rien ne part tant que `RESEND_API_KEY`, `CONTACT_TO` et `CONTACT_FROM` ne sont pas réglés dans Cloudflare.


## L'habillage des e-mails

Les images sont dans `public/mail/` : `c-*.jpg` (bandeaux du client), `m-*.jpg` (bandeaux de la boutique), `i-*.png` (icônes), une vignette par article. Le titre du bandeau est dans l'image : pour le changer, il faut refaire l'image et changer aussi son texte dans `BANDEAUX`, dans `lib/courriel.ts`.
