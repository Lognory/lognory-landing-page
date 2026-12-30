"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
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

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1E2733] bg-[#090C10]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[#F8FAFC] transition-opacity hover:opacity-85"
        >
          <LognoryMark />
          <span className="font-display text-lg font-bold tracking-[-0.02em]">
            Lognory
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          <a
            href="#live-monitor"
            className="text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            {t("liveMonitor")}
          </a>
          <a
            href="#sdk"
            className="text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            {t("sdk")}
          </a>
          <a
            href="#features"
            className="text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            {t("features")}
          </a>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3 sm:gap-5">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center gap-1 font-mono-code text-xs"
          >
            {routing.locales.map((loc, idx) => {
              const isActive = loc === locale;
              return (
                <span key={loc} className="inline-flex items-center gap-1">
                  {idx > 0 && <span className="text-[#334155]">/</span>}
                  <Link
                    href={pathname}
                    locale={loc}
                    className={cn(
                      "rounded-md px-1.5 py-1 uppercase transition-colors",
                      isActive
                        ? "bg-[#2563EB]/15 font-semibold text-[#93C5FD]"
                        : "text-[#64748B] hover:text-[#F8FAFC]"
                    )}
                  >
                    {loc}
                  </Link>
                </span>
              );
            })}
          </div>

          <Button asChild variant="primary" size="sm" className="hidden sm:inline-flex">
            <a href="#sdk">{t("getStarted")}</a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="secondary"
                size="icon"
                aria-label={t("menuLabel")}
                className="h-9 w-9 lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="flex items-center gap-2.5 border-b border-[#1E2733] pb-4">
                <LognoryMark />
                <span className="font-display text-lg font-bold">Lognory</span>
              </SheetTitle>

              <nav className="mt-6 flex flex-col gap-2">
                <a
                  href="#live-monitor"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-[#E2E8F0] hover:bg-[#161D27]"
                >
                  {t("liveMonitor")}
                </a>
                <a
                  href="#sdk"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-[#E2E8F0] hover:bg-[#161D27]"
                >
                  {t("sdk")}
                </a>
                <a
                  href="#features"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-[#E2E8F0] hover:bg-[#161D27]"
                >
                  {t("features")}
                </a>
              </nav>

              <div className="mt-auto pt-6">
                <Button
                  asChild
                  variant="primary"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  <a href="#sdk">{t("getStarted")}</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
