"use client";

import { useTranslations } from "next-intl";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";

interface FaqItem {
  q: string;
  a: string;
}

export function FaqSection() {
  const t = useTranslations("faq");
  const items = t.raw("items") as FaqItem[];

  return (
    <section
      aria-labelledby="faq-heading"
      className="border-t border-[#1E2733] bg-[#090C10] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <h2
          id="faq-heading"
          className="font-display text-center text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl"
        >
          {t("heading")}
        </h2>

        <Card className="mt-10 overflow-hidden">
          <Accordion type="single" collapsible defaultValue="faq-0">
            {items.map((item, idx) => (
              <AccordionItem key={item.q} value={`faq-${idx}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>
      </div>
    </section>
  );
}
