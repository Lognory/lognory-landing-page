"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const ObsidianWaveCanvas = dynamic(
  () =>
    import("@/components/three/obsidian-wave-canvas").then(
      (mod) => mod.ObsidianWaveCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full bg-[radial-gradient(ellipse_at_75%_45%,rgba(37,99,235,0.2)_0%,rgba(9,12,16,0.98)_65%)]" />
    )
  }
);

type LevelFilter = "all" | "info" | "warn" | "error";

interface LogEntry {
  id: string;
  timestamp: string;
  level: "INFO" | "WARN" | "ERROR";
  runtime: string;
  message: string;
  service: string;
  traceId: string;
  payload: string;
}

const HISTOGRAM_BARS: { height: number; level: "INFO" | "WARN" | "ERROR" }[] = [
  { height: 28, level: "INFO" },
  { height: 42, level: "INFO" },
  { height: 22, level: "INFO" },
  { height: 54, level: "INFO" },
  { height: 35, level: "INFO" },
  { height: 64, level: "INFO" },
  { height: 40, level: "INFO" },
  { height: 26, level: "INFO" },
  { height: 46, level: "INFO" },
  { height: 58, level: "WARN" },
  { height: 38, level: "INFO" },
  { height: 76, level: "ERROR" },
  { height: 48, level: "INFO" },
  { height: 32, level: "INFO" },
  { height: 60, level: "WARN" },
  { height: 45, level: "INFO" },
  { height: 52, level: "WARN" },
  { height: 84, level: "ERROR" },
  { height: 62, level: "WARN" },
  { height: 38, level: "INFO" },
  { height: 48, level: "INFO" },
  { height: 30, level: "INFO" },
  { height: 66, level: "WARN" },
  { height: 92, level: "ERROR" },
  { height: 56, level: "WARN" },
  { height: 44, level: "INFO" },
  { height: 34, level: "INFO" },
  { height: 72, level: "ERROR" },
  { height: 50, level: "WARN" },
  { height: 40, level: "INFO" },
  { height: 58, level: "INFO" },
  { height: 36, level: "INFO" },
  { height: 44, level: "WARN" },
  { height: 30, level: "INFO" }
];

export function HeroSection() {
  const t = useTranslations("hero");
  const entries = t.raw("monitor.entries") as LogEntry[];

  const [isLive, setIsLive] = useState(true);
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("all");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string>("log-3");

  const filterKeys: LevelFilter[] = ["all", "info", "warn", "error"];

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesLevel =
        levelFilter === "all" || entry.level.toLowerCase() === levelFilter;
      const matchesQuery =
        !q ||
        entry.message.toLowerCase().includes(q) ||
        entry.service.toLowerCase().includes(q) ||
        entry.runtime.toLowerCase().includes(q) ||
        entry.traceId.toLowerCase().includes(q) ||
        entry.level.toLowerCase().includes(q);
      return matchesLevel && matchesQuery;
    });
  }, [entries, levelFilter, query]);

  return (
    <section
      id="live-monitor"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#090C10] px-5 pt-12 pb-16 sm:px-8 lg:px-12 lg:pt-16 lg:pb-24"
    >
      {/* Subtle Silky Dark Sapphire Three.js GLSL Wave */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-90">
        <ObsidianWaveCanvas />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left 46% (5 cols): Developer Headline + SDK & Feature CTAs */}
        <div className="space-y-6 lg:col-span-5">
          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.25rem,3.8vw,3.45rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F8FAFC]"
          >
            {t("headline")}
          </h1>

          <p className="max-w-[46ch] text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {t("subtitle")}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild variant="primary" size="lg" className="h-11 px-6">
              <a href="#sdk">
                {t("ctaPrimary")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg" className="h-11 px-6">
              <a href="#features">{t("ctaSecondary")}</a>
            </Button>
          </div>

          <p className="font-mono-code text-xs text-[#64748B]">
            {t("runtimesLine")}
          </p>
        </div>

        {/* Right 54% (7 cols): Interactive Live Log Monitor Window */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[#1E2733] bg-[#11161D]/95 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.75)] backdrop-blur-md">
            {/* Monitor Top Bar */}
            <div className="flex flex-wrap items-center gap-2.5 border-b border-[#1E2733] bg-[#0E1319] px-4 py-3">
              <button
                type="button"
                onClick={() => setIsLive((prev) => !prev)}
                aria-pressed={isLive}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 font-mono-code text-[11px] font-semibold transition-colors cursor-pointer",
                  isLive
                    ? "border-[#10B981]/35 bg-[#10B981]/15 text-[#34D399]"
                    : "border-[#2A3646] bg-[#161D27] text-[#94A3B8]"
                )}
              >
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    isLive ? "bg-[#10B981] animate-pulse" : "bg-[#64748B]"
                  )}
                />
                <span>
                  {isLive ? t("monitor.liveBadge") : t("monitor.pausedBadge")}
                </span>
              </button>

              <div className="relative min-w-[180px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
                <Input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("monitor.searchPlaceholder")}
                  aria-label={t("monitor.searchPlaceholder")}
                  className="h-8 border-[#1E2733] bg-[#090C10] pl-8 font-mono-code text-xs"
                />
              </div>

              <div
                role="group"
                aria-label="Severity filter"
                className="flex flex-wrap items-center gap-1"
              >
                {filterKeys.map((key) => {
                  const active = levelFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setLevelFilter(key)}
                      aria-pressed={active}
                      className={cn(
                        "rounded-md px-2.5 py-1 font-mono-code text-[11px] font-medium transition-colors cursor-pointer",
                        active
                          ? "bg-[#2563EB] text-white"
                          : "bg-[#161D27] text-[#94A3B8] hover:text-white"
                      )}
                    >
                      {t(`monitor.filters.${key}`)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Volume Histogram Strip */}
            <div className="border-b border-[#1E2733] bg-[#0D1117] px-4 py-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#64748B]">
                  {t("monitor.sampleLabel")}
                </span>
                <span className="font-mono-code text-[10px] text-[#64748B]">
                  Python · C# .NET
                </span>
              </div>
              <div
                aria-hidden="true"
                className="flex h-12 items-end gap-1"
              >
                {HISTOGRAM_BARS.map((bar, idx) => {
                  const dimmed =
                    levelFilter !== "all" &&
                    bar.level.toLowerCase() !== levelFilter;
                  const barColor =
                    bar.level === "ERROR"
                      ? "bg-[#F43F5E]"
                      : bar.level === "WARN"
                        ? "bg-[#F59E0B]"
                        : "bg-[#10B981]";

                  return (
                    <span
                      key={idx}
                      style={{ height: `${bar.height}%` }}
                      className={cn(
                        "flex-1 rounded-t-[2px] transition-opacity duration-200",
                        barColor,
                        dimmed ? "opacity-15" : "opacity-90"
                      )}
                    />
                  );
                })}
              </div>
            </div>

            {/* Live Structured Log Rows */}
            <div className="divide-y divide-[#1E2733]">
              {filteredEntries.length === 0 ? (
                <div className="px-4 py-10 text-center font-mono-code text-xs text-[#64748B]">
                  {t("monitor.empty")}
                </div>
              ) : (
                filteredEntries.map((entry) => {
                  const isExpanded = expandedId === entry.id;
                  const levelVariant =
                    entry.level === "ERROR"
                      ? "error"
                      : entry.level === "WARN"
                        ? "warn"
                        : "info";

                  return (
                    <div key={entry.id}>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? "" : entry.id)
                        }
                        aria-expanded={isExpanded}
                        className="flex w-full flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5 text-left font-mono-code text-xs transition-colors hover:bg-[#161D27]/70 cursor-pointer"
                      >
                        <span className="text-[#64748B]">{entry.timestamp}</span>
                        <Badge variant={levelVariant} className="rounded px-1.5 py-0 text-[10px]">
                          {entry.level}
                        </Badge>
                        <span className="text-[#94A3B8]">[{entry.runtime}]</span>
                        <span className="min-w-0 flex-1 truncate text-[#E2E8F0]">
                          {entry.message}
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="border-t border-[#1E2733] bg-[#090C10] px-5 py-3">
                          <pre className="overflow-x-auto font-mono-code text-xs leading-relaxed text-[#93C5FD]">
                            <code>{entry.payload}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
