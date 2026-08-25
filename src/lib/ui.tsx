import { ReactNode, useEffect, useRef, useState } from "react";

export function usePrefersReducedMotion(): boolean {
  const [prm, setPrm] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fn = (e: MediaQueryListEvent) => setPrm(e.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return prm;
}

const SCRAMBLE_CHARS = "█▓▒░<>/\\|=+*·";

/** Scramble-decode a string left to right. Respects reduced motion. */
export function useScramble(text: string, delayMs = 0): string {
  const prm = usePrefersReducedMotion();
  const [out, setOut] = useState(prm ? text : "");
  useEffect(() => {
    if (prm) {
      setOut(text);
      return;
    }
    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      let frame = 0;
      const totalFrames = 26;
      interval = setInterval(() => {
        frame += 1;
        const settled = Math.floor((frame / totalFrames) * text.length);
        setOut(
          text
            .split("")
            .map((c, i) => {
              if (i < settled || c === " ") return c;
              return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
            })
            .join("")
        );
        if (frame >= totalFrames) {
          setOut(text);
          if (interval) clearInterval(interval);
        }
      }, 42);
    }, delayMs);
    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, delayMs, prm]);
  return out;
}

/** Scroll-reveal wrapper. Instantly visible under prefers-reduced-motion. */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`rv ${on ? "on" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Eyebrow({ children, tone = "mint" }: { children: ReactNode; tone?: "mint" | "ink" | "amber" }) {
  const color = tone === "ink" ? "text-[#12181d]/60" : tone === "amber" ? "text-[var(--amber)]" : "text-[var(--mint)]";
  return (
    <p className={`font-mono2 text-[11px] sm:text-xs tracking-[0.28em] uppercase ${color} flex items-center gap-3`}>
      <span className={`inline-block h-[7px] w-[7px] ${tone === "ink" ? "bg-[#12181d]/60" : tone === "amber" ? "bg-[var(--amber)]" : "bg-[var(--mint)]"}`} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  tone = "dark",
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  tone?: "dark" | "paper";
}) {
  return (
    <div className="max-w-3xl">
      <Eyebrow tone={tone === "paper" ? "ink" : "mint"}>{eyebrow}</Eyebrow>
      <h2
        className={`font-display font-bold leading-[0.98] mt-5 text-4xl sm:text-5xl lg:text-6xl tracking-tight ${
          tone === "paper" ? "text-[#12181d]" : "text-[var(--paper)]"
        }`}
      >
        {title}
      </h2>
      {body && (
        <p className={`mt-6 text-base sm:text-lg leading-relaxed ${tone === "paper" ? "text-[#4c5a55]" : "text-[var(--fog)]"}`}>
          {body}
        </p>
      )}
    </div>
  );
}
