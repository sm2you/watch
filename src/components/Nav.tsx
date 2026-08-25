import { useEffect, useState } from "react";
import { IconLogo } from "./Icons";

const LINKS = [
  { href: "#demo", label: "Demo" },
  { href: "#pipeline", label: "Capture" },
  { href: "#features", label: "Features" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#specs", label: "Specs" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-[var(--line)] bg-[var(--ink)]/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-4">
        <a href="#demo" className="group flex items-center gap-2.5">
          <IconLogo className="h-7 w-7 text-[var(--mint)] transition-transform duration-500 group-hover:rotate-[360deg]" />
          <span className="font-display text-xl font-extrabold tracking-tight text-[var(--paper)]">Murmur</span>
          <span className="hidden sm:inline rounded-[3px] border border-[var(--line)] px-1.5 py-0.5 font-mono2 text-[9px] tracking-[0.2em] text-[var(--fog)]">
            OS 0.9
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative font-mono2 text-[11px] tracking-[0.18em] uppercase text-[var(--fog)] transition-colors duration-200 hover:text-[var(--paper)]"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-[var(--mint)] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#demo"
          className="group flex items-center gap-2 rounded-full bg-[var(--paper)] px-4 sm:px-5 py-2 font-mono2 text-[11px] tracking-[0.15em] uppercase text-[var(--ink)] transition-all duration-300 hover:bg-[var(--mint)] hover:scale-[1.03] active:scale-95"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="ring-pulse absolute h-full w-full rounded-full bg-[var(--ink)]/60" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-[var(--ink)]" />
          </span>
          Try the watch
        </a>
      </div>
    </header>
  );
}
