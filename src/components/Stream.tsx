import { STREAM_ITEMS } from "../lib/data";

export default function Stream() {
  const row = (key: string) => (
    <ul key={key} className="flex shrink-0 items-center" aria-hidden={key === "b"}>
      {STREAM_ITEMS.map((item, i) => (
        <li key={i} className="flex items-center whitespace-nowrap">
          <span className="font-display px-6 text-base sm:text-lg font-semibold tracking-tight text-[#141a1f]">
            “{item}”
          </span>
          <svg viewBox="0 0 24 24" className="h-3 w-3 text-[#141a1f]/70" fill="currentColor" aria-hidden>
            <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2z" />
          </svg>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Stream of captured thoughts" className="relative z-10 -my-3 overflow-hidden py-3">
      <div className="marquee -rotate-[1.1deg] scale-[1.02] border-y-2 border-[#141a1f] bg-[var(--amber)] py-3.5 shadow-[0_16px_50px_-12px_rgba(255,180,84,0.35)]">
        <div className="flex w-max">
          <div className="marquee-track flex w-max items-center">
            {row("a")}
            {row("b")}
          </div>
        </div>
      </div>
    </section>
  );
}
