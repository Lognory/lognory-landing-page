import { useTranslations } from "next-intl";
import { ArrowRight, Database } from "lucide-react";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";

export function DeveloperBridge() {
  const t = useTranslations("devBridge");

  return (
    <section
      aria-label={t("title")}
      className="border-t border-[#E2E8F0] bg-white px-5 py-10 sm:px-8 lg:px-12"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-6 py-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5 sm:items-center">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
            <Database className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display text-base font-bold text-[#0F172A]">
              {t("title")}
            </p>
            <p className="text-sm text-[#475569]">{t("description")}</p>
          </div>
        </div>

        <Button asChild variant="outline" size="sm" className="shrink-0">
          <Link href="/log-platform">
            <span>{t("cta")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
