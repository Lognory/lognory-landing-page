"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Search, ChevronDown, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface LogEntry {
  id: string;
  timestamp: string;
  level: "INFO" | "WARN";
  source: "python" | "csharp" | "agent";
  sourceLabel: string;
  event: string;
  summary: string;
  traceId: string;
  payload: string;
}

export function LogInspectorSection() {
  const t = useTranslations("logPlatform.inspector");
  const entries = t.raw("entries") as LogEntry[];

  const [filter, setFilter] = useState<"all" | "python" | "csharp" | "agent">(
    "all"
  );
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string>(entries[0]?.id ?? "lp-1");

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesSource = filter === "all" || entry.source === filter;
      const matchesQuery =
        !q ||
        entry.event.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.traceId.toLowerCase().includes(q) ||
        entry.sourceLabel.toLowerCase().includes(q);
      return matchesSource && matchesQuery;
    });
  }, [entries, filter, query]);

  const filterKeys: ("all" | "python" | "csharp" | "agent")[] = [
    "all",
    "python",
    "csharp",
    "agent"
  ];

  return (
    <section
      id="log-vault"
      aria-labelledby="log-vault-title"
      className="scroll-mt-16 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-16 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[#1E293B] bg-[#0B1221] text-white shadow-[0_24px_48px_-16px_rgba(15,23,42,0.2)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E293B] bg-[#111C33] px-6 py-4">
          <div className="flex items-center gap-3">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]"
              aria-hidden="true"
            />
            <h2
              id="log-vault-title"
              className="font-display text-base font-bold text-white"
            >
              {t("title")}
            </h2>
          </div>
          <Badge variant="navy">{t("simulationTag")}</Badge>
        </div>

        <div className="flex flex-col gap-3 border-b border-[#1E293B] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchPlaceholder")}
              className="h-10 border-[#1E293B] bg-[#080E1A] pl-10 font-mono-code text-xs text-white placeholder:text-[#64748B]"
            />
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Log source filter"
          >
            {filterKeys.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 font-mono-code text-xs transition-colors cursor-pointer",
                    active
                      ? "border-[#2563EB] bg-[#2563EB] font-semibold text-white"
                      : "border-[#1E293B] bg-[#111C33] text-[#CBD5E1] hover:text-white"
                  )}
                >
                  {t(`filters.${key}`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[#1E293B]">
          {filteredEntries.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-[#94A3B8]">
              {t("empty")}
            </div>
          ) : (
            filteredEntries.map((entry) => {
              const isExpanded = expandedId === entry.id;
              return (
                <div key={entry.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? "" : entry.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-start gap-3 px-6 py-4 text-left transition-colors hover:bg-[#111C33]/70 cursor-pointer"
                  >
                    <span className="mt-0.5 text-[#94A3B8]">
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </span>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono-code text-xs">
                        <span className="text-[#94A3B8]">{entry.timestamp}</span>
                        <span
                          className={cn(
                            "rounded px-1.5 py-0.5 font-medium",
                            entry.level === "WARN"
                              ? "bg-[#F59E0B]/20 text-[#FCD34D]"
                              : "bg-[#1E293B] text-[#E2E8F0]"
                          )}
                        >
                          {entry.level}
                        </span>
                        <span className="text-[#CBD5E1]">{entry.sourceLabel}</span>
                        <span className="text-[#38BDF8]">{entry.event}</span>
                      </div>
                      <p className="text-sm text-white">{entry.summary}</p>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-[#1E293B] bg-[#060B14] px-12 py-4">
                      <pre className="overflow-x-auto font-mono-code text-xs leading-relaxed text-[#CBD5E1]">
                        <code>{entry.payload}</code>
                      </pre>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="border-t border-[#1E293B] bg-[#111C33] px-6 py-2.5 font-mono-code text-xs text-[#94A3B8]">
          {t("inspectHint")}
        </div>
      </div>
    </section>
  );
}
