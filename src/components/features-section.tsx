import { useTranslations } from "next-intl";
import { Activity, SearchCode, GitBranch, BellRing } from "lucide-react";
import { Card } from "@/components/ui/card";

interface FeatureItem {
  title: string;
  body: string;
  query: string;
}

const FEATURE_ICONS = [Activity, SearchCode, GitBranch, BellRing];

export function FeaturesSection() {
  const t = useTranslations("features");
  const items = t.raw("items") as FeatureItem[];

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-16 border-t border-[#1E2733] bg-[#090C10] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl space-y-3">
          <h2
            id="features-heading"
            className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl"
          >
            {t("heading")}
          </h2>
          <p className="text-base leading-relaxed text-[#94A3B8]">
            {t("subcopy")}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <Card
                key={item.title}
                className="flex flex-col justify-between p-7 sm:p-8"
              >
                <div className="space-y-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/10 text-[#60A5FA]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[#94A3B8]">
                    {item.body}
                  </p>
                </div>

                <div className="mt-6 rounded-xl border border-[#1E2733] bg-[#090C10] px-4 py-3 font-mono-code text-xs text-[#93C5FD]">
                  <code>{item.query}</code>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
