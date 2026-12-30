import { setRequestLocale, getTranslations } from "next-intl/server";
import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { DailyFlowSection } from "@/components/daily-flow-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { SectorsSection } from "@/components/sectors-section";
import { FaqSection } from "@/components/faq-section";
import { WaitlistSection } from "@/components/waitlist-section";
import { DeveloperBridge } from "@/components/developer-bridge";
import { SiteFooter } from "@/components/site-footer";

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "meta" });

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://lognory.com"
  ).replace(/\/$/, "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Lognory",
        url: `${siteUrl}/${locale}`
      },
      {
        "@type": "SoftwareApplication",
        name: "Lognory",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        inLanguage: ["tr", "en", "de"],
        url: `${siteUrl}/${locale}`,
        description: t("description")
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <DailyFlowSection />
        <HowItWorksSection />
        <SectorsSection />
        <FaqSection />
        <WaitlistSection />
        <DeveloperBridge />
      </main>
      <SiteFooter />
    </>
  );
}
