"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Coffee,
  Scissors,
  Wrench,
  ShoppingBag,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SectorItem {
  id: string;
  title: string;
  tagline: string;
  customer: string;
  assistant: string;
  result: string;
}

const SECTOR_ICONS = {
  cafe: Coffee,
  salon: Scissors,
  repair: Wrench,
  retail: ShoppingBag
} as const;

export function SectorsSection() {
  const t = useTranslations("sectors");
  const items = t.raw("items") as SectorItem[];
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? "cafe");

  const active = items.find((item) => item.id === selectedId) ?? items[0];

  return (
    <section
      id="sektorler"
      aria-labelledby="sectors-heading"
      className="scroll-mt-16 border-y border-[#E2E8F0] bg-[#F8FAFC] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <h2
              id="sectors-heading"
              className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#0F172A] sm:text-4xl"
            >
              {t("heading")}
            </h2>
            <p className="text-base leading-relaxed text-[#475569]">
              {t("subcopy")}
            </p>
          </div>

          <Badge variant="blue" className="self-start lg:self-end">
            {t("sampleTag")}
          </Badge>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label={t("heading")}
            className="space-y-3 lg:col-span-5"
          >
            {items.map((sector) => {
              const Icon =
                SECTOR_ICONS[sector.id as keyof typeof SECTOR_ICONS] ?? Coffee;
              const isSelected = sector.id === active.id;

              return (
                <button
                  key={sector.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(sector.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 rounded-2xl border p-5 text-left transition-all cursor-pointer",
                    isSelected
                      ? "border-[#0F172A] bg-[#0F172A] text-white shadow-sm"
                      : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#CBD5E1]"
                  )}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                        isSelected
                          ? "bg-[#2563EB] text-white"
                          : "bg-[#EFF6FF] text-[#2563EB]"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block font-display text-lg font-bold">
                        {sector.title}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block text-sm",
                          isSelected ? "text-[#CBD5E1]" : "text-[#475569]"
                        )}
                      >
                        {sector.tagline}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className={cn(
                      "h-4 w-4 shrink-0",
                      isSelected ? "text-[#38BDF8]" : "text-[#94A3B8]"
                    )}
                  />
                </button>
              );
            })}
          </div>

          <Card
            role="tabpanel"
            className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7"
          >
            <div className="space-y-5">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  {t("labels.customer")}
                </span>
                <p className="mt-2 text-base leading-relaxed text-[#0F172A]">
                  {active.customer}
                </p>
              </div>

              <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                  {t("labels.assistant")}
                </span>
                <p className="mt-2 text-base leading-relaxed text-[#0F172A]">
                  {active.assistant}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#047857]">
                  {t("labels.result")}
                </span>
                <p className="mt-1 text-base font-medium leading-relaxed text-[#0F172A]">
                  {active.result}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
