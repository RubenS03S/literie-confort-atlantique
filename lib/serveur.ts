// À importer en premier dans chaque fonction Cloudflare : data/site.ts lit process.env, qui n'existe pas sur ce serveur.
(globalThis as { process?: unknown }).process ??= { env: {} };
export {};
