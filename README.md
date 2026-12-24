# Literie Confort Atlantique, la boutique

Vente de literie à Nantes, livrée et installée à 100 km. Elle marche comme une boutique de vêtements (un menu à gauche, des catégories, une taille, un panier), et tout se passe dans la même chambre bleue, au soleil.

Next.js 15 en export statique (dossier `out`), prévu pour Cloudflare Pages. Pas de base de données, pas de compte client.

## Lancer

```
npm install
npm run dev        # voir le site pendant qu'on travaille
npm run build      # fabriquer le site dans out/
npm run controle   # vérifier les liens, les images, les titres, et la liste de ce qui reste à remplir
```

## Où changer quoi

| Pour changer | Fichier |
| --- | --- |
| Téléphone, adresse, horaires, mentions, paiement | `data/site.ts` |
| Produits, tailles, prix, textes des catégories | `data/catalogue.ts` |
| Photos de chaque produit, affiches des matelas, vignettes du menu, « Pour aller avec » | `data/images.ts` |
| Textes des guides et des villes | `data/guides.ts`, `data/villes.ts` |
| Couleurs, polices, arrondis, couleurs des deux affiches | `app/globals.css` (tout en haut) |
| Panier et commande | `app/achat.css` |
| « Composez votre lit » | `app/composer.css` |
| Le lit en direct et les chiffres qui roulent | `app/lit.css` |

## Les pages

- L'accueil : `components/Accueil.tsx`
- Une catégorie : `components/PageRayon.tsx`
- Un produit : `components/Fiche.tsx`
- Les deux grandes affiches MOUSSE et LATEX : `components/Affiche.tsx` (l'image seule : `Scene.tsx`)
- Une case de la boutique : `components/Carte.tsx`, rangée par `components/Grille.tsx`. Prix et bouton d'achat : `components/Achat.tsx`
- Le lit en direct de la page produit : `components/LitEnDirect.tsx`
- La carte de livraison : `components/Zone.tsx`. Les trois étapes : `components/CommentCaSePasse.tsx`
- Le fauteuil et sa télécommande : `components/FauteuilPositions.tsx`
- Les passages sans coupure d'une page à l'autre : `components/Passage.tsx` et `lib/passage.ts`
- L'en-tête et le menu à gauche : `components/Entete.tsx`
- Le pied de page : `components/Pied.tsx`
- Le choix de la taille qui monte du bas : `components/FeuilleTaille.tsx`
- Une ville, un guide, une page de service, une page légale : `PageVille.tsx`, `PageGuide.tsx`, `PageService.tsx`, `Legal.tsx`
- Le panier, la commande, le suivi, la page du patron : `components/boutique/`

## À savoir

- La branche `main` met le site en ligne toute seule. On travaille sur `boutique-elegante`.
- Avant d'ouvrir : `docs/avant-ouverture.md`. L'achat et ses réglages : `docs/achat.md`. Pour Emergent : `REGLES-EMERGENT.md` et `docs/prompt-emergent.md`.
- La maquette avec des prix d'exemple : `node demo/build.mjs maquette`. Le dossier `demo/` ne part pas en ligne.
