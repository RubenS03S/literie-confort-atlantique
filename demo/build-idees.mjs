// La page des idées : node demo/build-idees.mjs <dossier> [chemin de la copie noble]
import { build } from "esbuild"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), O = path.resolve(process.argv[2]), NOB = path.resolve(process.argv[3] || path.join(R, "../site-noble")), D = (f) => path.join(R, "demo", f);
fs.rmSync(O, { recursive: true, force: true }); fs.mkdirSync(O, { recursive: true });
const env = { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_DEMO": '"1"', "process.env.NEXT_PUBLIC_GA_ID": '""', "process.env.NEXT_PUBLIC_ADS_ID": '""', "process.env.NEXT_PUBLIC_ADS_COMMANDE": '""' };
await build({ entryPoints: { app: D("idees.tsx") }, bundle: true, minify: true, format: "esm", outdir: O, jsx: "automatic", loader: { ".woff2": "dataurl" }, target: "es2022", define: env, plugins: [{ name: "idees", setup(b) {
  b.onResolve({ filter: /^next\/link$/ }, () => ({ path: D("link.tsx") })); b.onResolve({ filter: /^@\/lib\/enregistrer$/ }, () => ({ path: D("enregistrer.ts") })); b.onResolve({ filter: /^@\/lib\/nav$/ }, () => ({ path: D("nav.ts") }));
  b.onResolve({ filter: /data\/(catalogue|site)$/ }, (a) => a.importer.includes(`${path.sep}demo${path.sep}`) && a.path.startsWith("../data") ? null : ({ path: D(a.path.split("/").pop() + ".ts") }));
  b.onResolve({ filter: /^\/(bon\/|coutil)/ }, (a) => ({ path: a.path.slice(1), external: true }));
  b.onResolve({ filter: /^@\// }, (a) => { const p = path.join(R, a.path.slice(2)); return { path: [".ts", ".tsx", ""].map((x) => p + x).find((x) => fs.existsSync(x)) }; });
} }] });
// pas de racine de site ici : les photos du panier se cherchent à côté de la page
fs.writeFileSync(path.join(O, "app.js"), fs.readFileSync(path.join(O, "app.js"), "utf8").replace(/(["`]|, )\/photos\//g, "$1photos/"));
await build({ entryPoints: { noble: path.join(NOB, "app/noble.css") }, bundle: true, minify: true, outdir: O, loader: { ".woff2": "dataurl" }, external: ["/coutil.webp"] });
fs.writeFileSync(path.join(O, "noble.css"), fs.readFileSync(path.join(O, "noble.css"), "utf8").replaceAll("/coutil.webp", "coutil.webp"));
fs.writeFileSync(path.join(O, "index.html"), `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Boutique literie, cinq idées</title><meta name="claude:search" content="Cinq sections de vente pour une boutique de matelas : appuyer sur le tissu avec la main, quinze nuits d'essai au clair de lune, le matelas qui vieillit sous un manche à balai, le lit qui se monte pièce par pièce avec son prix, la maison ouverte où chaque pièce montre son lit."><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#15305f"><link rel="stylesheet" href="app.css"><link rel="stylesheet" href="noble.css" id="noble" media="not all"></head><body><div id="app"><p style="padding:40px;text-align:center">Ouverture…</p></div><script type="module" src="app.js"></script></body></html>`);
for (const d of ["nuits", "main", "age", "pieces", "maison"]) fs.cpSync(path.join(R, "public", d), path.join(O, d), { recursive: true });
if (fs.existsSync(path.join(NOB, "public/coutil.webp"))) fs.copyFileSync(path.join(NOB, "public/coutil.webp"), path.join(O, "coutil.webp"));
// les photos du panier
for (const f of ["photos/detoure/matelas-mousse-21-cm.webp", "photos/detoure/matelas-latex-mal-de-dos.webp", "lit-net/pres-som.webp", "lit-net/pres-sur.webp", "lit-net/pres-ore.webp", "lit-net/m/pres-som.webp", "lit-net/m/pres-sur.webp", "lit-net/m/pres-ore.webp"]) { const s = path.join(R, "public", f); if (fs.existsSync(s)) { fs.mkdirSync(path.dirname(path.join(O, f)), { recursive: true }); fs.copyFileSync(s, path.join(O, f)); } }
