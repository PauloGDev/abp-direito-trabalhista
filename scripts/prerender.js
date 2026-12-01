// Pré-renderiza a landing page na saída do build (dist/) e gera robots.txt e sitemap.xml.
// Executado por `npm run build`, depois do build do cliente e do build SSR (dist-ssr/).
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { loadEnv } from "vite";
import { resolveUrls } from "./seo.js";

const root = process.cwd();
const dist = resolve(root, "dist");
const ssrDir = resolve(root, "dist-ssr");
const env = loadEnv("production", root, "");
const urls = resolveUrls(process.env.VITE_SITE_URL || env.VITE_SITE_URL);
const data = JSON.parse(readFileSync(resolve(root, "landing.data.json"), "utf8"));

const { render } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);
const appHtml = render();

const indexPath = resolve(dist, "index.html");
const template = readFileSync(indexPath, "utf8");
if (!template.includes('<div id="root"></div>')) throw new Error(`Ponto de montagem #root não encontrado em ${indexPath}.`);
writeFileSync(indexPath, template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`));

rmSync(resolve(dist, "robots.txt"), { force: true });
rmSync(resolve(dist, "sitemap.xml"), { force: true });

if (urls.pageUrl) {
  const today = new Date().toISOString().slice(0, 10);
  writeFileSync(resolve(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${urls.pageUrl}/</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n</urlset>\n`);
  if (urls.base === "/") {
    writeFileSync(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${urls.pageUrl}/sitemap.xml\n`);
  } else {
    // robots.txt e 404 só valem na raiz do domínio, que pertence ao site principal.
    rmSync(resolve(dist, "404.html"), { force: true });
    console.log(`[prerender] Publicação em subpasta (${urls.base}). Adicione ao robots.txt do domínio: Sitemap: ${urls.pageUrl}/sitemap.xml`);
  }
} else {
  // Rastreamento liberado para que o "noindex" do HTML seja lido; sem sitemap até existir domínio.
  writeFileSync(resolve(dist, "robots.txt"), "User-agent: *\nAllow: /\n");
  console.warn("\n[prerender] VITE_SITE_URL não definida: página com noindex, sem canonical, sem Open Graph absoluto e sem sitemap.xml. NÃO está pronta para indexação.");
}

const blocking = [];
if (!data.professional.oab) blocking.push("OAB do Dr. Moisés Noronha");
if (!/^\d{12,13}$/.test(String(data.contact.whatsapp || "").replace(/\D/g, ""))) blocking.push("WhatsApp oficial (o formulário não encaminha contatos)");
if (!urls.pageUrl) blocking.push("domínio público (VITE_SITE_URL)");
if (blocking.length) console.warn(`[prerender] Publicação BLOQUEADA. Pendências: ${blocking.join("; ")}. Ver SEO.md.\n`);

rmSync(ssrDir, { recursive: true, force: true });
console.log(`[prerender] dist/index.html pré-renderizado (${appHtml.length} caracteres de conteúdo).`);
