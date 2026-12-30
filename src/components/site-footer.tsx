"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, routing, usePathname, type Locale } from "@/i18n/routing";
import { LognoryMark } from "@/components/lognory-mark";
import { cn } from "@/lib/utils";

export function SiteFooter() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const isLogPlatform = pathname.includes("/log-platform");

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-12 text-[#0F172A] sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 lg:flex-row lg:items-center">
        <div className="space-y-2.5">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <LognoryMark tone="dark" />
            <span className="font-display text-lg font-bold tracking-[-0.02em]">
              Lognory
            </span>
          </Link>
          <p className="max-w-md text-sm leading-relaxed text-[#475569]">
            {t("tagline")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#475569]">
          {!isLogPlatform ? (
            <>
              <a href="#neler-yapar" className="hover:text-[#0F172A]">
                {tn("whatItDoes")}
              </a>
              <a href="#nasil-calisir" className="hover:text-[#0F172A]">
                {tn("howItWorks")}
              </a>
              <a href="#sektorler" className="hover:text-[#0F172A]">
                {tn("sectors")}
              </a>
            </>
          ) : (
            <Link href="/" className="hover:text-[#0F172A]">
              {tn("backToAgents")}
            </Link>
          )}

          <Link href="/log-platform" className="text-[#2563EB] hover:underline">
            {tn("logPlatform")}
          </Link>

          <div className="flex items-center gap-1.5 border-l border-[#CBD5E1] pl-5 text-xs">
            <span className="text-[#64748B]">{t("languageLabel")}:</span>
            {routing.locales.map((loc) => (
              <Link
                key={loc}
                href={pathname}
                locale={loc}
                className={cn(
                  "rounded px-1.5 py-0.5 uppercase transition-colors",
                  loc === locale
                    ? "bg-[#EFF6FF] font-semibold text-[#1D4ED8]"
                    : "text-[#64748B] hover:text-[#0F172A]"
                )}
              >
                {loc}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B]">
        {t("copyright")}
      </div>
    </footer>
  );
}
