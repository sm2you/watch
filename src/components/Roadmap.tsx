import { useState } from "react";
import { ROADMAP } from "../lib/data";
import { Reveal, SectionHeading } from "../lib/ui";
import { IconCheck } from "./Icons";

export default function Roadmap() {
  const [items, setItems] = useState(ROADMAP);
  const [voted, setVoted] = useState<Set<string>>(new Set());
  const max = Math.max(...items.map((i) => i.votes));
  const total = items.reduce((s, i) => s + i.votes, 0);

  const vote = (id: string) => {
    if (voted.has(id)) return;
    setVoted((v) => new Set(v).add(id));
    setItems((list) => list.map((i) => (i.id === id ? { ...i, votes: i.votes + 1 } : i)));
  };

  return (
    <section id="roadmap" className="relative bg-[var(--ink-2)] py-24 sm:py-32 border-y border-[var(--line)]">
      <div className="pointer-events-none absolute -top-32 right-[-8%] h-[420px] w-[420px] rounded-full bg-[var(--coral)]/8 blur-[130px]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Open roadmap · you said “there's more”"
            title={
              <>
                Good. Vote for what
                <br />
                <span className="stroke-paper">ships next.</span>
              </>
            }
            body="Every watch concept collects wishlists — this one lets the wishlist set priorities. One vote per idea, tallied live, reviewed at every milestone."
          />
          <Reveal delay={150} className="shrink-0">
            <div className="rounded-lg border border-[var(--line)] bg-[var(--ink)]/60 px-6 py-4">
              <p className="font-display text-3xl font-bold text-[var(--amber)]">{total.toLocaleString()}</p>
              <p className="mt-1 font-mono2 text-[10px] tracking-[0.22em] uppercase text-[var(--fog)]">votes cast so far</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-3.5">
          {items.map((item, i) => {
            const hasVoted = voted.has(item.id);
            const pct = Math.round((item.votes / max) * 100);
            return (
              <Reveal key={item.id} delay={Math.min(i * 50, 300)}>
                <div
                  className={`group relative grid gap-4 overflow-hidden rounded-lg border px-5 py-4 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:px-7 transition-colors duration-300 ${
                    hasVoted ? "border-[var(--mint)]/50 bg-[var(--mint)]/[0.06]" : "border-[var(--line)] bg-[var(--ink)]/50 hover:border-[var(--fog-dim)]"
                  }`}
                >
                  {/* rank + tag */}
                  <div className="flex items-center gap-4">
                    <span className="font-mono2 text-xs text-[var(--fog-dim)] w-6">{String(i + 1).padStart(2, "0")}</span>
                    <span className="rounded-[3px] border border-[var(--line)] px-2 py-0.5 font-mono2 text-[9px] tracking-[0.2em] text-[var(--amber)]">
                      {item.tag}
                    </span>
                  </div>

                  {/* title + bar */}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <h3 className="font-display text-lg font-bold tracking-tight text-[var(--paper)]">{item.title}</h3>
                      <p className="text-[13px] text-[var(--fog)]">{item.detail}</p>
                    </div>
                    <div className="mt-2.5 h-[3px] w-full max-w-md bg-white/[0.06]">
                      <div
                        className={`h-full transition-all duration-700 ease-out ${hasVoted ? "bg-[var(--mint)]" : "bg-[var(--amber)]/70"}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  {/* vote */}
                  <div className="flex items-center gap-4 sm:gap-5">
                    <span key={item.votes} className="pop-in font-mono2 text-sm text-[var(--paper)] w-14 text-right">
                      {item.votes.toLocaleString()} <span className="text-[var(--fog-dim)] text-[10px]">votes</span>
                    </span>
                    <button
                      onClick={() => vote(item.id)}
                      disabled={hasVoted}
                      className={`flex h-10 items-center gap-2 rounded-full px-5 font-mono2 text-[11px] tracking-[0.15em] transition-all duration-300 ${
                        hasVoted
                          ? "cursor-default border border-[var(--mint)]/60 bg-[var(--mint)]/15 text-[var(--mint)]"
                          : "bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--mint)] hover:scale-[1.04] active:scale-95"
                      }`}
                    >
                      {hasVoted ? (
                        <>
                          <IconCheck className="h-3.5 w-3.5" /> VOTED
                        </>
                      ) : (
                        "▲ VOTE"
                      )}
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={100}>
          <p className="mt-8 text-center font-mono2 text-[11px] tracking-[0.14em] text-[var(--fog-dim)]">
            top three at each milestone review go straight into the build queue — whisper-to-text is currently climbing fast
          </p>
        </Reveal>
      </div>
    </section>
  );
}
