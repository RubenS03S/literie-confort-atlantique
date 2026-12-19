// Fonction Cloudflare Pages : reçoit les commandes et les messages du site, et envoie les e-mails avec Resend.
//   1. à William : la commande complète (produit, taille, adresse, reprise) avec un bouton Appeler
//   2. au client, s'il a donné son e-mail : la confirmation et la suite
// Variables à définir dans Cloudflare (Settings > Variables and secrets) :
//   RESEND_API_KEY : clé API Resend (compte williamchasagrande44@gmail.com)
//   CONTACT_TO     : adresse qui reçoit les commandes
//   CONTACT_FROM   : "Literie Confort Atlantique <contact@literie-confort-atlantique.fr>" (domaine à vérifier dans Resend)
// ⚠️ Paiement myPOS : à brancher ici (création de la page de paiement myPOS Checkout) une fois les clés de William récupérées.
interface Env { RESEND_API_KEY: string; CONTACT_TO: string; CONTACT_FROM: string }

const NOM = "Literie Confort Atlantique";
const SITE = "https://literie-confort-atlantique.fr";
const BLEU = "#1d3a6b";
const OR = "#b8902f";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

const ligne = (label: string, valeur: string, fort = false) => valeur ? `
  <tr><td style="padding:9px 0;border-bottom:1px solid #e3e6ee;">
    <div style="font-size:12px;color:#5b6478;font-weight:600;text-transform:uppercase;">${label}</div>
    <div style="font-size:${fort ? 18 : 16}px;color:#1d2433;font-weight:${fort ? 700 : 500};white-space:pre-wrap;">${valeur}</div>
  </td></tr>` : "";

const cadre = (titre: string, contenu: string) => `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"></head>
<body style="margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#f7f8fb;">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:20px 10px;">
<table width="600" cellpadding="0" cellspacing="0" style="background:#fff;max-width:600px;width:100%;border-radius:12px;overflow:hidden;">
<tr><td style="background:${BLEU};padding:24px 20px;text-align:center;">
  <div style="font-size:13px;font-weight:700;color:${OR};letter-spacing:2px;">${NOM.toUpperCase()}</div>
  <h1 style="margin:8px 0 0;font-size:22px;color:#fff;">${titre}</h1>
</td></tr>
<tr><td style="padding:24px 20px;">${contenu}</td></tr>
<tr><td style="background:#122545;padding:18px;text-align:center;color:#c9d3e8;font-size:13px;">${NOM} · Le confort au meilleur prix<br><a href="${SITE}" style="color:${OR};">literie-confort-atlantique.fr</a></td></tr>
</table></td></tr></table></body></html>`;

const envoyer = (env: Env, corps: Record<string, unknown>) => fetch("https://api.resend.com/emails", {
  method: "POST",
  headers: { Authorization: `Bearer ${(env.RESEND_API_KEY || "").trim()}`, "Content-Type": "application/json" },
  body: JSON.stringify(corps),
});

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  const f = await request.formData();
  if (f.get("site_web")) return Response.redirect(new URL("/merci", request.url).toString(), 303); // robot
  const cles = ["type", "produit", "taille", "nom", "telephone", "email", "adresse", "cp", "ville", "reprise", "message"];
  const v: Record<string, string> = {};
  for (const k of cles) v[k] = String(f.get(k) || "").trim().slice(0, 2000);
  if (v.telephone.replace(/\D/g, "").length < 9) {
    return Response.redirect(new URL((v.type === "commande" ? "/commander" : "/contact") + "?erreur=tel", request.url).toString(), 303);
  }
  const commande = v.type === "commande";
  const tel = v.telephone.replace(/[^\d+]/g, "");
  const emailClient = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email) ? v.email : "";
  const produit = v.produit ? v.produit.replace(/-/g, " ") : "Conseil demandé (pas encore de produit choisi)";

  const r = await envoyer(env, {
    from: env.CONTACT_FROM, to: [env.CONTACT_TO], reply_to: emailClient || undefined,
    subject: commande ? `🛏️ Nouvelle commande – ${v.ville || "?"}` : `✉️ Nouveau message – ${v.nom}`,
    html: cadre(commande ? "Nouvelle commande" : "Nouveau message", `<table width="100%" cellpadding="0" cellspacing="0">
      ${commande ? ligne("Produit", esc(produit), true) + ligne("Taille", esc(v.taille)) : ""}
      ${ligne("Nom", esc(v.nom), true)}
      ${ligne("Téléphone", `<a href="tel:${esc(tel)}" style="color:${BLEU};">${esc(v.telephone)}</a>`, true)}
      ${ligne("E-mail", esc(v.email || "Non fourni"))}
      ${ligne("Adresse de livraison", esc([v.adresse, [v.cp, v.ville].filter(Boolean).join(" ")].filter(Boolean).join(", ")))}
      ${commande ? ligne("Reprise de l'ancienne literie", v.reprise === "non" ? "Non" : "Oui") : ""}
      ${ligne("Message", esc(v.message))}
    </table>
    <p style="text-align:center;margin-top:20px;"><a href="tel:${esc(tel)}" style="background:${BLEU};color:#fff;padding:13px 24px;border-radius:8px;text-decoration:none;font-weight:700;">📞 Appeler ${esc(v.nom.split(" ")[0])}</a></p>`),
  });

  if (r.ok && emailClient) {
    try {
      await envoyer(env, {
        from: env.CONTACT_FROM, to: [emailClient],
        subject: commande ? `Votre commande est bien reçue – ${NOM}` : `Votre message est bien reçu – ${NOM}`,
        html: cadre(commande ? "Votre commande est bien reçue ✅" : "Votre message est bien reçu ✅", `
          <p style="font-size:16px;">Bonjour ${esc(v.nom.split(" ")[0])},</p>
          <p style="font-size:15px;line-height:1.7;">Merci ! ${commande ? "On vous rappelle rapidement pour confirmer votre commande, le paiement et le jour de livraison." : "On vous rappelle rapidement."}</p>
          ${commande ? `<table width="100%" cellpadding="0" cellspacing="0">${ligne("Produit", esc(produit))}${ligne("Taille", esc(v.taille))}${ligne("Livraison", esc([v.cp, v.ville].join(" ")))}</table>
          <p style="font-size:15px;line-height:1.7;">Livraison, installation et reprise de l'ancienne literie : c'est gratuit.</p>` : ""}
          <p style="font-size:15px;">À très bientôt,<br><strong>${NOM}</strong></p>`),
      });
    } catch { /* la confirmation n'empêche jamais la commande d'arriver */ }
  }
  return Response.redirect(new URL(r.ok ? "/merci" : (commande ? "/commander" : "/contact") + "?erreur=1", request.url).toString(), 303);
};
