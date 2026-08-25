import type { ReactElement } from "react";
import { FEATURES } from "../lib/data";
import type { Feature } from "../lib/data";
import { Reveal, SectionHeading } from "../lib/ui";
import { IconBranch, IconInfinity, IconLouver, IconSpark } from "./Icons";

const ICONS: Record<Feature["icon"], (p: { className?: string }) => ReactElement> = {
  infinity: IconInfinity,
  spark: IconSpark,
  louver: IconLouver,
  branch: IconBranch,
};

function PrivacyMiniWatch() {
  return (
    <div className="group/mini relative mx-auto w-[240px]">
      <div className="relative rounded-[52px] border border-[var(--line)] bg-[linear-gradient(150deg,#2b3945,#10181f_60%)] p-[10px] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.7)]">
        <div className="relative overflow-hidden rounded-[42px] bg-[#070b0f] p-5 font-mono2">
          {/* content beneath the glass */}
          <div className="transition-all duration-500 group-hover/mini:opacity-100 opacity-90">
            <p className="text-[9px] tracking-[0.3em] text-[var(--mint)]">PRIVATE NOTE</p>
            <p className="font-display mt-3 text-[15px] font-semibold leading-snug text-[var(--paper)]">
              The real pitch for the board call:
            </p>
            <ul className="mt-3 space-y-2 text-[11px] leading-snug text-[var(--fog)]">
              <li>— numbers from the Q3 sheet</li>
              <li>— ask Dana about the budget line</li>
              <li>— don't mention the rebrand yet</li>
            </ul>
            <p className="mt-4 text-[8px] tracking-[0.25em] text-[var(--fog-dim)]">MURMUR · 14:02</p>
          </div>

          {/* the glass itself */}
          <div className="pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover/mini:opacity-0">
            <div className="absolute inset-0 bg-[#05080b]/70 backdrop-blur-[8px]" />
            <div className="louver absolute inset-0 opacity-80" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-[var(--coral)]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <rect x="5" y="10.5" width="14" height="9.5" rx="1.5" />
                <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2" />
              </svg>
              <p className="text-[9px] tracking-[0.3em] text-[var(--paper)]">ANGLE-LOCKED</p>
            </div>
          </div>
        </div>
        <div className="absolute -right-[6px] top-16 h-9 w-[11px] rounded-r-[4px] bg-[#43535f]" />
      </div>
      <p className="mt-5 text-center font-mono2 text-[10px] tracking-[0.2em] uppercase text-[var(--fog)]">
        <span className="text-[var(--coral)]">●</span> hover = your angle · rest = everyone else's
      </p>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative bg-[var(--ink)] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 grid-faint opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Everything you asked for"
          title={
            <>
              The four things a head-full
              <br />
              of ideas <span className="text-[var(--mint)]">actually needs.</span>
            </>
          }
          body="Unlimited capture, motivation on demand, a screen nobody else can read, and a watch smart enough to finish your sentence. No equal-weight feature grid here — these are the load-bearing walls."
        />

        <div className="mt-20 grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* sticky column */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <Reveal>
                <PrivacyMiniWatch />
              </Reveal>
              <Reveal delay={120}>
                <div className="mt-10 border-l-2 border-[var(--mint)]/50 pl-5">
                  <p className="text-sm leading-relaxed text-[var(--fog)]">
                    Privacy isn't a settings page on Murmur. It's a layer of glass and a word you say.
                    The vault itself never syncs unless you ask it to — and when it does, it's
                    end-to-end encrypted on the watch first.
                  </p>
                  <p className="mt-3 font-mono2 text-[10px] tracking-[0.22em] uppercase text-[var(--fog-dim)]">
                    “privacy on” → 28° louver + blur
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* scrolling feature blocks */}
          <div className="space-y-6">
            {FEATURES.map((f, i) => {
              const Icon = ICONS[f.icon];
              return (
                <Reveal key={f.title} delay={i * 70}>
                  <article className="group relative overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--ink-2)]/70 p-7 sm:p-9 transition-all duration-300 hover:border-[var(--mint)]/40 hover:bg-[var(--ink-2)]">
                    <span className="pointer-events-none absolute right-6 top-5 font-mono2 text-xs text-[var(--fog-dim)]">
                      0{i + 1}
                    </span>
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--ink-3)] text-[var(--mint)] transition-all duration-300 group-hover:border-[var(--mint)]/60 group-hover:shadow-[0_0_24px_-6px_rgba(59,232,176,0.5)]">
                        <Icon className="h-6 w-6" />
                      </span>
                      <div>
                        <p className="font-mono2 text-[10px] tracking-[0.25em] uppercase text-[var(--amber)]">{f.kicker}</p>
                        <h3 className="font-display mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[var(--paper)]">
                          {f.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-5 leading-relaxed text-[var(--fog)]">{f.body}</p>
                    <ul className="mt-5 space-y-2">
                      {f.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-[var(--paper)]/80">
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--mint)]" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-0 bg-[var(--mint)] transition-all duration-500 group-hover:w-full" />
                  </article>
                </Reveal>
              );
            })}

            {/* mobile-only privacy demo */}
            <Reveal className="lg:hidden">
              <div className="rounded-lg border border-[var(--line)] bg-[var(--ink-2)]/70 p-8">
                <PrivacyMiniWatch />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
