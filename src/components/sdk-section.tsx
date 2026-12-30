"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Copy } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

interface SpecRow {
  label: string;
  value: string;
}

const PYTHON_SNIPPET = `import logging
from lognory import LognoryHandler

handler = LognoryHandler(endpoint="https://ingest.lognory.com", service="billing-api")
logger = logging.getLogger("billing")
logger.addHandler(handler)

logger.info(
    "billing.invoice.created",
    extra={"trace_id": "tr_41d8a2c", "duration_ms": 12, "status": "committed"}
)`;

const CSHARP_SNIPPET = `using Lognory.Client;

var builder = WebApplication.CreateBuilder(args);
builder.Logging.AddLognory(options =>
{
    options.Endpoint = "https://ingest.lognory.com";
    options.ServiceName = "PosGateway.Worker";
});

app.Logger.LogWarning(
    "pos.gateway.retry attempt={Attempt} trace_id={TraceId}",
    2, "tr_82b1f09"
);`;

export function SdkSection() {
  const t = useTranslations("sdk");
  const specs = t.raw("specs") as SpecRow[];
  const [tab, setTab] = useState<"python" | "csharp">("python");
  const [copied, setCopied] = useState(false);

  const installCmd =
    tab === "python"
      ? "pip install lognory"
      : "dotnet add package Lognory.Client";
  const snippet = tab === "python" ? PYTHON_SNIPPET : CSHARP_SNIPPET;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="sdk"
      aria-labelledby="sdk-heading"
      className="scroll-mt-16 border-t border-[#1E2733] bg-[#0B0F14] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h2
              id="sdk-heading"
              className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl"
            >
              {t("heading")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
              {t("subcopy")}
            </p>
          </div>

          <dl className="mt-10 divide-y divide-[#1E2733] border-y border-[#1E2733]">
            {specs.map((spec) => (
              <div key={spec.label} className="py-4">
                <dt className="font-mono-code text-xs font-medium uppercase tracking-wider text-[#60A5FA]">
                  {spec.label}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#1E2733] bg-[#11161D] lg:col-span-7">
          <Tabs
            value={tab}
            onValueChange={(val) => {
              setTab(val as "python" | "csharp");
              setCopied(false);
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E2733] bg-[#0E1319] px-5 py-3">
              <TabsList>
                <TabsTrigger value="python">{t("pythonTab")}</TabsTrigger>
                <TabsTrigger value="csharp">{t("csharpTab")}</TabsTrigger>
              </TabsList>

              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleCopy}
                className="h-9 gap-1.5 font-mono-code text-xs"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#10B981]" />
                    <span>{t("copied")}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t("copyCode")}</span>
                  </>
                )}
              </Button>
            </div>

            <div className="flex items-center justify-between border-b border-[#1E2733] bg-[#090C10] px-6 py-3 font-mono-code text-xs">
              <span className="text-[#64748B]">{t("installLabel")}</span>
              <code className="text-[#60A5FA]">{installCmd}</code>
            </div>

            <TabsContent value="python" className="p-6">
              <pre className="overflow-x-auto font-mono-code text-[13px] leading-6 text-[#E2E8F0]">
                <code>{PYTHON_SNIPPET}</code>
              </pre>
            </TabsContent>

            <TabsContent value="csharp" className="p-6">
              <pre className="overflow-x-auto font-mono-code text-[13px] leading-6 text-[#E2E8F0]">
                <code>{CSHARP_SNIPPET}</code>
              </pre>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
