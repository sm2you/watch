import { useState } from "react";
import { FAQS, SPECS } from "../lib/data";
import { Reveal, SectionHeading } from "../lib/ui";
import { IconChevronDown } from "./Icons";

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-[#12181d]/15">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-6 py-5 text-left"
      >
        <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#12181d] transition-colors group-hover:text-[#0d7a58]">
          {q}
        </span>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#12181d]/25 text-[#12181d] transition-all duration-300 ${
            open ? "rotate-180 bg-[#12181d] text-[var(--paper)]" : "group-hover:border-[#12181d]"
          }`}
        >
          <IconChevronDown className="h-4 w-4" />
        </span>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-400 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-6 leading-relaxed text-[#43514c]">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function SpecsFaq() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="specs" className="relative bg-[var(--paper)] py-24 sm:py-32 text-[#12181d]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* specs */}
          <div>
            <SectionHeading
              tone="paper"
              eyebrow="Hardware, honestly"
              title={
                <>
                  Built like a watch,
                  <br />
                  <span className="stroke-ink">tuned like a brain.</span>
                </>
              }
            />
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-2 border-t border-l border-[#12181d]/15">
              {SPECS.map((s, i) => (
                <Reveal key={s.label} delay={(i % 2) * 80}>
                  <div className="group border-b border-r border-[#12181d]/15 p-6 sm:p-7 transition-colors duration-300 hover:bg-[#12181d] hover:text-[var(--paper)]">
                    <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#12181d] transition-colors duration-300 group-hover:text-[var(--mint)]">
                      {s.value}
                    </p>
                    <p className="mt-2 font-mono2 text-[10px] tracking-[0.2em] uppercase text-[#12181d]/60 transition-colors duration-300 group-hover:text-[var(--paper)]/70">
                      {s.label}
                    </p>
                    <p className="mt-2 text-[13px] leading-snug text-[#43514c] transition-colors duration-300 group-hover:text-[var(--fog)]">
                      {s.note}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* faq */}
          <div id="faq" className="scroll-mt-28">
            <SectionHeading
              tone="paper"
              eyebrow="Fair questions"
              title={
                <>
                  Asked before
                  <br />
                  <span className="stroke-ink">you could ask.</span>
                </>
              }
            />
            <div className="mt-10 border-t border-[#12181d]/15">
              {FAQS.map((f, i) => (
                <FaqItem key={f.q} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
              ))}
            </div>
            <Reveal delay={120}>
              <div className="mt-10 rounded-lg border border-[#12181d]/20 bg-[var(--paper-2)] p-6">
                <p className="font-display text-lg font-bold tracking-tight">Still have a feature in your head?</p>
                <p className="mt-2 text-sm leading-relaxed text-[#43514c]">
                  That's the whole point of Murmur — and of this page. Say it into the watch above;
                  if it's a product idea, send it up the{" "}
                  <a href="#roadmap" className="font-semibold text-[#0d7a58] underline decoration-[#0d7a58]/40 underline-offset-4 transition-colors hover:decoration-[#0d7a58]">
                    roadmap
                  </a>{" "}
                  and let the votes argue for it.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
