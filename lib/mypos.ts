// Paiement par carte avec myPOS Checkout, version 1.4. Documentation : https://developers.mypos.com/apis/checkout-api
// Une seule clé à coller dans Cloudflare : MYPOS_CONFIG, le « configuration package » donné par myPOS (magasin en ligne > intégration).
// Il contient le numéro du magasin (sid), le numéro client (cn), la clé privée (pk), le certificat de myPOS (pc) et l'index (idx).
export type Cle = { sid: string; cn: string; pk: string; pc: string; idx: string | number };
export type Champs = [string, string][];
export const cleDe = (paquet?: string): Cle | null => {
  try {
    const c = JSON.parse(new TextDecoder().decode(deB64(String(paquet || "").trim())));
    return c.sid && c.cn && c.pk && c.pc ? c : null;
  } catch {
    return null;
  }
};

const enB64 = (u: Uint8Array) => {
  let s = "";
  for (const x of u) s += String.fromCharCode(x);
  return btoa(s);
};
const deB64 = (s: string) => Uint8Array.from(atob(s.replace(/\s/g, "")), (c) => c.charCodeAt(0));
const octets = (s: string) => new TextEncoder().encode(s);
const pem = (p: string) => deB64(p.replace(/-----[^-]+-----/g, "").replace(/\\n/g, ""));
const bloc = (t: number, ...c: ArrayLike<number>[]) => {
  const n = c.reduce((k, x) => k + x.length, 0),
    l = n < 128 ? [n] : n < 256 ? [0x81, n] : [0x82, n >> 8, n & 255],
    r = new Uint8Array(1 + l.length + n);
  r[0] = t;
  r.set(l, 1);
  let i = 1 + l.length;
  for (const x of c) {
    r.set(x, i);
    i += x.length;
  }
  return r;
};
const RSA = [0x30, 0x0d, 0x06, 0x09, 0x2a, 0x86, 0x48, 0x86, 0xf7, 0x0d, 0x01, 0x01, 0x01, 0x05, 0x00],
  SHA = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };
/** Clé privée : myPOS la donne au format « RSA PRIVATE KEY », les navigateurs et Cloudflare veulent du PKCS#8. */
const pkcs8 = (p: string) => (p.includes("RSA PRIVATE") ? bloc(0x30, [2, 1, 0], RSA, bloc(4, pem(p))) : pem(p));
/** Clé publique rangée dans le certificat de myPOS. */
function publique(p: string) {
  const u = pem(p);
  if (!p.includes("CERTIFICATE")) return u;
  const lit = (i: number) => {
    let n = u[i + 1],
      d = i + 2;
    if (n & 0x80) {
      let k = n & 0x7f;
      n = 0;
      while (k--) n = n * 256 + u[d++];
    }
    return { t: u[i], i, d, f: d + n };
  };
  let x = lit(lit(lit(0).d).d);
  if (x.t === 0xa0) x = lit(x.f); // version, puis numéro de série
  for (let k = 0; k < 5; k++) x = lit(x.f); // algorithme, émetteur, dates, titulaire, clé
  return u.slice(x.i, x.f);
}
const aSigner = (v: string[]) => octets(enB64(octets(v.join("-"))));
export async function signe(champs: Champs, cle: Cle) {
  const k = await crypto.subtle.importKey("pkcs8", pkcs8(cle.pk), SHA, false, ["sign"]);
  return enB64(new Uint8Array(await crypto.subtle.sign(SHA, k, aSigner(champs.map((c) => c[1])))));
}
/** Vrai seulement si le message vient bien de myPOS et n'a pas été modifié. */
export async function verifie(champs: Champs, cle: Cle) {
  const s = champs.find(([k]) => k.toLowerCase() === "signature")?.[1];
  if (!s) return false;
  try {
    const k = await crypto.subtle.importKey("spki", publique(cle.pc), SHA, false, ["verify"]);
    return await crypto.subtle.verify(SHA, k, deB64(s), aSigner(champs.filter(([n]) => n.toLowerCase() !== "signature").map((c) => c[1])));
  } catch {
    return false;
  }
}
// Jeton glissé dans l'adresse de retour : on retrouve la commande sans base de données, et personne ne peut la changer.
const secret = async (cle: Cle) =>
  crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", octets("jeton" + cle.pk)), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
const url64 = (s: string) => s.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
  norm64 = (s: string) => s.replace(/-/g, "+").replace(/_/g, "/");
export type Jeton = { n: string; m: string; e?: string; q?: string; t?: string };
export async function jeton(o: Jeton, cle: Cle) {
  const d = url64(enB64(octets(JSON.stringify(o))));
  return d + "." + url64(enB64(new Uint8Array(await crypto.subtle.sign("HMAC", await secret(cle), octets(d)))));
}
export async function lisJeton(x: string | null, cle: Cle): Promise<Jeton | null> {
  try {
    const [d, s] = String(x).split(".");
    return (await crypto.subtle.verify("HMAC", await secret(cle), deB64(norm64(s)), octets(d))) ? JSON.parse(new TextDecoder().decode(deB64(norm64(d)))) : null;
  } catch {
    return null;
  }
}

const simple = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/×/g, "x")
    .replace(/œ/g, "oe")
    .replace(/[^\w .,/()+-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);
export const montant = (n: number) => n.toFixed(2);
/** Les champs à envoyer à la page de paiement, dans l'ordre signé. */
export async function achat(o: {
  cle: Cle;
  test: boolean;
  site: string;
  numero: string;
  lignes: { nom: string; dim: string; qte: number; prix: number }[];
  total: number;
  jeton: string;
}) {
  const r = `${o.site}/api/paiement?q=`,
    champs: Champs = [
      ["IPCmethod", "IPCPurchase"],
      ["IPCVersion", "1.4"],
      ["IPCLanguage", "FR"],
      ["SID", String(o.cle.sid)],
      ["WalletNumber", String(o.cle.cn)],
      ["Amount", montant(o.total)],
      ["Currency", "EUR"],
      ["OrderID", o.numero],
      ["URL_OK", `${r}ok&c=${o.numero}`],
      ["URL_Cancel", `${r}annule`],
      ["URL_Notify", `${r}recu&t=${o.jeton}`],
      ["CardTokenRequest", "0"],
      ["KeyIndex", String(o.cle.idx || 1)],
      ["PaymentParametersRequired", "3"],
      ["CartItems", String(o.lignes.length)],
      ...o.lignes.flatMap((l, i): Champs => [
        [`Article_${i + 1}`, simple(`${l.nom} ${l.dim}`)],
        [`Quantity_${i + 1}`, String(l.qte)],
        [`Price_${i + 1}`, montant(l.prix)],
        [`Currency_${i + 1}`, "EUR"],
        [`Amount_${i + 1}`, montant(l.prix * l.qte)],
      ]),
    ];
  champs.push(["Signature", await signe(champs, o.cle)]);
  return { url: o.test ? "https://www.mypos.com/vmp/checkout-test" : "https://www.mypos.com/vmp/checkout", champs };
}
