import type { MetadataRoute } from "next";

function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://lognory.com").replace(
    /\/$/,
    ""
  );
}

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"]
      }
    ],
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
