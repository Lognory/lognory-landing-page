import { useTranslations } from "next-intl";

interface PipelineStep {
  label: string;
  title: string;
  body: string;
}

export function PipelineSection() {
  const t = useTranslations("pipeline");
  const steps = t.raw("steps") as PipelineStep[];

  return (
    <section
      aria-labelledby="pipeline-heading"
      className="border-t border-[#1E2733] bg-[#0E1319] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl space-y-3">
          <h2
            id="pipeline-heading"
            className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl"
          >
            {t("heading")}
          </h2>
          <p className="text-base leading-relaxed text-[#94A3B8]">
            {t("subcopy")}
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-8 border-t border-[#1E2733] pt-10 md:grid-cols-3 md:gap-10">
          {steps.map((step, index) => (
            <li key={step.title} className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#2563EB]/40 bg-[#2563EB]/15 font-mono-code text-xs font-semibold text-[#93C5FD]">
                  {index + 1}
                </span>
                <span className="font-mono-code text-xs uppercase tracking-wider text-[#64748B]">
                  {step.label}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold leading-snug text-[#F8FAFC]">
                {step.title}
              </h3>
              <p className="text-base leading-relaxed text-[#94A3B8]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
