import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://lognory.com").replace(
    /\/$/,
    ""
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const languageAlternates = routing.locales.reduce<Record<string, string>>(
    (acc, locale) => {
      acc[locale] = `${siteUrl}/${locale}`;
      return acc;
    },
    {}
  );

  return routing.locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified,
    changeFrequency: "weekly",
    priority: locale === routing.defaultLocale ? 1.0 : 0.9,
    alternates: {
      languages: {
        ...languageAlternates,
        "x-default": `${siteUrl}/${routing.defaultLocale}`
      }
    }
  }));
}
