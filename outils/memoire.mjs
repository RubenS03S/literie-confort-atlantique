// Branche la mémoire des commandes (Cloudflare KV, gratuit) au site. Lancé par GitHub à chaque mise en ligne ; ne fait rien si c'est déjà branché.
// Sans elle, « Suivre ma commande » et la page /gestion restent fermées. Les autres réglages du site ne sont jamais touchés.
const { CLOUDFLARE_API_TOKEN: jeton, CLOUDFLARE_ACCOUNT_ID: compte } = process.env;
const SITE = "literie-confort-atlantique",
  RESERVE = "literie-commandes";

const api = async (chemin, methode = "GET", corps) => {
  const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${compte}${chemin}`, {
    method: methode,
    headers: { Authorization: `Bearer ${jeton}`, "Content-Type": "application/json" },
    body: corps && JSON.stringify(corps),
  });
  const j = await r.json().catch(() => ({}));
  if (!j.success) throw new Error(`${methode} ${chemin.replace(/[0-9a-f]{32}/g, "…")} : ${r.status} ${(j.errors || []).map((e) => e.message).join(", ")}`);
  return j.result;
};

if (!jeton || !compte) console.log("Mémoire des commandes : pas de clé Cloudflare ici, rien à faire.");
else
  try {
    const reglages = (await api(`/pages/projects/${SITE}`)).deployment_configs.production,
      avant = Object.keys(reglages.env_vars || {}).sort();
    if (reglages.kv_namespaces?.COMMANDES) console.log("Mémoire des commandes : déjà branchée.");
    else {
      const reserves = await api("/storage/kv/namespaces?per_page=100");
      const id = (reserves.find((x) => x.title === RESERVE) || (await api("/storage/kv/namespaces", "POST", { title: RESERVE }))).id;
      const apres = await api(`/pages/projects/${SITE}`, "PATCH", {
        deployment_configs: {
          production: {
            kv_namespaces: { ...reglages.kv_namespaces, COMMANDES: { namespace_id: id } },
            ...(reglages.wrangler_config_hash ? { wrangler_config_hash: reglages.wrangler_config_hash } : {}),
          },
        },
      });
      const p = apres.deployment_configs.production,
        memes =
          Object.keys(p.env_vars || {})
            .sort()
            .join() === avant.join();
      console.log(
        `Mémoire des commandes : ${p.kv_namespaces?.COMMANDES ? "branchée" : "PAS branchée"}. ${avant.length} autres réglages, ${memes ? "inchangés" : "À VÉRIFIER"}.`,
      );
    }
  } catch (e) {
    // la mise en ligne continue : les commandes arrivent quand même par e-mail
    console.log(
      `Mémoire des commandes : pas branchée. ${e.message}\nIl faut le droit « Workers KV Storage : modifier » sur la clé Cloudflare de GitHub, ou la brancher à la main (docs/achat.md).`,
    );
  }
