# Literie Confort Atlantique, la boutique

Vente de literie à Nantes, livrée et installée à 100 km. Elle marche comme une boutique de vêtements (un menu à gauche, des catégories, une taille, un panier). Le thème est la vague jaune et bleue du logo. Chaque article a sa couleur et son mot géant, et le reste se passe dans une chambre bleue, au soleil.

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
| Photos de chaque article, catégories du menu, « Pour aller avec » | `data/images.ts` |
| La page de chaque article : ses mesures sur la photo, ses quatre points forts, ses questions | `data/pages-articles.ts` |
| Textes des guides et des villes | `data/guides.ts`, `data/villes.ts` |
| Couleurs, polices, arrondis, couleur de chaque article | `app/globals.css` (tout en haut) |
| Les articles du haut de l'accueil : ordre, mot géant, phrase, image | `data/vitrine.ts` |
| La vague du logo, les titres et leur ruban, les quatre promesses | `app/vague.css` (les tracés : `lib/vague.ts`, les textes : `data/promesses.ts`) |
| Le catalogue et les pages des articles | `app/article.css` |
| Le menu | `app/menu.css` |
| Joindre la boutique : la case « Une question ? », la pastille avec le numéro, la feuille « Être rappelé » | `app/joindre.css` |
| Le pied de page et la carte des cookies | `app/pied.css` |
| Le haut de l'accueil et les deux fauteuils | `app/vitrine.css` |
| « Comment ça se passe » | `app/jour.css` |
| Les questions, « Qui sommes-nous » | `app/faq.css`, `app/qui.css` |
| Panier et commande | `app/achat.css` |
| « Composez votre lit » | `app/composer.css` |
| Le lit en direct et les chiffres qui roulent | `app/lit.css` |

## Les pages

- L'accueil : `components/Accueil.tsx`
- Une catégorie : `components/PageRayon.tsx`
- Un article : `components/PageArticle.tsx`. Le haut (photos, taille, prix, bouton, numéro) : `components/Fiche.tsx`. La bande de photos qu'on fait glisser et ses petites images : `components/Photos.tsx`
- Le haut de l'accueil, où on glisse d'un article à l'autre : `components/Vitrine.tsx`
- Les quatre promesses : `components/Promesses.tsx` en grand sur l'accueil, `components/Avantages.tsx` en petit ailleurs. La vague entre deux parties : `components/Vague.tsx`. Un titre et son ruban : `components/Titre.tsx`
- Les deux fauteuils en grand : `components/Fauteuils.tsx`
- « Qui sommes-nous » : `components/QuiSommesNous.tsx`. Les questions : `components/Questions.tsx`, dépliées par `Volets.tsx`
- Les deux matelas en grand, sur la page des matelas : `components/Affiche.tsx`. L'article seul devant son mot géant : `components/Poster.tsx`
- Une case de la boutique (la photo dans une chambre, le nom, ce que c'est, les tailles, le prix, le bouton) : `components/Carte.tsx`, rangée par `components/Grille.tsx`. Toute la case mène à la page de l'article. Tailles, prix et bouton d'achat : `components/Achat.tsx`. La ligne sous le nom : `quoi`, dans `data/vitrine.ts`
- De quoi joindre la boutique, juste sous les articles sur toutes les pages : `components/Rappel.tsx` (le numéro, et le formulaire « On vous rappelle »). Partout ailleurs, `components/Joindre.tsx` : le téléphone de l'en-tête, la pastille avec le numéro en bas de l'écran du téléphone, et la feuille « Une question ? »
- Le lit en direct de la page d'un article : `components/LitEnDirect.tsx`
- La carte de livraison : `components/Zone.tsx`. « Comment ça se passe », la même chambre le matin et le soir, séparés par la vague qu'on glisse, et trois étapes à lire : `components/CommentCaSePasse.tsx`
- Le fauteuil et sa télécommande : `components/FauteuilPositions.tsx`
- La vague qui passe d'une page à l'autre : `components/Passage.tsx`, `components/Maree.tsx` et `lib/passage.ts`. Les photos chargées un peu d'avance : `components/Avance.tsx`
- L'en-tête : `components/Entete.tsx`. Le menu, trois vagues qui arrivent de la gauche : `components/Menu.tsx`. La ligne des catégories : `components/Rayons.tsx`
- Le pied de page : `components/Pied.tsx`
- La feuille qui monte du bas, pour la taille puis « C'est dans votre panier » : `components/FeuilleTaille.tsx`
- La carte des cookies : `components/Cookies.tsx`. Elle attend que rien ne s'anime à l'écran (liste `SCENES`) : sur l'accueil, elle ne vient qu'après « Tout est compris »
- Une ville, un guide, une page de service, une page légale : `PageVille.tsx`, `PageGuide.tsx`, `PageService.tsx`, `Legal.tsx`
- Le panier, la commande, le suivi, la page du patron : `components/boutique/`

## À savoir

- La branche `main` met le site en ligne toute seule. On travaille sur `boutique-elegante`.
- Avant d'ouvrir : `docs/avant-ouverture.md`. L'achat et ses réglages : `docs/achat.md`. Pour Emergent : `REGLES-EMERGENT.md` et `docs/prompt-emergent.md`.
- La maquette avec des prix d'exemple : `node demo/build.mjs maquette`. Le dossier `demo/` ne part pas en ligne.
