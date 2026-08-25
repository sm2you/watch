import { PIPELINE_STEPS } from "../lib/data";
import { Reveal, SectionHeading } from "../lib/ui";

export default function Pipeline() {
  return (
    <section id="pipeline" className="relative bg-[var(--paper)] py-24 sm:py-32 text-[#12181d]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="paper"
            eyebrow="The capture pipeline"
            title={
              <>
                From mumble
                <br />
                to <span className="stroke-ink">memory</span> in four moves.
              </>
            }
            body="Every interaction follows the same 300-millisecond loop. It's designed so that capturing a thought is faster than letting it go — because the moment you have to think about storing it, it's already gone."
          />
          <Reveal delay={150} className="shrink-0">
            <p className="font-mono2 text-[11px] tracking-[0.22em] uppercase text-[#12181d]/50 lg:text-right">
              loop time ≈ 0.3s
              <br />
              hands needed ≈ 0
            </p>
          </Reveal>
        </div>

        <div className="relative mt-20">
          {/* rail */}
          <div className="absolute left-[27px] top-2 bottom-2 hidden w-px bg-[#12181d]/15 sm:block" aria-hidden />

          <div className="space-y-14 sm:space-y-16">
            {PIPELINE_STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 90}>
                <div className="group grid gap-6 sm:grid-cols-[56px_1fr] sm:gap-10">
                  {/* node */}
                  <div className="relative z-10 hidden sm:block">
                    <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full border-2 border-[#12181d] bg-[var(--paper)] font-mono2 text-sm font-bold transition-colors duration-300 group-hover:bg-[#12181d] group-hover:text-[var(--paper)]">
                      {step.n}
                    </div>
                  </div>

                  <div className={`max-w-3xl ${i % 2 === 1 ? "sm:translate-x-10" : ""}`}>
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono2 text-xs font-bold text-[#12181d]/40 sm:hidden">{step.n}</span>
                      <h3 className="font-display text-2xl sm:text-[2rem] font-bold leading-tight tracking-tight">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-base leading-relaxed text-[#43514c]">{step.body}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {step.chips.map((c) => (
                        <span
                          key={c}
                          className="rounded-full border border-[#12181d]/20 px-3 py-1 font-mono2 text-[10px] tracking-[0.12em] uppercase text-[#12181d]/70 transition-colors duration-200 hover:border-[#12181d] hover:bg-[#12181d] hover:text-[var(--paper)]"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
