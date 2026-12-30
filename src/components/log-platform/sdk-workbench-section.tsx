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

const PYTHON_SNIPPET = `from lognory import LognoryClient

client = LognoryClient(endpoint="https://vault.lognory.local")

with client.trace(service="billing-api", trace_id="tr_89f1c") as trace:
    trace.log(
        event="billing.invoice.persisted",
        records=18,
        status="committed",
    )
    client.flush()`;

const CSHARP_SNIPPET = `using Lognory.Client;

await using var lognory = new LognoryClient(new LognoryOptions
{
    Endpoint = "https://vault.lognory.local",
    ServiceName = "PosGateway.Worker"
});

await lognory.LogEventAsync(
    eventName: "pos.gateway.retry_succeeded",
    traceId: "tr_42a0b",
    attributes: new { Attempt = 2, TerminalId = "POS-02" }
);`;

export function SdkWorkbenchSection() {
  const t = useTranslations("logPlatform.sdk");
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
      className="scroll-mt-16 border-b border-[#E2E8F0] bg-white px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h2
              id="sdk-heading"
              className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#0F172A] sm:text-4xl"
            >
              {t("heading")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {t("subcopy")}
            </p>
          </div>

          <dl className="mt-10 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {specs.map((spec) => (
              <div key={spec.label} className="py-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  {spec.label}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#475569]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#1E293B] bg-[#0B1221] text-white shadow-[0_24px_48px_-16px_rgba(15,23,42,0.18)] lg:col-span-7">
          <Tabs
            value={tab}
            onValueChange={(val) => {
              setTab(val as "python" | "csharp");
              setCopied(false);
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E293B] bg-[#111C33] px-5 py-3">
              <TabsList className="border-[#1E293B] bg-[#080E1A]">
                <TabsTrigger value="python">{t("pythonTab")}</TabsTrigger>
                <TabsTrigger value="csharp">{t("csharpTab")}</TabsTrigger>
              </TabsList>

              <Button
                type="button"
                variant="outline-light"
                size="sm"
                onClick={handleCopy}
                className="h-9 gap-1.5 font-mono-code text-xs"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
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

            <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#080E1A] px-6 py-3 font-mono-code text-xs">
              <span className="text-[#94A3B8]">{t("installLabel")}</span>
              <code className="text-[#38BDF8]">{installCmd}</code>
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
