# L'achat, du panier à la livraison

## Ce que voit le client

1. Il ajoute au panier (tiroir), puis « Commander ».
2. `/commander` : trois écrans courts sur téléphone (son adresse, la livraison, le paiement), une seule page sur ordinateur. L'adresse se propose toute seule pendant qu'il écrit. Hors de la zone de 100 km, on le lui dit tout de suite.
3. Le bouton dit « Commander et payer X € » (obligatoire). Avec la clé myPOS, il part sur la page de paiement ; sans la clé, William le rappelle et il paie à la livraison ou par lien.
4. `/merci` : son **bon de commande** au nom de la maison, à télécharger en PDF, et la suite étape par étape.
5. Un e-mail de confirmation avec le bon de commande en pièce jointe (la 2e page est le formulaire de rétractation demandé par la loi).
6. `/suivi` : il retrouve sa commande avec son numéro et son e-mail, ou avec le lien de l'e-mail.

Des oreillers sans literie : le panier demande d'appeler (règle écrite sur le rayon « Oreillers et couettes »). Pour l'enlever : `oreillersSeuls` dans `lib/boutique.ts` et la même ligne dans `functions/api/commande.ts`.

## Ce que voit la maison

- Un e-mail à chaque commande, avec le bon en PDF, l'adresse, l'étage, les jours possibles.
- `/gestion` (mot de passe) : la liste des commandes. On fixe le jour de livraison (le client reçoit l'e-mail), on marque « livrée », on annule.

## Réglages à faire dans Cloudflare (une seule fois)

Pages > le projet > Settings.

| Nom | Où | À quoi ça sert |
| --- | --- | --- |
| `RESEND_API_KEY` | Variables, secret | Envoyer les e-mails. Sert aussi à signer les liens de suivi. |
| `CONTACT_TO` | Variables | L'adresse qui reçoit les commandes. |
| `CONTACT_FROM` | Variables | L'expéditeur, sur le domaine vérifié chez Resend. |
| `COMMANDES` | Bindings > KV namespace | Garder les commandes 2 ans, pour le suivi et la page de gestion. Sans lui, tout part quand même par e-mail, mais `/suivi` et `/gestion` restent fermés. |
| `GESTION_MDP` | Variables, secret | Le mot de passe de `/gestion`. Long, et jamais écrit dans le code. |
| `MYPOS_CONFIG` | Variables, secret | La clé donnée par myPOS (Checkout > Integration > Configuration Pack). |
| `MYPOS_TEST` | Variables | `1` pour essayer avec les cartes de test de myPOS. À enlever le jour de l'ouverture. |

Ensuite, dans `data/site.ts`, passer `paiementEnLigne` à `true` : c'est ce qui affiche le paiement par carte.

Tout tient dans l'offre gratuite de Cloudflare : une commande demande moins de 10 ms de calcul, et le PDF est fabriqué sans bibliothèque.

## Avant d'ouvrir la boutique

- [ ] Le prix de chaque produit, par taille (`data/catalogue.ts`). Sans prix, le bouton devient « Demander le prix ».
- [ ] L'**éco-participation** de chaque produit : champ `eco` à côté du prix, elle s'affiche alors partout toute seule. Le fournisseur de William donne les montants, et l'identifiant unique à écrire dans les conditions de vente.
- [ ] Le **médiateur de la consommation** : `mediateur` dans `data/site.ts` (obligatoire pour vendre aux particuliers).
- [ ] Le délai de livraison réel. Le bon de commande écrit « au plus tard 30 jours », c'est le délai de la loi quand rien n'est précisé.
- [ ] Une vraie commande d'essai à 1 € avec une carte, puis son remboursement.

## Les fichiers

- `components/boutique/Commande.tsx`, `Merci.tsx`, `BonDeCommande.tsx`, `Suivi.tsx`, `Gestion.tsx` : les pages.
- `lib/bon.ts` : ce que contient une commande, et le PDF. `lib/pdf.ts` : le petit moteur PDF. `public/bon/` et `data/bon-pdf.json` : le début du PDF, préparé par `outils/bon-prepare.py`.
- `functions/api/` : `commande.ts` (reçoit), `paiement.ts` (réponse de myPOS), `suivi.ts`, `gestion.ts`. Les prix sont toujours relus dans le catalogue, jamais pris dans le navigateur.
