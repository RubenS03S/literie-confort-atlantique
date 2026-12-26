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
// Les pages des villes : le texte propre à chacune, et ce qui se ressemble d'une ville à l'autre (suites de cinq mots)
const villes = pages
  .filter((f) => /^literie-[^/]+\.html$/.test(f))
  .map((f) => {
    const h = fs.readFileSync(path.join(O, f), "utf8");
    const morceau = (re) => (h.match(re) || [""])[0];
    const t =
      (
        (h.match(/<section class="bloc ville-mots[^"]*">[\s\S]*?<\/section>/g) || []).join(" ") +
        morceau(/<div class="faq-pile">[\s\S]*?<\/section>/) +
        morceau(/<p class="ville-autour">[\s\S]*?<\/p>/)
      )
        .replace(/<[^>]*>/g, " ")
        .toLowerCase()
        .match(/[a-zà-ÿœ0-9]+/g) || [];
    return { f, mots: t.length, suites: new Set(t.slice(4).map((_, i) => t.slice(i, i + 5).join(" "))) };
  });
let pire = [0, ""];
for (const a of villes) {
  if (a.mots < 600) fautes.push(`${a.f} : seulement ${a.mots} mots propres à la ville`);
  for (const b of villes)
    if (a.f < b.f) {
      const commun = [...a.suites].filter((x) => b.suites.has(x)).length / Math.min(a.suites.size, b.suites.size);
      if (commun > pire[0]) pire = [commun, `${a.f} et ${b.f}`];
      if (commun > 0.15) fautes.push(`${a.f} : ${Math.round(commun * 100)} % du texte ressemble à ${b.f}`);
    }
}
console.log(`${pages.length} pages regardées.`);
if (villes.length)
  console.log(
    `${villes.length} pages de villes : ${Math.min(...villes.map((v) => v.mots))} à ${Math.max(...villes.map((v) => v.mots))} mots propres à chacune, ressemblance maximum ${(pire[0] * 100).toFixed(1)} % (${pire[1]}).`,
  );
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
