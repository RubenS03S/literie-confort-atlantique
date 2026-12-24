# L'achat, du panier à la livraison

## Ce que voit le client

1. Il touche sa taille et « Ajouter au panier » sur une affiche ou une case, puis « Commander » dans le panier. La boutique garde sa taille de lit pour la suite.
2. `/commander` : trois écrans courts sur téléphone (son adresse, la livraison, le paiement), une seule page sur ordinateur. L'adresse se propose toute seule pendant qu'il écrit. Hors de la zone de 100 km, on le lui dit tout de suite. **Il ne choisit jamais de date** : il dit les jours où il est chez lui en général (« le mardi ou le jeudi, le matin »), et on lui écrit noir sur blanc qu'on l'appelle pour fixer la date ensemble.
3. Le bouton dit « Commander et payer X € » (obligatoire). Avec la clé myPOS, il part sur la page de paiement ; sans la clé, William le rappelle et il paie à la livraison ou par lien.
4. `/merci` : son **bon de commande** au nom de la maison, à télécharger en PDF, et la suite étape par étape.
5. Un e-mail de confirmation avec le bon de commande en pièce jointe (la 2e page est le formulaire de rétractation demandé par la loi).
6. `/suivi` : il retrouve sa commande avec son numéro et son e-mail, ou avec le lien de l'e-mail.

Des oreillers sans literie : le panier demande d'appeler (règle écrite sur le rayon « Oreillers et couettes »). Pour l'enlever : `oreillersSeuls` dans `lib/boutique.ts` et la même ligne dans `functions/api/commande.ts`.

## Ce que voit la maison

- Un e-mail à chaque commande, avec le bon en PDF, l'adresse, l'étage, et les jours où le client est chez lui.
- `/gestion` : la liste des commandes. Rien à retenir pour entrer : on touche « Recevoir mon lien », le lien part à la boîte de la boutique, et la page reste ouverte sur l'appareil (30 jours, prolongés à chaque visite). Pour préparer une tournée, on touche « mardi » : seuls les clients disponibles le mardi restent. On ouvre une commande, on appelle, et on touche la date choisie ensemble : les prochaines dates qui tombent sur un jour du client sont déjà proposées. Le client reçoit alors la vraie date par e-mail. On marque « livrée », on annule.
- La date limite est écrite sur chaque commande : 30 jours après l'achat, comme dans les conditions de vente.

## Réglages à faire dans Cloudflare (une seule fois)

Pages > le projet > Settings.

| Nom | Où | À quoi ça sert |
| --- | --- | --- |
| `RESEND_API_KEY` | Variables, secret | Envoyer les e-mails. Sert aussi à signer les liens de suivi. |
| `CONTACT_TO` | Variables | L'adresse qui reçoit les commandes. |
| `CONTACT_FROM` | Variables | L'expéditeur, sur le domaine vérifié chez Resend. |
| `COMMANDES` | Bindings > KV namespace | La mémoire des commandes (2 ans), pour le suivi et la page `/gestion`. **Se branche toute seule** à la mise en ligne (`outils/memoire.mjs`). Sans elle, tout part quand même par e-mail, mais `/suivi` et `/gestion` restent fermés. |
| `GESTION_MDP` | Variables, secret | Facultatif : un mot de passe pour `/gestion`, en plus du lien envoyé par e-mail. |
| `MYPOS_CONFIG` | Variables, secret | La clé donnée par myPOS (Checkout > Integration > Configuration Pack). |
| `MYPOS_TEST` | Variables | `1` pour essayer avec les cartes de test de myPOS. À enlever le jour de l'ouverture. |

Ensuite, dans `data/site.ts`, passer `paiementEnLigne` à `true` : c'est ce qui affiche le paiement par carte.

Tout tient dans l'offre gratuite de Cloudflare : une commande demande moins de 10 ms de calcul, et le PDF est fabriqué sans bibliothèque.

## Avant d'ouvrir la boutique

La liste est dans `docs/avant-ouverture.md`.

## Les fichiers

- `components/boutique/Commande.tsx`, `Merci.tsx`, `BonDeCommande.tsx`, `Suivi.tsx`, `Gestion.tsx` : les pages.
- `lib/bon.ts` : ce que contient une commande, et le PDF. `lib/pdf.ts` : le petit moteur PDF. `public/bon/` et `data/bon-pdf.json` : le début du PDF, déjà préparé.
- `outils/memoire.mjs` : branche la mémoire des commandes à la mise en ligne, sans toucher aux autres réglages.
- `functions/api/` : `commande.ts` (reçoit), `paiement.ts` (réponse de myPOS), `suivi.ts`, `gestion.ts`. Les prix sont toujours relus dans le catalogue, jamais pris dans le navigateur.
