import { IconLogo } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--ink)] pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 border-b border-[var(--line)] pb-14 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <a href="#demo" className="flex items-center gap-2.5">
              <IconLogo className="h-8 w-8 text-[var(--mint)]" />
              <span className="font-display text-2xl font-extrabold tracking-tight text-[var(--paper)]">Murmur</span>
            </a>
            <p className="mt-5 max-w-sm leading-relaxed text-[var(--fog)]">
              A concept smartwatch for people whose best ideas arrive at the worst times.
              Say it once — it sticks to your wrist, not your conscience.
            </p>
            <p className="mt-5 font-mono2 text-[10px] tracking-[0.2em] uppercase text-[var(--fog-dim)]">
              concept study · the demo above is fully functional
            </p>
          </div>

          <div>
            <p className="font-mono2 text-[10px] tracking-[0.28em] uppercase text-[var(--fog-dim)]">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {[
                ["#demo", "Try the watch demo"],
                ["#pipeline", "The capture pipeline"],
                ["#features", "Load-bearing features"],
                ["#roadmap", "Vote the roadmap"],
                ["#specs", "Specs & questions"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="group inline-flex items-center gap-2 text-sm text-[var(--fog)] transition-colors duration-200 hover:text-[var(--mint)]"
                  >
                    <span className="h-px w-3 bg-[var(--fog-dim)] transition-all duration-300 group-hover:w-5 group-hover:bg-[var(--mint)]" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono2 text-[10px] tracking-[0.28em] uppercase text-[var(--fog-dim)]">Say it right now</p>
            <ul className="mt-4 space-y-2.5 font-mono2 text-[12px] text-[var(--fog)]">
              <li>› “remind me to pick up X”</li>
              <li>› “send me motivation”</li>
              <li>› “the YouTube video on X”</li>
              <li>› “privacy on”</li>
              <li>› “what's on my list?”</li>
            </ul>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 font-mono2 text-[10px] tracking-[0.2em] uppercase text-[var(--fog)] transition-all duration-300 hover:border-[var(--mint)] hover:text-[var(--mint)]"
            >
              Back to the wrist ↑
            </button>
          </div>
        </div>

        {/* giant wordmark */}
        <div className="pointer-events-none select-none overflow-hidden py-6" aria-hidden>
          <p className="stroke-paper font-display whitespace-nowrap text-center text-[19vw] font-extrabold leading-[0.85] tracking-tight opacity-40">
            MURMUR
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-[var(--line)] pt-6 sm:flex-row">
          <p className="font-mono2 text-[10px] tracking-[0.14em] text-[var(--fog-dim)]">
            © 2026 Murmur Labs — a concept, not a shipment (yet)
          </p>
          <p className="font-mono2 text-[10px] tracking-[0.14em] text-[var(--fog-dim)]">
            no audio was uploaded in the making of this page
          </p>
        </div>
      </div>
    </footer>
  );
}
