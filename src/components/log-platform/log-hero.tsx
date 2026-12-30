import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface PillarItem {
  title: string;
  body: string;
}

export function LogHero() {
  const t = useTranslations("logPlatform.hero");
  const pillars = useTranslations("logPlatform").raw("pillars") as PillarItem[];

  return (
    <section
      aria-labelledby="log-platform-heading"
      className="border-b border-[#E2E8F0] bg-white px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t("backLink")}</span>
        </Link>

        <div className="mt-6 max-w-3xl space-y-5">
          <h1
            id="log-platform-heading"
            className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-5xl"
          >
            {t("heading")}
          </h1>

          <p className="max-w-[58ch] text-base leading-relaxed text-[#475569] sm:text-lg">
            {t("subtitle")}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button asChild variant="primary" size="lg">
              <a href="#dev-waitlist">
                <span>{t("ctaPrimary")}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>

            <Button asChild variant="outline" size="lg">
              <a href="#sdk">{t("ctaSecondary")}</a>
            </Button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#E2E8F0] pt-10 md:grid-cols-3">
          {pillars.map((pillar) => (
            <Card key={pillar.title} className="bg-[#F8FAFC] p-6">
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {pillar.body}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
