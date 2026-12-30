"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type BusinessTypeValue =
  | "cafe"
  | "salon"
  | "repair"
  | "retail"
  | "clinic"
  | "other";

export function WaitlistSection() {
  const t = useTranslations("waitlist");
  const th = useTranslations("hero");
  const locale = useLocale();
  const highlights = t.raw("highlights") as string[];

  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState<BusinessTypeValue>("cafe");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "created" | "exists" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const businessTypeKeys: BusinessTypeValue[] = [
    "cafe",
    "salon",
    "repair",
    "retail",
    "clinic",
    "other"
  ];

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setErrorMsg(t("errorInvalidEmail"));
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          role: "business",
          businessType,
          stack: "operations",
          sourcePage: "home",
          note: note.trim() || undefined,
          locale,
          website
        })
      });

      const data = (await res.json()) as {
        ok?: boolean;
        alreadyRegistered?: boolean;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(
          data.error === "validation_error"
            ? t("errorInvalidEmail")
            : t("errorGeneric")
        );
        return;
      }

      if (data.alreadyRegistered) {
        setStatus("exists");
      } else {
        setStatus("created");
        setEmail("");
        setNote("");
      }
    } catch {
      setStatus("error");
      setErrorMsg(t("errorGeneric"));
    }
  }

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="scroll-mt-16 bg-[#F8FAFC] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 overflow-hidden rounded-3xl bg-[#0B1221] text-white shadow-[0_24px_48px_-16px_rgba(15,23,42,0.22)] lg:grid-cols-12">
        <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-6">
          <div>
            <h2
              id="waitlist-heading"
              className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl"
            >
              {t("heading")}
            </h2>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-[#CBD5E1]">
              {t("subcopy")}
            </p>
          </div>

          <ul className="mt-10 space-y-3.5 border-t border-white/10 pt-8">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm font-medium text-[#E2E8F0]"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#38BDF8]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#111C33] p-8 sm:p-12 lg:col-span-6">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="space-y-2">
              <Label htmlFor="waitlist-email" className="text-[#E2E8F0]">
                {t("emailLabel")}
              </Label>
              <Input
                id="waitlist-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder={t("emailPlaceholder")}
                className="h-12 border-transparent bg-white text-[#0F172A]"
              />
            </div>

            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-[#E2E8F0]">
                {t("businessTypeLabel")}
              </legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {businessTypeKeys.map((key) => {
                  const active = businessType === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setBusinessType(key)}
                      aria-pressed={active}
                      className={cn(
                        "rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer",
                        active
                          ? "border-[#2563EB] bg-[#2563EB] text-white"
                          : "border-[#1E293B] bg-[#0B1221] text-[#CBD5E1] hover:border-[#334155]"
                      )}
                    >
                      {th(`businessTypes.${key}`)}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="space-y-2">
              <Label htmlFor="waitlist-note" className="text-[#E2E8F0]">
                {t("noteLabel")}
              </Label>
              <Textarea
                id="waitlist-note"
                rows={3}
                maxLength={400}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t("notePlaceholder")}
                className="border-[#1E293B] bg-[#0B1221] text-white placeholder:text-[#64748B] focus-visible:outline-[#38BDF8]"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={status === "loading"}
              className="w-full"
            >
              {status === "loading" ? t("submitting") : t("submitCta")}
            </Button>

            {status === "created" && (
              <div
                role="status"
                className="rounded-xl border border-[#10B981]/40 bg-[#064E3B] p-4 text-sm text-white"
              >
                <p className="flex items-center gap-2 font-semibold">
                  <Check className="h-4 w-4 shrink-0 text-[#34D399]" />
                  <span>{t("successTitle")}</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#D1FAE5]">
                  {t("successBody")}
                </p>
              </div>
            )}

            {status === "exists" && (
              <div
                role="status"
                className="rounded-xl border border-[#38BDF8]/40 bg-[#0F172A] p-4 text-sm text-white"
              >
                <p className="flex items-center gap-2 font-semibold">
                  <Check className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>{t("duplicateTitle")}</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                  {t("duplicateBody")}
                </p>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-[#F87171]/40 bg-[#450A0A] p-3.5 text-sm text-[#FEE2E2]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <p className="text-xs text-[#94A3B8]">{t("privacyNote")}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
