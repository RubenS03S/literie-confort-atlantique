import path from "node:path";
import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages pré-rendues en HTML (export statique) : idéal pour Google et Cloudflare Pages.
  output: "export",
  images: { unoptimized: true },
  // CSS écrit directement dans la page : plus de fichier CSS qui bloque l'affichage
  experimental: { inlineCss: true },
  trailingSlash: false,
  webpack: (config) => {
    config.resolve.alias["@"] = dir;
    return config;
  },
};
export default nextConfig;
