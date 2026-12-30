import { useTranslations } from "next-intl";

interface StepItem {
  stepLabel: string;
  title: string;
  body: string;
}

export function HowItWorksSection() {
  const t = useTranslations("howItWorks");
  const steps = t.raw("steps") as StepItem[];

  return (
    <section
      id="nasil-calisir"
      aria-labelledby="how-heading"
      className="scroll-mt-16 bg-white px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl space-y-3">
          <h2
            id="how-heading"
            className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#0F172A] sm:text-4xl"
          >
            {t("heading")}
          </h2>
          <p className="text-base leading-relaxed text-[#475569]">
            {t("subcopy")}
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-10 md:grid-cols-3 md:gap-10">
          {steps.map((step, index) => (
            <li key={step.title} className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-sm font-bold text-white">
                  {index + 1}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  {step.stepLabel}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold leading-snug text-[#0F172A]">
                {step.title}
              </h3>
              <p className="text-base leading-relaxed text-[#475569]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
