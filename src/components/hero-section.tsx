"use client";

import { useState, type FormEvent } from "react";
import dynamic from "next/dynamic";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowRight,
  MessageCircle,
  CalendarCheck,
  ReceiptText,
  Package,
  Check,
  AlertCircle,
  CheckCircle2,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { LognoryMark } from "@/components/lognory-mark";
import type { ShopTaskKey } from "@/components/three/stripe-mesh-canvas";
import { cn } from "@/lib/utils";

const StripeMeshCanvas = dynamic(
  () =>
    import("@/components/three/stripe-mesh-canvas").then(
      (mod) => mod.StripeMeshCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full bg-[radial-gradient(circle_at_25%_20%,#DBEAFE_0%,#EFF6FF_55%,#BFDBFE_100%)]" />
    )
  }
);

type BusinessTypeValue =
  | "cafe"
  | "salon"
  | "repair"
  | "retail"
  | "clinic"
  | "other";

const TASK_TABS: { key: ShopTaskKey; icon: typeof MessageCircle }[] = [
  { key: "whatsapp", icon: MessageCircle },
  { key: "appointment", icon: CalendarCheck },
  { key: "register", icon: ReceiptText },
  { key: "stock", icon: Package }
];

export function HeroSection() {
  const t = useTranslations("hero");
  const tw = useTranslations("waitlist");
  const locale = useLocale();

  const [activeTask, setActiveTask] = useState<ShopTaskKey>("whatsapp");
  const [stockApproved, setStockApproved] = useState(false);
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState<BusinessTypeValue>("cafe");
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

  async function handleWaitlistSubmit(e: FormEvent) {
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
          role: "business",
          businessType,
          stack: "operations",
          sourcePage: "home",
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
      }
    } catch {
      setStatus("error");
      setErrorMsg(tw("errorGeneric"));
    }
  }

  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-white px-5 pt-10 pb-16 sm:px-8 lg:px-12 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Crisp White Typography & Spacious shadcn Waitlist */}
        <div className="space-y-6 lg:col-span-6">
          <h1
            id="hero-heading"
            className="font-display whitespace-pre-line text-[clamp(2.3rem,4.1vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0F172A]"
          >
            {t("headline")}
          </h1>

          <p className="max-w-[50ch] text-base leading-relaxed text-[#475569] sm:text-lg">
            {t("subtitle")}
          </p>

          <form
            onSubmit={handleWaitlistSubmit}
            noValidate
            className="max-w-xl space-y-2.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5"
          >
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

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_205px]">
              <label htmlFor="hero-shop-email" className="sr-only">
                {tw("emailLabel")}
              </label>
              <Input
                id="hero-shop-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder={t("emailPlaceholder")}
                className="h-12 bg-white"
              />

              <Select
                value={businessType}
                onValueChange={(val) =>
                  setBusinessType(val as BusinessTypeValue)
                }
              >
                <SelectTrigger
                  aria-label={t("businessTypeLabel")}
                  className="h-12 bg-white"
                >
                  <SelectValue placeholder={t("businessTypeLabel")} />
                </SelectTrigger>
                <SelectContent>
                  {businessTypeKeys.map((key) => (
                    <SelectItem key={key} value={key}>
                      {t(`businessTypes.${key}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={status === "loading"}
              className="h-12 w-full"
            >
              <span>
                {status === "loading" ? t("submitting") : t("submitCta")}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          {status === "created" && (
            <p
              role="status"
              className="flex items-center gap-2 text-sm font-medium text-[#047857]"
            >
              <Check className="h-4 w-4 shrink-0" />
              <span>{tw("successBody")}</span>
            </p>
          )}

          {status === "exists" && (
            <p
              role="status"
              className="flex items-center gap-2 text-sm font-medium text-[#1D4ED8]"
            >
              <Check className="h-4 w-4 shrink-0" />
              <span>{tw("duplicateBody")}</span>
            </p>
          )}

          {status === "error" && (
            <p
              role="alert"
              className="flex items-center gap-2 text-sm font-medium text-[#DC2626]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </p>
          )}

          {status === "idle" && (
            <p className="text-sm text-[#64748B]">{t("honestNote")}</p>
          )}
        </div>

        {/* Right Column: Silky Three.js Shader Mesh + Crisp Product UI Preview */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#E2E8F0] p-4 sm:p-6 lg:p-7">
            {/* Flowing Three.js Shader Backdrop */}
            <div className="absolute inset-0 z-0">
              <StripeMeshCanvas activeTask={activeTask} />
            </div>

            {/* Interactive Lognory Shop Assistant Product Card */}
            <div className="relative z-10 rounded-2xl border border-white/90 bg-white/95 shadow-[0_24px_48px_-16px_rgba(15,23,42,0.18)] backdrop-blur-md">
              {/* Top Window Header */}
              <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] px-4 py-3.5 sm:px-5">
                <div className="flex items-center gap-2.5">
                  <LognoryMark tone="dark" className="h-6 w-6" />
                  <span className="font-display text-sm font-bold text-[#0F172A]">
                    {t("assistantTitle")}
                  </span>
                </div>
                <Badge variant="blue">{t("previewBadge")}</Badge>
              </div>

              {/* 4 Interactive Task Tabs */}
              <div
                role="tablist"
                aria-label={t("assistantTitle")}
                className="grid grid-cols-2 gap-1.5 border-b border-[#E2E8F0] bg-[#F8FAFC] p-2 sm:grid-cols-4"
              >
                {TASK_TABS.map(({ key, icon: Icon }) => {
                  const isActive = activeTask === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTask(key)}
                      className={cn(
                        "flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-all cursor-pointer",
                        isActive
                          ? "bg-white text-[#2563EB] shadow-xs ring-1 ring-[#E2E8F0]"
                          : "text-[#475569] hover:text-[#0F172A]"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{t(`cards.${key}.title`)}</span>
                    </button>
                  );
                })}
              </div>

              {/* Live Task Preview Body */}
              <div role="tabpanel" className="min-h-[260px] p-4 sm:p-5">
                {activeTask === "whatsapp" && (
                  <div className="space-y-3.5">
                    <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#F1F5F9] px-4 py-3 text-sm text-[#0F172A]">
                      {t("ui.customerQuestion")}
                    </div>

                    <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-[#2563EB] px-4 py-3 text-sm text-white shadow-xs">
                      {t("ui.assistantReply")}
                    </div>

                    <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs text-[#475569]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#047857]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t("cards.whatsapp.status")}
                      </span>
                      <span>{t("ui.whatsappStatus")}</span>
                    </div>
                  </div>
                )}

                {activeTask === "appointment" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFF6FF] font-display text-sm font-bold text-[#2563EB]">
                          {t("ui.slotTime")}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#0F172A]">
                            {t("ui.slotClient")}
                          </p>
                          <p className="text-xs text-[#475569]">
                            {t("ui.slotStatus")}
                          </p>
                        </div>
                      </div>
                      <Badge variant="emerald">{t("cards.appointment.status")}</Badge>
                    </div>

                    <p className="rounded-xl border border-[#E2E8F0] bg-white p-4 text-sm leading-relaxed text-[#475569]">
                      {t("ui.slotNote")}
                    </p>
                  </div>
                )}

                {activeTask === "register" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                        <span className="text-xs font-medium text-[#64748B]">
                          {t("ui.receiptsLabel")}
                        </span>
                        <p className="mt-1 font-display text-xl font-bold text-[#0F172A]">
                          {t("ui.receiptsValue")}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                        <span className="text-xs font-medium text-[#64748B]">
                          {t("ui.topProductLabel")}
                        </span>
                        <p className="mt-1 font-display text-xl font-bold text-[#2563EB]">
                          {t("ui.topProductValue")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-sm font-medium text-[#1D4ED8]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{t("ui.summaryNote")}</span>
                    </div>
                  </div>
                )}

                {activeTask === "stock" && (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-display text-base font-bold text-[#0F172A]">
                          {t("ui.stockItem")}
                        </p>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B45309]">
                          <Clock className="h-3.5 w-3.5" />
                          {t("ui.stockStatus")}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#475569]">
                        {t("ui.stockSupplier")}
                      </p>
                    </div>

                    <Button
                      type="button"
                      variant={stockApproved ? "outline" : "primary"}
                      onClick={() => setStockApproved((prev) => !prev)}
                      className={cn(
                        "w-full",
                        stockApproved
                          ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]"
                          : ""
                      )}
                    >
                      {stockApproved ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          <span>{t("ui.approvedBtn")}</span>
                        </>
                      ) : (
                        <span>{t("ui.approveBtn")}</span>
                      )}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
