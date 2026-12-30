import { useLocale, useTranslations } from "next-intl";
import { Link, routing, type Locale } from "@/i18n/routing";
import { LognoryMark } from "@/components/lognory-mark";
import { cn } from "@/lib/utils";

export function SiteFooter() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const locale = useLocale() as Locale;

  return (
    <footer className="border-t border-[#1E2733] bg-[#090C10] px-5 py-12 text-[#F8FAFC] sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 lg:flex-row lg:items-center">
        <div className="space-y-2.5">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <LognoryMark />
            <span className="font-display text-lg font-bold tracking-[-0.02em]">
              Lognory
            </span>
          </Link>
          <p className="max-w-md text-sm leading-relaxed text-[#94A3B8]">
            {t("tagline")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#94A3B8]">
          <a href="#live-monitor" className="hover:text-[#F8FAFC]">
            {tn("liveMonitor")}
          </a>
          <a href="#sdk" className="hover:text-[#F8FAFC]">
            {tn("sdk")}
          </a>
          <a href="#features" className="hover:text-[#F8FAFC]">
            {tn("features")}
          </a>

          <div className="flex items-center gap-1.5 border-l border-[#1E2733] pl-5 font-mono-code text-xs">
            <span className="text-[#64748B]">{t("languageLabel")}:</span>
            {routing.locales.map((loc) => (
              <Link
                key={loc}
                href="/"
                locale={loc}
                className={cn(
                  "rounded px-1.5 py-0.5 uppercase transition-colors",
                  loc === locale
                    ? "bg-[#2563EB]/15 font-semibold text-[#93C5FD]"
                    : "text-[#64748B] hover:text-[#F8FAFC]"
                )}
              >
                {loc}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-[#1E2733] pt-6 text-xs text-[#64748B]">
        {t("copyright")}
      </div>
    </footer>
  );
}
