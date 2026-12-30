"use client";

import { useState } from "react";
import { Menu, ArrowLeft } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, routing, usePathname, type Locale } from "@/i18n/routing";
import { LognoryMark } from "@/components/lognory-mark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isLogPlatform = pathname.includes("/log-platform");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[#0F172A] transition-opacity hover:opacity-85"
          >
            <LognoryMark tone="dark" />
            <span className="font-display text-xl font-bold tracking-[-0.02em]">
              Lognory
            </span>
          </Link>

          {isLogPlatform && (
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#475569] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] md:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t("backToAgents")}</span>
            </Link>
          )}
        </div>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {!isLogPlatform ? (
            <>
              <a
                href="#neler-yapar"
                className="text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
              >
                {t("whatItDoes")}
              </a>
              <a
                href="#nasil-calisir"
                className="text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
              >
                {t("howItWorks")}
              </a>
              <a
                href="#sektorler"
                className="text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
              >
                {t("sectors")}
              </a>
              <span className="h-4 w-px bg-[#CBD5E1]" aria-hidden="true" />
              <Link
                href="/log-platform"
                className="text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
              >
                {t("logPlatform")}
              </Link>
            </>
          ) : (
            <>
              <a
                href="#log-vault"
                className="text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
              >
                Log Vault
              </a>
              <a
                href="#sdk"
                className="text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
              >
                Python &amp; C#
              </a>
              <span className="h-4 w-px bg-[#CBD5E1]" aria-hidden="true" />
              <Link
                href="/"
                className="text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
              >
                {t("backToAgents")}
              </Link>
            </>
          )}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3 sm:gap-5">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center gap-1 text-xs font-medium"
          >
            {routing.locales.map((loc, idx) => {
              const isActive = loc === locale;
              return (
                <span key={loc} className="inline-flex items-center gap-1">
                  {idx > 0 && <span className="text-[#CBD5E1]">/</span>}
                  <Link
                    href={pathname}
                    locale={loc}
                    className={cn(
                      "rounded-md px-1.5 py-1 uppercase transition-colors",
                      isActive
                        ? "bg-[#EFF6FF] font-semibold text-[#1D4ED8]"
                        : "text-[#64748B] hover:text-[#0F172A]"
                    )}
                  >
                    {loc}
                  </Link>
                </span>
              );
            })}
          </div>

          <Button asChild variant="primary" size="sm" className="hidden sm:inline-flex">
            <a href={isLogPlatform ? "#dev-waitlist" : "#waitlist"}>
              {t("joinWaitlist")}
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label={t("menuLabel")}
                className="h-9 w-9 lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="flex items-center gap-2.5 border-b border-[#E2E8F0] pb-4">
                <LognoryMark tone="dark" />
                <span className="font-display text-lg font-bold">Lognory</span>
              </SheetTitle>

              <nav className="mt-6 flex flex-col gap-2">
                {!isLogPlatform ? (
                  <>
                    <a
                      href="#neler-yapar"
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-3 py-2.5 text-base font-medium text-[#0F172A] hover:bg-[#F8FAFC]"
                    >
                      {t("whatItDoes")}
                    </a>
                    <a
                      href="#nasil-calisir"
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-3 py-2.5 text-base font-medium text-[#0F172A] hover:bg-[#F8FAFC]"
                    >
                      {t("howItWorks")}
                    </a>
                    <a
                      href="#sektorler"
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-3 py-2.5 text-base font-medium text-[#0F172A] hover:bg-[#F8FAFC]"
                    >
                      {t("sectors")}
                    </a>
                    <Link
                      href="/log-platform"
                      onClick={() => setOpen(false)}
                      className="mt-2 rounded-lg border border-[#E2E8F0] bg-[#EFF6FF] px-3 py-2.5 text-sm font-semibold text-[#1D4ED8]"
                    >
                      {t("logPlatform")}
                    </Link>
                  </>
                ) : (
                  <>
                    <a
                      href="#log-vault"
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-3 py-2.5 text-base font-medium text-[#0F172A] hover:bg-[#F8FAFC]"
                    >
                      Log Vault
                    </a>
                    <a
                      href="#sdk"
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-3 py-2.5 text-base font-medium text-[#0F172A] hover:bg-[#F8FAFC]"
                    >
                      Python &amp; C#
                    </a>
                    <Link
                      href="/"
                      onClick={() => setOpen(false)}
                      className="mt-2 rounded-lg border border-[#E2E8F0] bg-[#EFF6FF] px-3 py-2.5 text-sm font-semibold text-[#1D4ED8]"
                    >
                      {t("backToAgents")}
                    </Link>
                  </>
                )}
              </nav>

              <div className="mt-auto pt-6">
                <Button
                  asChild
                  variant="primary"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  <a href={isLogPlatform ? "#dev-waitlist" : "#waitlist"}>
                    {t("joinWaitlist")}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
