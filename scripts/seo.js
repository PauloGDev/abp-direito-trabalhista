// Funções de SEO compartilhadas entre vite.config.js e scripts/prerender.js.
// Fonte única dos dados: landing.data.json. Domínio: VITE_SITE_URL (.env.production).

export const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
export const NOINDEX_ROBOTS = "noindex, nofollow";

export function normalizeSiteUrl(value) {
  const url = String(value || "").trim().replace(/\/+$/, "");
  if (!url) return "";
  if (!/^https:\/\/[^/]+\.[^/]+/.test(url) || /localhost|127\.0\.0\.1|\[::1\]/.test(url)) {
    throw new Error(`VITE_SITE_URL inválida: "${url}". Use o domínio público com https, sem barra no final.`);
  }
  return url;
}

// pageUrl: endereço da página sem barra final; assetUrl: pasta dos arquivos públicos, com barra final;
// base: base do Vite ("/" na raiz do domínio ou "/subpasta/").
export function resolveUrls(siteUrlValue) {
  const pageUrl = normalizeSiteUrl(siteUrlValue);
  const base = pageUrl ? `${new URL(pageUrl).pathname.replace(/\/+$/, "")}/` : "/";
  return { pageUrl, assetUrl: pageUrl ? `${pageUrl}/` : "", base, indexable: Boolean(pageUrl) };
}

// JSON-LD gerado a partir do mesmo landing.data.json que alimenta o conteúdo visível.
// Campos não confirmados (OAB, telefone, endereço, área atendida) só entram quando preenchidos.
export function buildJsonLd(data, { pageUrl, assetUrl }) {
  const asset = (path) => (pageUrl ? `${assetUrl}${path.replace(/^\//, "")}` : undefined);
  const id = (hash) => (pageUrl ? `${pageUrl}/#${hash}` : `#${hash}`);
  const digits = String(data.contact.whatsapp || "").replace(/\D/g, "");
  const loc = data.location;
  const topics = ["Direito do Trabalho", ...data.services.map((service) => service.title)];

  const person = {
    "@type": "Person",
    "@id": id("moises-noronha"),
    name: data.professional.name.replace(/^Dr\.?\s+/i, ""),
    honorificPrefix: "Dr.",
    jobTitle: "Advogado",
    worksFor: { "@id": id("escritorio") },
    knowsAbout: ["Direito do Trabalho"],
  };
  if (data.professional.oab) {
    person.identifier = { "@type": "PropertyValue", propertyID: "OAB", value: data.professional.oab };
  }

  const legalService = {
    "@type": "LegalService",
    "@id": id("escritorio"),
    name: data.project.displayName,
    description: data.seo.description,
    url: pageUrl ? `${pageUrl}/` : undefined,
    logo: asset("images/logo-abp.png"),
    image: asset(data.seo.socialImage),
    telephone: /^\d{12,13}$/.test(digits) ? `+${digits}` : undefined,
    email: data.contact.email || undefined,
    knowsAbout: topics,
    employee: { "@id": id("moises-noronha") },
  };
  if (loc.address) {
    legalService.address = {
      "@type": "PostalAddress",
      streetAddress: loc.address,
      addressLocality: loc.addressLocality || undefined,
      addressRegion: loc.addressRegion || undefined,
      postalCode: loc.postalCode || undefined,
      addressCountry: "BR",
    };
  }
  if (loc.addressLocality) legalService.areaServed = { "@type": "City", name: loc.addressLocality };

  const website = {
    "@type": "WebSite",
    "@id": id("site"),
    name: data.project.displayName,
    url: pageUrl ? `${pageUrl}/` : undefined,
    inLanguage: "pt-BR",
    publisher: { "@id": id("escritorio") },
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": id("duvidas"),
    mainEntity: data.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  // Remove chaves undefined.
  return JSON.parse(JSON.stringify({ "@context": "https://schema.org", "@graph": [website, legalService, person, faqPage] }));
}
