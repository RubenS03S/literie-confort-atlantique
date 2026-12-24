// Vérifie le site fabriqué (dossier out) : liens et images qui existent, un seul grand titre par page, titres et descriptions,
// et la liste de ce qui reste à compléter avant l'ouverture. npm run controle
import fs from "node:fs";
import path from "node:path";

const O = path.resolve("out");
if (!fs.existsSync(O)) throw new Error("Lancez d'abord : npm run build");
const tout = fs.readdirSync(O, { recursive: true }).map(String);
const fichiers = new Set(tout.map((f) => "/" + f.split(path.sep).join("/")));
const pages = tout.filter((f) => f.endsWith(".html") && !f.startsWith("_next") && !/(^|\/)(404|_not-found)\.html$/.test(f));
const existe = (u) => {
  const p = decodeURI(u.split(/[?#]/)[0]);
  return p === "/" || p === "" || fichiers.has(p) || fichiers.has(p + ".html");
};
const fautes = [];
const vides = new Map();
const titres = new Map();
for (const f of pages) {
  const h = fs.readFileSync(path.join(O, f), "utf8");
  const corps = h.slice(h.indexOf("<body"), h.indexOf("<script", h.indexOf("</footer>")) + 1 || undefined);
  const dit = (x) => fautes.push(`${f} : ${x}`);
  for (const [, u] of corps.matchAll(/href="(\/[^"]*)"/g)) if (!existe(u)) dit(`lien vers une page qui n'existe pas, ${u}`);
  for (const [, u] of corps.matchAll(/(?:src|srcSet|srcset)="([^"]*)"/g))
    for (const x of u.split(",")) {
      const s = x.trim().split(" ")[0];
      if (s.startsWith("/") && !existe(s)) dit(`image introuvable, ${s}`);
    }
  const h1 = (corps.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1 && !/gestion|merci|suivi|commander/.test(f)) dit(`${h1} grand titre au lieu d'un`);
  for (const [t] of corps.matchAll(/<img(?![^>]*\balt=)[^>]*>/g)) dit(`image sans texte de remplacement, ${t.slice(0, 80)}`);
  const titre = h.match(/<title>([^<]*)/)?.[1] || "";
  const desc = h.match(/<meta name="description" content="([^"]*)"/)?.[1] || "";
  if (!titre) dit("pas de titre");
  if (!desc && !/gestion|merci|suivi/.test(f)) dit("pas de description");
  if (titres.has(titre)) dit(`même titre que ${titres.get(titre)}`);
  titres.set(titre, f);
  if (/—/.test(corps.replace(/<script[\s\S]*?<\/script>/g, ""))) dit("un tiret long dans le texte");
  if (/prix d'exemple|prix d&#x27;exemple/.test(corps)) dit("un prix d'exemple sur le vrai site");
  for (const [, x] of corps.matchAll(/class="a-completer">([\s\S]*?)<\/mark>/g)) {
    const t = x.replace(/<!-- -->|<[^>]*>/g, "");
    vides.set(t, [...(vides.get(t) || []), "/" + f.replace(/\.html$/, "")]);
  }
}
console.log(`${pages.length} pages regardées.`);
if (vides.size) {
  console.log("\nÀ remplir avant d'ouvrir (data/site.ts) :");
  for (const [t, p] of vides) console.log(`- ${t.replace(/^À compléter\s*:\s*/, "")} (${[...new Set(p)].join(", ")})`);
}
if (fautes.length) {
  console.log(`\nÀ CORRIGER (${fautes.length}) :`);
  console.log(
    [...new Set(fautes)]
      .slice(0, 60)
      .map((x) => "- " + x)
      .join("\n"),
  );
  process.exit(1);
}
console.log("\nTout est bon.");
