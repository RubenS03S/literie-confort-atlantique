// Fonction Cloudflare Pages : reçoit les commandes, les messages et les rétractations du site.
// Une commande : 1. vérifiée et chiffrée ici (les prix viennent de data/catalogue.ts, jamais du navigateur) ; 2. gardée dans KV si COMMANDES est branché ;
// 3. envoyée à la maison par e-mail avec le bon en PDF ; 4. puis, selon le cas, le client part payer chez myPOS ou reçoit sa confirmation.
// Réglages dans Cloudflare (Settings > Variables and secrets, et Bindings) : voir docs/achat.md.
import "../../lib/serveur";
import { PRODUITS } from "../../data/catalogue";
import { type Commande, dateLongue, type LigneBon, MOMENTS, numeroNeuf, paris, SEMAINE } from "../../lib/bon";
import { ranger } from "../../lib/commandes";
import { bouton, cadre, envoyer, esc, ligne, NOM, siteDe, type Env } from "../../lib/courriel";
import { aLaMaison, auClient, piece } from "../../lib/courriels-commande";
import { achat, cleDe, jeton, montant } from "../../lib/mypos";
import { verifierCp } from "../../lib/zone";

const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  const f = await request.formData(),
    json = (request.headers.get("accept") || "").includes("application/json");
  const va = (p: string) => Response.redirect(new URL(p, request.url).toString(), 303),
    rep = (o: unknown, status: number, p: string) => (json ? Response.json(o, { status, headers: { "Cache-Control": "no-store" } }) : va(p));
  if (f.get("site_web")) return rep({ erreur: "champs" }, 400, "/merci"); // robot
  const v = (k: string, max = 160) =>
    String(f.get(k) || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, max);

  // Rétractation en ligne (obligatoire depuis le 19 juin 2026) : accusé de réception immédiat, daté.
  if (v("type") === "retractation") {
    if (!v("nom") || !v("commande") || !MAIL.test(v("email"))) return va("/retractation?erreur=1");
    const d = paris(new Date().toISOString()),
      quand = `${dateLongue(new Date().toISOString())} à ${d.toISOString().slice(11, 19).replace(":", " h ").replace(":", " min ")} s`;
    const detail = `<table width="100%" cellpadding="0" cellspacing="0">${ligne("Client", esc(v("nom")), true)}${ligne("Commande", esc(v("commande")))}${ligne("Produits", esc(v("produits", 600) || "Toute la commande"))}${ligne("Reçue le", quand)}${ligne("E-mail", esc(v("email")))}</table>`;
    const a = await envoyer(env, {
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: v("email"),
      subject: `Rétractation - ${v("nom")}`,
      html: cadre("Un client renonce à sa commande", detail),
    });
    const b = await envoyer(env, {
      from: env.CONTACT_FROM,
      to: [v("email")],
      subject: `Accusé de réception de votre rétractation - ${NOM}`,
      html: cadre(
        "Votre rétractation est bien reçue",
        `<p style="font-size:16px;">Gardez cet e-mail : il prouve la date de votre demande. On vous appelle pour organiser le retour.</p>${detail}`,
      ),
    });
    return va(a.ok && b.ok ? "/merci?message=1" : "/retractation?erreur=1");
  }

  const tel = v("telephone", 30),
    mail = MAIL.test(v("email")) ? v("email") : "",
    type = v("type");
  if (tel.replace(/\D/g, "").length < 9) return rep({ erreur: "champs" }, 400, (type === "commande" ? "/commander" : "/contact") + "?erreur=tel");
  // Le panier : on ne garde que les produits et les tailles qui existent, avec leur vrai prix.
  let lignes: LigneBon[] = [];
  try {
    const brut: unknown = JSON.parse(String(f.get("panier") || "[]").slice(0, 4000));
    if (Array.isArray(brut))
      lignes = brut.slice(0, 20).flatMap((l) => {
        const p = PRODUITS.find((x) => x.slug === l?.slug),
          t = p?.tailles.find((x) => x.dimensions === l?.dim),
          qte = Math.floor(Number(l?.qte));
        return p && t && t.prix !== null && qte >= 1 && qte <= 9
          ? [{ slug: p.slug, nom: p.nom, dim: t.dimensions, qte, prix: t.prix, ...(t.eco ? { eco: t.eco } : {}) }]
          : [];
      });
  } catch {
    /* panier illisible : on traite comme une demande de conseil */
  }

  // Une demande : message, rappel, ou produit sans prix.
  if (type !== "commande" || !lignes.length) {
    const cmd = type === "commande",
      prod = v("produit") ? v("produit").replace(/-/g, " ") : cmd ? "Conseil demandé (pas encore de produit choisi)" : "",
      n = tel.replace(/[^\d+]/g, "");
    const r = await envoyer(env, {
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: mail || undefined,
      subject: cmd ? `🛏️ Demande de prix - ${v("ville") || v("nom")}` : `✉️ Nouveau message - ${v("nom")}`,
      html: cadre(
        cmd ? "Demande de prix" : "Nouveau message",
        `<table width="100%" cellpadding="0" cellspacing="0">${ligne("Produit", esc(prod), true)}${ligne("Taille", esc(v("taille")))}${ligne("Nom", esc(v("nom")), true)}${ligne("Téléphone", esc(tel), true)}${ligne("E-mail", esc(mail || "Non fourni"))}${ligne("Adresse", esc([v("adresse"), `${v("cp")} ${v("ville")}`.trim()].filter(Boolean).join(", ")))}${cmd ? ligne("Ancienne literie", v("reprise") === "non" ? "Le client la garde" : "À reprendre") : ""}${ligne(
          "Message",
          esc(
            String(f.get("message") || "")
              .trim()
              .slice(0, 2000),
          ),
        )}</table><p style="text-align:center;margin-top:20px;">${bouton("tel:" + esc(n), "Appeler " + esc(v("nom").split(" ")[0]))}</p>`,
      ),
    }).catch(() => null);
    if (r?.ok && mail)
      await envoyer(env, {
        from: env.CONTACT_FROM,
        to: [mail],
        subject: `Votre message est bien reçu - ${NOM}`,
        html: cadre(
          "Votre message est bien reçu",
          `<p style="font-size:16px;">Bonjour ${esc(v("nom").split(" ")[0])},</p><p style="font-size:16px;line-height:1.7;">Merci ! On vous rappelle rapidement.</p><p style="font-size:16px;">À bientôt,<br><b>${NOM}</b></p>`,
        ),
      }).catch(() => null); // la confirmation n'empêche jamais le message d'arriver
    return va(r?.ok ? "/merci?message=1" : (cmd ? "/commander" : "/contact") + "?erreur=1");
  }

  // Une vraie commande. Des oreillers sans literie : on en parle d'abord au téléphone (le site ne propose pas de les commander).
  if (lignes.every((l) => PRODUITS.find((p) => p.slug === l.slug)?.rayon === "oreillers-couettes")) return rep({ erreur: "champs" }, 400, "/commander");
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
