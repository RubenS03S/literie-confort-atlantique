# Literie Confort Atlantique — site

Next.js 15 (export statique) + Cloudflare Pages. Vente de literie à Nantes, livraison et installation gratuites à 100 km.

- `data/site.ts` : infos de l'entreprise (téléphone à venir, paiement en ligne à brancher)
- `data/catalogue.ts` : rayons et produits (⚠️ produits d'exemple à remplacer par la liste de William)
- `data/villes.ts` : pages villes (`/literie-<ville>`)
- `functions/api/commande.ts` : commandes et messages → e-mails Resend (paiement myPOS à brancher)
- `docs/` : mots-clés, design, prompt Emergent

Commandes : `npm install`, `npm run build` (le site sort dans `out/`).
