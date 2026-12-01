import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import { INDEX_ROBOTS, NOINDEX_ROBOTS, buildJsonLd, resolveUrls } from "./scripts/seo.js";

// Preenche os metadados do index.html a partir de landing.data.json e de VITE_SITE_URL.
// Sem domínio público, as linhas que dependem de URL absoluta (canonical, og:url, og:image)
// são omitidas e a página sai com "noindex" até o domínio ser configurado.
function seoHtml(urls) {
  return {
    name: "seo-html",
    transformIndexHtml(html) {
      const data = JSON.parse(readFileSync("./landing.data.json", "utf8"));
      const escape = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
      const jsonLd = JSON.stringify(buildJsonLd(data, urls)).replace(/</g, "\\u003c");
      let out = html
        .replaceAll("__BASE__", urls.base)
        .replaceAll("__ROBOTS__", urls.indexable ? INDEX_ROBOTS : NOINDEX_ROBOTS)
        .replaceAll("__SEO_TITLE__", escape(data.seo.title))
        .replaceAll("__SEO_DESCRIPTION__", escape(data.seo.description))
        .replaceAll("__SEO_IMAGE_ALT__", escape(data.seo.socialImageAlt))
        .replaceAll("__SITE_NAME__", escape(data.project.displayName))
        .replace("<!--json-ld-->", `<script type="application/ld+json">${jsonLd}</script>`);
      if (urls.pageUrl) out = out.replaceAll("__SITE_URL__", urls.pageUrl).replaceAll("__ASSET_URL__", urls.assetUrl);
      else out = out.split("\n").filter((line) => !line.includes("__SITE_URL__") && !line.includes("__ASSET_URL__")).join("\n");
      return out;
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const urls = resolveUrls(process.env.VITE_SITE_URL || env.VITE_SITE_URL);
  return {
    base: urls.base,
    plugins: [react(), seoHtml(urls)],
  };
});
