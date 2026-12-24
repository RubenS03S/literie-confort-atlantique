// Fonction Cloudflare Pages : les réponses de myPOS après un paiement par carte.
//   ?q=recu   : myPOS prévient le site (de serveur à serveur). C'est le SEUL message qui prouve qu'une commande est payée.
//   ?q=ok     : le client revient après avoir payé -> page Merci
//   ?q=annule : le client a renoncé ou la carte est refusée -> son panier et son adresse sont gardés
import "../../lib/serveur";
import { eur, type Commande } from "../../lib/bon";
import { lire, ranger } from "../../lib/commandes";
import { cadre, envoyer, esc, ligne, NOM, siteDe, type Env } from "../../lib/courriel";
import { aLaMaison, auClient, piece } from "../../lib/courriels-commande";
import { cleDe, lisJeton, verifie, type Champs } from "../../lib/mypos";

export const onRequest = async ({ request, env }: { request: Request; env: Env }) => {
  const u = new URL(request.url),
    q = u.searchParams.get("q"),
    vers = (p: string) => Response.redirect(new URL(p, request.url).toString(), 303),
    OK = () => new Response("OK", { status: 200, headers: { "Content-Type": "text/plain" } });
  if (q === "annule") return vers("/commander?annule=1");
  if (q === "ok") return vers("/merci?paye=" + encodeURIComponent((u.searchParams.get("c") || "").replace(/[^\w-]/g, "")));
  const cle = cleDe(env.MYPOS_CONFIG);
  if (q !== "recu" || request.method !== "POST" || !cle) return new Response("Introuvable", { status: 404 });
  const champs = [...(await request.formData()).entries()].map(([k, v]) => [k, String(v)]) as Champs,
    c = Object.fromEntries(champs),
    j = await lisJeton(u.searchParams.get("t"), cle);
  // Signature fausse, autre commande ou autre montant : on refuse, et myPOS annule le paiement tout seul.
  if (!(await verifie(champs, cle)) || !j || c.OrderID !== j.n || Number(c.Amount) !== Number(j.m) || c.Currency !== "EUR")
    return new Response("Refusé", { status: 400 });
  const annule = c.IPCmethod === "IPCPurchaseRollback";
  if (!annule && c.IPCmethod !== "IPCPurchaseNotify") return new Response("Refusé", { status: 400 });

  // La commande est gardée : on la marque payée et tout le monde reçoit le bon avec le cachet « Payé ».
  const o = await lire(env.COMMANDES, j.n);
  if (o && !annule) {
    if (o.paye) return OK(); // myPOS peut prévenir deux fois
    const p: Commande = { ...o, etat: o.livraison ? "jour" : "payee", paye: new Date().toISOString() };
    await ranger(env.COMMANDES, p);
    const pj = await piece(p, env, request.url),
      site = siteDe(request.url);
    if (!(await aLaMaison(p, env, pj, "payee", site))) await aLaMaison(p, env, [], "payee", site);
    await auClient(p, env, pj, "payee", site);
    return OK();
  }
  if (o && annule) await ranger(env.COMMANDES, { ...o, etat: "recue", paye: undefined });

  // Sans commande gardée (KV pas branché) : l'essentiel par e-mail.
  const prix = eur(Number(j.m)),
    detail = `<table width="100%" cellpadding="0" cellspacing="0">${ligne("Commande", esc(j.n), true)}${ligne("Montant", prix, true)}${ligne("Client", esc(j.q || ""))}${ligne("Téléphone", esc(j.t || ""))}${ligne("Référence myPOS", esc(c.IPC_Trnref || ""))}</table>`;
  const envoi = (to: string, subject: string, html: string) =>
    envoyer(env, { from: env.CONTACT_FROM, to: [to], subject, html })
      .then((r) => r.ok)
      .catch(() => false);
  const titre = annule ? "Paiement annulé" : "Commande payée",
    corps = cadre(
      titre,
      detail +
        `<p style="font-size:16px;line-height:1.7;">${annule ? "myPOS a annulé ce paiement. Le client n'est pas débité : appelez-le." : "Le détail de la commande est dans l'e-mail reçu juste avant. Appelez le client pour fixer la date."}</p>`,
    );
  if (!(await envoi(env.CONTACT_TO, `${annule ? "⚠️ Paiement annulé" : "✅ Payée"} : ${j.n}, ${prix}`, corps)))
    await envoi(env.CONTACT_TO, `${titre} : ${j.n}, ${prix}`, corps);
  if (!annule && j.e)
    await envoi(
      j.e,
      `C'est payé, merci - ${NOM}`,
      cadre(
        "Votre commande est payée",
        `<p style="font-size:16px;">Bonjour ${esc((j.q || "").split(" ")[0])},</p><p style="font-size:16px;line-height:1.7;">On a bien reçu votre paiement. On vous appelle pour fixer la date de livraison avec vous.</p>${detail}<p style="font-size:16px;line-height:1.7;">Vous avez 14 jours après la livraison pour changer d'avis.</p>`,
      ),
    );
  return OK();
};
