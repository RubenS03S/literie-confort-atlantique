// Fonction Cloudflare Pages : les réponses de myPOS après un paiement par carte.
//   ?q=recu   : myPOS prévient le site (de serveur à serveur). C'est le SEUL message qui prouve qu'une commande est payée.
//   ?q=ok     : le client revient après avoir payé -> page Merci
//   ?q=annule : le client a renoncé ou la carte est refusée -> son panier et son adresse sont gardés
import "../../lib/serveur";
import { eur, type Commande } from "../../lib/bon";
import { lire, ranger } from "../../lib/commandes";
import {
  beauTel,
  boite,
  bouton,
  cadre,
  conseil,
  envoyer,
  esc,
  lienTel,
  ligne,
  lignes,
  NOM,
  onAppelle,
  p as para,
  petit,
  siteDe,
  type Env,
} from "../../lib/courriel";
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
    site = siteDe(request.url),
    detail = boite("Le paiement", lignes(ligne("Commande", esc(j.n)), ligne("Montant", prix), ligne("Référence myPOS", esc(c.IPC_Trnref || ""))));
  const envoi = (to: string, subject: string, html: string, reponse?: string) =>
    envoyer(env, { from: env.CONTACT_FROM, to: [to], reply_to: reponse, subject, html })
      .then((r) => r.ok)
      .catch(() => false);
  const qui = esc((j.q || "Le client").split(" ")[0]);
  const corps = cadre({
    titre: annule ? "Le paiement est annulé" : `${qui} a payé sa commande`,
    apercu: `${esc(j.n)}, ${prix}`,
    site,
    bandeau: annule ? "m-refus" : "m-payee",
    corps:
      conseil(
        "À faire",
        annule
          ? "Appelez le client. myPOS a annulé ce paiement, il n'est pas débité."
          : "Appelez pour fixer la date ensemble. L'adresse et les articles sont dans l'e-mail reçu juste avant.",
      ) +
      (j.t ? bouton(lienTel(j.t), `Appeler ${qui} : ${esc(beauTel(j.t))}`) : "") +
      detail,
  });
  const objet = `${annule ? "⚠️ Paiement annulé" : "✅ Commande payée"} : ${j.n}, ${prix}`;
  if (!(await envoi(env.CONTACT_TO, objet, corps, j.e || undefined))) await envoi(env.CONTACT_TO, objet, corps);
  if (!annule && j.e)
    await envoi(
      j.e,
      `C'est payé, merci - ${NOM}`,
      cadre({
        bandeau: "c-payee",
        titre: `Merci ${qui} !`,
        apercu: "Il reste à choisir la date de livraison ensemble.",
        site,
        corps:
          para(`On a bien reçu votre paiement de <b>${prix}</b>.`) +
          (j.t ? onAppelle(site, j.t) : "") +
          para("Au téléphone, on choisit la date de livraison ensemble.") +
          detail +
          petit("Vous avez 14 jours après la livraison pour changer d'avis, même si le matelas est déballé."),
      }),
      env.CONTACT_TO,
    );
  return OK();
};
