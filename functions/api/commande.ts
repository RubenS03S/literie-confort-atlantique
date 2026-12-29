// Fonction Cloudflare Pages : reçoit les commandes, les messages et les rétractations du site.
// Une commande : 1. vérifiée et chiffrée ici (les prix viennent de data/catalogue.ts, jamais du navigateur) ; 2. gardée dans KV si COMMANDES est branché ;
// 3. envoyée à la maison par e-mail avec le bon en PDF ; 4. puis, selon le cas, le client part payer chez myPOS ou reçoit sa confirmation.
// Réglages dans Cloudflare (Settings > Variables and secrets, et Bindings) : voir docs/achat.md.
import "../../lib/serveur";
import { A_VENDRE } from "../../data/catalogue";
import { type Commande, type LigneBon, MOMENTS, numeroNeuf, SEMAINE } from "../../lib/bon";
import { appliquer } from "../../lib/direct";
import { lus } from "../../lib/reglages-serveur";
import { permis, ranger } from "../../lib/commandes";
import { esc, quand, siteDe, type Env } from "../../lib/courriel";
import { aLaMaison, auClient, piece } from "../../lib/courriels-commande";
import { type Message, messageClient, messageMaison, pageDe, retractation } from "../../lib/courriels-messages";
import { achat, cleDe, jeton, montant } from "../../lib/mypos";
import { CP_ZONE } from "../../data/zone";
import { verifierCp } from "../../lib/zone";

const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  const f = await request.formData(),
    json = (request.headers.get("accept") || "").includes("application/json");
  const va = (p: string) => Response.redirect(new URL(p, request.url).toString(), 303),
    rep = (o: unknown, status: number, p: string) => (json ? Response.json(o, { status, headers: { "Cache-Control": "no-store" } }) : va(p));
  if (f.get("site_web")) return rep({ erreur: "champs" }, 400, "/merci"); // robot
  // un robot ne peut pas inonder la boutique de fausses demandes : 15 par heure et par adresse
  if (env.COMMANDES && !(await permis(env.COMMANDES, "o:" + (request.headers.get("cf-connecting-ip") || "?"), 15, 3600)))
    return rep({ erreur: "reseau" }, 429, "/contact?erreur=1");
  const v = (k: string, max = 160) =>
    String(f.get(k) || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, max);

  // Rétractation en ligne (obligatoire depuis le 19 juin 2026) : accusé de réception immédiat, daté.
  if (v("type") === "retractation") {
    if (!v("nom") || !v("commande") || !MAIL.test(v("email"))) return va("/retractation?erreur=1");
    const parti = await retractation(
      { nom: v("nom"), commande: v("commande"), produits: v("produits", 600), mail: v("email"), le: quand() },
      env,
      siteDe(request.url),
    );
    return va(parti ? "/merci?message=1" : "/retractation?erreur=1");
  }

  const tel = v("telephone", 30),
    mail = MAIL.test(v("email")) ? v("email") : "",
    type = v("type");
  if (tel.replace(/\D/g, "").length < 9) return rep({ erreur: "champs" }, 400, (type === "commande" ? "/commander" : "/contact") + "?erreur=tel");
  // les prix de la boutique, à l'instant même
  if (env.COMMANDES) await lus(env.COMMANDES).then(appliquer, () => {});
  // Le panier : on ne garde que les produits et les tailles qui existent, avec leur vrai prix.
  let lignes: LigneBon[] = [];
  try {
    const brut: unknown = JSON.parse(String(f.get("panier") || "[]").slice(0, 4000));
    if (Array.isArray(brut))
      lignes = brut.slice(0, 20).flatMap((l) => {
        const p = A_VENDRE.find((x) => x.slug === l?.slug),
          t = p?.tailles.find((x) => x.dimensions === l?.dim),
          qte = Math.floor(Number(l?.qte));
        return p && t && t.prix !== null && qte >= 1 && qte <= 9
          ? [{ slug: p.slug, nom: p.nom, dim: t.dimensions, qte, prix: t.prix, ...(t.eco ? { eco: t.eco } : {}) }]
          : [];
      });
  } catch {
    /* panier illisible : on traite comme une demande de conseil */
  }

  // la boutique a changé un prix pendant que le client commandait : il doit payer celui qu'il a vu, donc on lui montre le nouveau d'abord
  if (type === "commande" && f.has("total") && Number(v("total")) !== lignes.reduce((s, l) => s + l.prix * l.qte, 0))
    return rep({ erreur: "prix" }, 409, "/commander");

  // Une demande : message, rappel, ou produit sans prix.
  if (type !== "commande" || !lignes.length) {
    const z = CP_ZONE[v("cp", 5)],
      secteur = z ? `(secteur ${z[1]})` : ""; // un code postal couvre souvent plusieurs communes
    const m: Message = {
      prix: type === "commande",
      nom: v("nom"),
      tel,
      mail,
      produit: v("produit"),
      taille: v("taille"),
      adresse: [v("adresse"), `${v("cp")} ${v("ville") || secteur}`.trim()].filter(Boolean).join(", "),
      reprise: v("reprise"),
      texte: String(f.get("message") || "")
        .trim()
        .slice(0, 2000),
      page: pageDe(request.headers.get("referer")),
    };
    const site = siteDe(request.url),
      parti = await messageMaison(m, env, site);
    if (parti && mail) await messageClient(m, env, site); // la confirmation n'empêche jamais le message d'arriver
    return va(parti ? "/merci?message=1" : (m.prix ? "/commander" : "/contact") + "?erreur=1");
  }

  // Une vraie commande. Des oreillers sans literie : on en parle d'abord au téléphone (le site ne propose pas de les commander).
  if (lignes.every((l) => A_VENDRE.find((p) => p.slug === l.slug)?.rayon === "oreillers-couettes")) return rep({ erreur: "champs" }, 400, "/commander");
  const cp = v("cp", 5),
    z = verifierCp(cp),
    liste = (k: string, ok: string[]) =>
      v(k)
        .split(",")
        .filter((x) => ok.includes(x));
  if (!mail || v("nom").length < 2 || v("adresse").length < 3 || !/^\d{5}$/.test(cp) || !v("ville") || v("cgv") !== "oui")
    return rep({ erreur: "champs" }, 400, "/commander?erreur=champs");
  if (z.etat === "non") return rep({ erreur: "zone" }, 400, "/commander?erreur=zone");
  const cle = z.etat === "oui" ? cleDe(env.MYPOS_CONFIG) : null,
    total = lignes.reduce((s, l) => s + l.prix * l.qte, 0); // on ne fait payer en ligne que si on est sûr de pouvoir livrer
  const c: Commande = {
    n: numeroNeuf(),
    le: new Date().toISOString(),
    etat: cle ? "attente" : "recue",
    nom: v("nom", 80),
    telephone: tel,
    email: mail,
    adresse: v("adresse"),
    cp,
    ville: v("ville", 80),
    etage: v("etage", 40) || undefined,
    ascenseur: v("ascenseur", 3) || undefined,
    jours: liste("jours", SEMAINE),
    moments: liste("moments", MOMENTS),
    reprise: v("reprise") !== "non",
    detail: v("detail", 240) || undefined,
    lignes,
    total,
  };
  await ranger(env.COMMANDES, c);
  const pj = await piece(c, env, request.url);
  if (!(await aLaMaison(c, env, pj, cle ? "attente" : "recue", siteDe(request.url)))) return rep({ erreur: "reseau" }, 502, "/commander?erreur=1");
  if (cle) {
    // le navigateur part sur la page myPOS avec ces champs signés
    const j = await jeton({ n: c.n, m: montant(total), e: mail, q: c.nom.slice(0, 60), t: tel }, cle),
      pay = await achat({ cle, test: env.MYPOS_TEST === "1", site: new URL(request.url).origin, numero: c.n, lignes, total, jeton: j });
    if (json) return Response.json({ paiement: pay, commande: c }, { headers: { "Cache-Control": "no-store" } });
    return new Response(
      `<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><title>Paiement</title><body><form method="post" action="${pay.url}">${pay.champs.map(([k, x]) => `<input type="hidden" name="${esc(k)}" value="${esc(x)}">`).join("")}<button>Aller à la page de paiement</button></form><script>document.forms[0].submit()</script></body></html>`,
      { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
    );
  }
  // on attend la réponse : la page Merci ne promet l'e-mail que s'il est vraiment parti
  const confirme = await auClient(c, env, pj, "recue", siteDe(request.url));
  return rep({ commande: c, confirme }, 200, "/merci");
};
