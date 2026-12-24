// Construit la maquette (une seule page) à partir des VRAIS composants du site : node demo/build.mjs <dossier>
import { build } from "esbuild"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), O = path.resolve(process.argv[2] || "maquette");
fs.rmSync(O, { recursive: true, force: true }); fs.mkdirSync(O, { recursive: true });
const D = (f) => path.join(R, "demo", f);
await build({ entryPoints: { app: D("main.tsx") }, bundle: true, minify: true, format: "esm", outdir: O, jsx: "automatic", loader: { ".woff2": "dataurl" }, target: "es2022", splitting: true, chunkNames: "[name]-[hash]",
  define: { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_DEMO": '"1"', "process.env.NEXT_PUBLIC_GA_ID": '""', "process.env.NEXT_PUBLIC_ADS_ID": '""', "process.env.NEXT_PUBLIC_ADS_COMMANDE": '""' },
  plugins: [{ name: "maquette", setup(b) {
    b.onResolve({ filter: /^next\/link$/ }, () => ({ path: D("link.tsx") }));
    b.onResolve({ filter: /^@\/lib\/enregistrer$/ }, () => ({ path: D("enregistrer.ts") }));
    b.onResolve({ filter: /^@\/lib\/nav$/ }, () => ({ path: D("nav.ts") }));
    b.onResolve({ filter: /data\/(catalogue|site)$/ }, (a) => a.importer.includes(`${path.sep}demo${path.sep}`) && a.path.startsWith("../data") && !a.importer.endsWith("main.tsx") ? null : ({ path: D(a.path.split("/").pop() + ".ts") }));
    b.onResolve({ filter: /^\/bon\// }, (a) => ({ path: a.path.slice(1), external: true }));
    b.onResolve({ filter: /^@\// }, (a) => { const p = path.join(R, a.path.slice(2)); return { path: [".ts", ".tsx", ""].map((x) => p + x).find((x) => fs.existsSync(x)) }; });
    b.onLoad({ filter: /\.tsx?$/ }, (a) => a.path.includes("node_modules") ? null : ({ contents: fs.readFileSync(a.path, "utf8").replace(/(["`]|, )\/(chambre\/|photos\/|villes\/|guides\/|chiffres\/|bon\/|logo-)/g, "$1$2"), loader: a.path.endsWith("x") ? "tsx" : "ts" }));
  } }] });
fs.writeFileSync(path.join(O, "index.html"), `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Boutique literie</title><meta name="claude:search" content="Maquette complète de boutique en ligne de literie. On compose son lit couche par couche dans un studio bleu nuit, on compare mousse et latex, on fait bouger un fauteuil releveur avec sa télécommande, puis on commande. Accueil, rayons, fiches produits, guides, villes, panier, commande."><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#15305f"><link rel="stylesheet" href="app.css"></head><body><div id="app"><p style="padding:40px;text-align:center">Ouverture de la boutique…</p></div><script type="module" src="app.js"></script></body></html>`);
fs.cpSync(path.join(R, "public/photos"), path.join(O, "photos"), { recursive: true }); fs.cpSync(path.join(R, "public/villes"), path.join(O, "villes"), { recursive: true }); fs.cpSync(path.join(R, "public/guides"), path.join(O, "guides"), { recursive: true }); fs.cpSync(path.join(R, "public/chiffres"), path.join(O, "chiffres"), { recursive: true }); fs.cpSync(path.join(R, "public/bon"), path.join(O, "bon"), { recursive: true }); fs.rmSync(path.join(O, "bon/bon.bin")); fs.cpSync(path.join(R, "public/lit-net"), path.join(O, "lit-net"), { recursive: true }); for (const f of ["logo-320.webp", "logo-640.webp"]) fs.copyFileSync(path.join(R, "public", f), path.join(O, f));
for (const d of ["couette", "chambre"]) if (fs.existsSync(path.join(R, "public", d))) fs.cpSync(path.join(R, "public", d), path.join(O, d), { recursive: true });
