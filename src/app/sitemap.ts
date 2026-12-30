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

  const homeAlternates = routing.locales.reduce<Record<string, string>>(
    (acc, locale) => {
      acc[locale] = `${siteUrl}/${locale}`;
      return acc;
    },
    {}
  );

  const logPlatformAlternates = routing.locales.reduce<Record<string, string>>(
    (acc, locale) => {
      acc[locale] = `${siteUrl}/${locale}/log-platform`;
      return acc;
    },
    {}
  );

  const homeEntries: MetadataRoute.Sitemap = routing.locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified,
    changeFrequency: "weekly",
    priority: locale === routing.defaultLocale ? 1.0 : 0.9,
    alternates: {
      languages: {
        ...homeAlternates,
        "x-default": `${siteUrl}/${routing.defaultLocale}`
      }
    }
  }));

  const logPlatformEntries: MetadataRoute.Sitemap = routing.locales.map(
    (locale) => ({
      url: `${siteUrl}/${locale}/log-platform`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          ...logPlatformAlternates,
          "x-default": `${siteUrl}/${routing.defaultLocale}/log-platform`
        }
      }
    })
  );

  return [...homeEntries, ...logPlatformEntries];
}
