import { routes } from "./seo-routes";

export const siteUrl = "https://kunaris.ca";
export const languages = { en: "en-CA", fr: "fr-CA", zh: "zh-Hans" };

export function localizedUrl(locale, slug = "") {
  return siteUrl + ((locale === "en" ? "" : "/" + locale) + slug || "/");
}

export function languageAlternates(slug) {
  return {
    ...Object.fromEntries(Object.entries(languages).map(([locale, language]) => [language, localizedUrl(locale, slug)])),
    "x-default": localizedUrl("en", slug),
  };
}

export function seoMetadata(locale, slug, title, description, options = {}) {
  title = title.replace(/Kunaris 星初创意/g, "Kunaris · 坤瑞");
  const url = options.singleLanguage ? siteUrl + slug : localizedUrl(locale, slug);
  const alternates = options.singleLanguage
    ? { canonical: url }
    : { canonical: url, languages: languageAlternates(slug) };
  const images = [{ url: "/kunaris-sphere.png", alt: "Kunaris" }];
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates,
    openGraph: { type: "website", url, siteName: "Kunaris Education & Media", title, description, locale: { en: "en_CA", fr: "fr_CA", zh: "zh_CN" }[locale], images },
    twitter: { card: "summary_large_image", title, description, images },
    robots: options.noindex ? { index: false, follow: options.follow !== false } : { index: true, follow: true },
  };
}

export function routeMetadata(locale, slug) {
  const route = routes[slug];
  if (!route || !route[locale]) throw new Error("Missing SEO metadata: " + locale + " " + slug);
  const [title, description] = route[locale];
  const brand = locale === "zh" ? "Kunaris · 坤瑞" : "Kunaris";
  return seoMetadata(locale, slug, title + " | " + brand, description, { noindex: route.noindex });
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": siteUrl + "/#organization",
      name: "Kunaris Education & Media Inc.",
      legalName: "Kunaris Education & Media Inc.",
      alternateName: ["Kunaris", "Kunaris · 坤瑞"],
      url: siteUrl + "/",
      logo: siteUrl + "/kunaris-sphere.png",
      description: "Canadian education and creative services company developing cultural and sports exchange opportunities.",
      email: "info@kunaris.ca",
      telephone: "+15065010069",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Centre Maillet, Bureau 312, 12 avenue Ben-Martin",
        addressLocality: "Saint-Basile",
        addressRegion: "NB",
        postalCode: "E7C 1E4",
        addressCountry: "CA",
      },
    },
    {
      "@type": "WebSite",
      "@id": siteUrl + "/#website",
      url: siteUrl + "/",
      name: "Kunaris Education & Media",
      alternateName: ["Kunaris", "Kunaris · 坤瑞"],
      publisher: { "@id": siteUrl + "/#organization" },
      inLanguage: Object.values(languages),
    },
  ],
};
