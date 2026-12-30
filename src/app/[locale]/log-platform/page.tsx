import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LogHero } from "@/components/log-platform/log-hero";
import { LogInspectorSection } from "@/components/log-platform/log-inspector-section";
import { SdkWorkbenchSection } from "@/components/log-platform/sdk-workbench-section";
import { DevWaitlistSection } from "@/components/log-platform/dev-waitlist-section";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "logPlatform.meta" });
  return {
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
    alternates: {
      canonical: `/${locale}/log-platform`,
      languages: {
        tr: "/tr/log-platform",
        en: "/en/log-platform",
        de: "/de/log-platform",
        "x-default": "/tr/log-platform"
      }
    }
  };
}

export default async function LogPlatformPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "logPlatform.meta" });

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://lognory.com"
  ).replace(/\/$/, "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Lognory Log Platform",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web, Linux, Windows, macOS",
    inLanguage: ["tr", "en", "de"],
    url: `${siteUrl}/${locale}/log-platform`,
    description: t("description")
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main id="main-content">
        <LogHero />
        <LogInspectorSection />
        <SdkWorkbenchSection />
        <DevWaitlistSection />
      </main>
      <SiteFooter />
    </>
  );
}
