"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StackValue = "python" | "csharp" | "both" | "operations";

export function DevWaitlistSection() {
  const t = useTranslations("logPlatform.waitlist");
  const tw = useTranslations("waitlist");
  const locale = useLocale();

  const [email, setEmail] = useState("");
  const [stack, setStack] = useState<StackValue>("both");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "created" | "exists" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const stackOptions: StackValue[] = ["python", "csharp", "both", "operations"];

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setErrorMsg(tw("errorInvalidEmail"));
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
          role: "developer",
          stack,
          sourcePage: "log-platform",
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
            ? tw("errorInvalidEmail")
            : tw("errorGeneric")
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
      setErrorMsg(tw("errorGeneric"));
    }
  }

  return (
    <section
      id="dev-waitlist"
      aria-labelledby="dev-waitlist-heading"
      className="scroll-mt-16 bg-[#F8FAFC] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <Card className="mx-auto max-w-3xl rounded-3xl p-8 sm:p-12">
        <div className="space-y-3">
          <h2
            id="dev-waitlist-heading"
            className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#0F172A]"
          >
            {t("heading")}
          </h2>
          <p className="text-base leading-relaxed text-[#475569]">
            {t("subcopy")}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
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
            <Label htmlFor="dev-waitlist-email">{t("emailLabel")}</Label>
            <Input
              id="dev-waitlist-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              placeholder={t("emailPlaceholder")}
              className="h-12"
            />
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-[#0F172A]">
              {t("stackLabel")}
            </legend>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {stackOptions.map((item) => {
                const active = stack === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setStack(item)}
                    aria-pressed={active}
                    className={cn(
                      "rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors cursor-pointer",
                      active
                        ? "border-[#2563EB] bg-[#2563EB] text-white"
                        : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A]"
                    )}
                  >
                    {t(`stacks.${item}`)}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="space-y-2">
            <Label htmlFor="dev-waitlist-note">{t("noteLabel")}</Label>
            <Textarea
              id="dev-waitlist-note"
              rows={3}
              maxLength={400}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t("notePlaceholder")}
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
              className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-4 text-sm text-[#047857]"
            >
              <p className="flex items-center gap-2 font-semibold">
                <Check className="h-4 w-4 shrink-0" />
                <span>{tw("successTitle")}</span>
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#0F172A]">
                {tw("successBody")}
              </p>
            </div>
          )}

          {status === "exists" && (
            <div
              role="status"
              className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4 text-sm text-[#1D4ED8]"
            >
              <p className="flex items-center gap-2 font-semibold">
                <Check className="h-4 w-4 shrink-0" />
                <span>{tw("duplicateTitle")}</span>
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#0F172A]">
                {tw("duplicateBody")}
              </p>
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-3.5 text-sm text-[#DC2626]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </form>
      </Card>
    </section>
  );
}
