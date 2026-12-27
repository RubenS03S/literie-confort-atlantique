# Avant d'ouvrir la boutique

Les quatre premières lignes se remplissent dans `data/site.ts`. Tant qu'elles sont vides, elles s'affichent en jaune sur les pages légales, et `npm run controle` les rappelle.

- [ ] **Le jour de l'ouverture : enlever le bloc `/*` noindex en haut de `public/_headers`**, sinon le site reste invisible sur Google.
- [ ] (RNE mis en attendant ; à remplacer par le RCS dès que la vente de literie est ajoutée) `immatriculation` : le numéro et la ville du registre, écrits sur l'extrait d'immatriculation.
- [ ] `mediateur` : le nom, l'adresse et le site du médiateur de la consommation. Obligatoire pour vendre à des particuliers.
- [x] (client à ses frais, dit par William ; il manque une estimation du prix, sinon la boutique risque de devoir payer) `retours` : qui paie le retour quand un client change d'avis, et combien.
- [ ] `repMeubles` : l'identifiant unique « éléments d'ameublement », donné par l'éco-organisme ou le fournisseur.
- [ ] Le prix de chaque produit, par taille (`data/catalogue.ts`). Sans prix, la case dit « Prix sur demande » et le bouton « Demander le prix ».
- [ ] L'éco-participation de chaque produit : champ `eco` à côté du prix, elle s'affiche alors toute seule.
- [ ] Le paiement par carte : clé myPOS dans Cloudflare, puis `paiementEnLigne: true` (`docs/achat.md`).
- [ ] La mémoire des commandes branchée dans Cloudflare (`COMMANDES`, voir `docs/achat.md`). Sans elle, « Suivre ma commande » et `/gestion` restent fermés.
- [ ] Le nom de domaine validé dans Resend. **Tant qu'il ne l'est pas, les e-mails n'arrivent que dans la boîte du compte Resend** : le client reçoit son bon à l'écran, mais pas par e-mail.
- [ ] La boîte qui reçoit les commandes : `CONTACT_TO` dans Cloudflare. C'est aussi là que part le lien de l'appli `/gestion`, donc la vraie boîte de la boutique, et personne d'autre dedans.
- [ ] Google Analytics et Google Ads : variables `GA_ID` et `ADS_ID` dans GitHub (voir `docs/achat.md`). Dès qu'elles sont remplies, la petite carte des cookies apparaît, une fois le premier écran passé et jamais sur une partie qui s'anime (sur l'accueil : après « Tout est compris »). Sans elles, il n'y a rien à demander : elle reste cachée, sauf sur l'adresse de test (`….pages.dev`), pour la voir.
- [ ] Les conditions de vente relues par un professionnel du droit. Le texte est complet, mais ce n'est pas un avis d'avocat.
- [ ] La garantie des matelas (2 à 5 ans) et des sommiers (10 ans), donnée par William le 26/12/2026 (les fiches du fabricant disent 2 ans pour Confort 25 cm) : si c'est le fabricant qui la donne, sans supplément et sur tout le matelas, le label européen GARAN doit être affiché à côté du produit depuis le 27 septembre 2026. Demander au fournisseur.
- [ ] La notice européenne (`public/legal/`) : elle vient de la page officielle de l'Union européenne. La version vectorielle se télécharge sur commission.europa.eu, « EU notice and label product guarantees ».
- [ ] Une commande d'essai à 1 € avec une vraie carte, puis son remboursement.

## Photos
- [ ] Vérifier avec la maison que chaque photo montre bien le modèle vendu : les cinq matelas, surmatelas, oreiller.
- [ ] Prix à confirmer, taille par taille : matelas mousse en 70 et en 180 (deux prix reçus), tous les matelas en 160 sauf le mousse et le Confort, sommiers, oreiller. Ils se remplissent dans `data/catalogue.ts` (`prix: null` = « Prix sur demande »).
- [ ] Offre matelas + sommier à 285 € : quelle taille de lit ? À écrire dans `components/OffreEnsemble.tsx` (`TAILLE`).
- [ ] Terre d'Origine : est-il fabriqué en France ? Si oui, `francais: true` dans `data/catalogue.ts` et le drapeau s'affiche. S'il ne l'est pas, revoir les phrases « Matelas français » du site.
- [ ] Confirmer que les 15 tailles du Confort Premium se commandent toutes chez le fabricant.
- [ ] Avoir l'accord du fournisseur pour ses photos.
- [ ] Une vraie photo du sommier : c'est le seul article sans photo.

## Images fabriquées par ordinateur, à remplacer dès qu'il y a une vraie photo
Le sommier ; la chambre bleue et tout ce qui est dedans (lit, sommier, surmatelas, oreillers) ; les quatre objets des promesses (le camion aux couleurs de la maison, le lit, l'ancien matelas sur son diable, le matelas dans son film) ; « 2001 » en matelas ; la carte en forme de matelas ; le camion, l'escalier et la chambre des étapes de livraison. Les matelas, le surmatelas, l'oreiller et les fauteuils sur fond de couleur sont de vraies photos du fournisseur.
