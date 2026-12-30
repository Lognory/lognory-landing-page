"use client";

import { useTranslations } from "next-intl";
import { Sun, Store, MoonStar, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface PeriodItem {
  title: string;
  summary: string;
  control: string;
}

interface PeriodBlock {
  id: string;
  label: string;
  items: PeriodItem[];
}

const PERIOD_ICONS = {
  morning: Sun,
  midday: Store,
  evening: MoonStar
} as const;

export function DailyFlowSection() {
  const t = useTranslations("dailyFlow");
  const periods = t.raw("periods") as PeriodBlock[];

  return (
    <section
      id="neler-yapar"
      aria-labelledby="daily-flow-heading"
      className="scroll-mt-16 border-y border-[#E2E8F0] bg-[#F8FAFC] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <h2
              id="daily-flow-heading"
              className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#0F172A] sm:text-4xl"
            >
              {t("heading")}
            </h2>
            <p className="text-base leading-relaxed text-[#475569]">
              {t("subcopy")}
            </p>
          </div>

          <Badge variant="slate" className="self-start lg:self-end">
            {t("sampleTag")}
          </Badge>
        </div>

        <Tabs defaultValue={periods[0]?.id ?? "morning"} className="mt-8">
          <TabsList className="rounded-xl p-1">
            {periods.map((period) => {
              const Icon =
                PERIOD_ICONS[period.id as keyof typeof PERIOD_ICONS] ?? Sun;
              return (
                <TabsTrigger
                  key={period.id}
                  value={period.id}
                  className="gap-2 rounded-lg px-4 py-2 font-semibold"
                >
                  <Icon className="h-4 w-4 text-[#2563EB]" />
                  <span>{period.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {periods.map((period) => (
            <TabsContent
              key={period.id}
              value={period.id}
              className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2"
            >
              {period.items.map((item) => (
                <Card
                  key={item.title}
                  className="flex flex-col justify-between p-7 sm:p-8"
                >
                  <div className="space-y-3">
                    <h3 className="font-display text-xl font-bold leading-snug text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#475569]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-sm font-medium text-[#1D4ED8]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{item.control}</span>
                  </div>
                </Card>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
