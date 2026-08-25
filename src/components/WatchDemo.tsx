import { FormEvent, useEffect, useRef, useState } from "react";
import { COMMAND_CHIPS, QUOTES, makeVideoSuggestions, youtubeSearchUrl } from "../lib/data";
import type { FeedTag, Quote, VideoSuggestion } from "../lib/data";
import { useScramble } from "../lib/ui";
import {
  IconArrowUpRight,
  IconCheck,
  IconLock,
  IconLogo,
  IconMic,
  IconPlay,
  IconSend,
} from "./Icons";

/* ------------------------------------------------------------------ types */

type Screen = "home" | "listening" | "confirm" | "quote" | "list" | "videos";

type FeedItem = { id: number; tag: FeedTag; text: string; time: string };
type Reminder = { id: number; text: string; done: boolean };
type Confirm = { kind: string; text: string };

type Action =
  | { type: "privacy"; on: boolean }
  | { type: "quote" }
  | { type: "list" }
  | { type: "done"; query: string }
  | { type: "videos"; topic: string }
  | { type: "remind"; text: string }
  | { type: "note"; text: string }
  | { type: "time" }
  | { type: "help" }
  | { type: "fallback"; text: string };

/* ----------------------------------------------------------------- parser */

function parseCommand(raw: string): Action {
  const text = raw.trim();
  const l = text.toLowerCase();

  if (/(privacy|private|louver)\s*(on|mode|glass|screen|up)/.test(l) || /^hide (the )?screen/.test(l) || l === "privacy")
    return { type: "privacy", on: true };
  if (/(privacy|private|louver)\s*(off|down)/.test(l) || /^show (the )?screen/.test(l))
    return { type: "privacy", on: false };
  if (/(motivat|inspire|hype|quote)/.test(l)) return { type: "quote" };
  if (/(what'?s on my|show (me )?my|read (me )?my|open my)/.test(l) || /\blist\b/.test(l) || /\breminders\b/.test(l) || /\btodos?\b/.test(l))
    return { type: "list" };

  const doneMatch = text.match(/(?:done with|complete|finished|check off|close)\s+(.+)/i);
  if (doneMatch) return { type: "done", query: doneMatch[1] };

  const videoMatch = text.match(/(?:youtube\s+)?(?:video|videos|clip|talk|documentary|thing)\s*(?:on|about|of|for)\s+(.+)/i);
  if (videoMatch || /\byoutube\b|\byt\b/.test(l)) {
    let topic = videoMatch
      ? videoMatch[1]
      : l.replace(/^.*?(youtube|yt)\b/, "").replace(/^(on|about|for)\s+/, "");
    topic = topic.replace(/\b(remind me to|remind me|check out|check|watch|look up|search for|search|find|the)\b/gi, " ").replace(/\s+/g, " ").trim();
    return { type: "videos", topic: topic || "that topic" };
  }

  const remindMatch = text.match(/^remind me (?:to |that |about )?(.+)$/i);
  if (remindMatch) return { type: "remind", text: remindMatch[1].trim() };

  const noteMatch = text.match(/^(?:note|idea|jot|memo)[:\s]+(.+)$/i);
  if (noteMatch) return { type: "note", text: noteMatch[1].trim() };

  if (/what.*time|the time|time is it/.test(l)) return { type: "time" };
  if (/^(help|what can you do|commands?)$/.test(l)) return { type: "help" };

  return { type: "fallback", text };
}

/* ----------------------------------------------------------- tag styling */

const TAG_STYLE: Record<FeedTag, string> = {
  REMINDER: "text-[var(--mint)] border-[var(--mint)]/40 bg-[var(--mint)]/10",
  NOTE: "text-[var(--amber)] border-[var(--amber)]/40 bg-[var(--amber)]/10",
  QUOTE: "text-[#8fd3ff] border-[#8fd3ff]/40 bg-[#8fd3ff]/10",
  PRIVACY: "text-[var(--coral)] border-[var(--coral)]/40 bg-[var(--coral)]/10",
  SUGGEST: "text-[var(--amber)] border-[var(--amber)]/40 bg-[var(--amber)]/10",
  SYSTEM: "text-[var(--fog)] border-[var(--fog)]/30 bg-[var(--fog)]/5",
};

/* ------------------------------------------------------------------ watch */

function WatchScreen(props: {
  screen: Screen;
  privacy: boolean;
  reminders: Reminder[];
  notesCount: number;
  now: Date;
  quote: Quote | null;
  videos: VideoSuggestion[];
  topic: string;
  confirm: Confirm | null;
  liveText: string;
  listening: boolean;
  onToggleReminder: (id: number) => void;
  onLater: () => void;
  onNow: () => void;
  onTogglePrivacy: () => void;
}) {
  const { screen, privacy, reminders, notesCount, now, quote, videos, topic, confirm, liveText } = props;
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const dateStr = now
    .toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
    .toUpperCase();
  const open = reminders.filter((r) => !r.done);

  const layer = (active: boolean) =>
    `absolute inset-0 flex flex-col items-center justify-center px-7 text-center transition-all duration-500 ${
      active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
    }`;

  return (
    <div className="relative h-full w-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_25%,#182733_0%,#0a1218_55%,#060a0e_100%)] font-mono2">
      {/* HOME */}
      <div className={layer(screen === "home")}>
        <p className="text-[9px] tracking-[0.3em] text-[var(--fog)]">{dateStr}</p>
        <p className="mt-1 text-[42px] font-bold leading-none text-[var(--paper)]">
          {hh}
          <span className="colon-blink">:</span>
          {mm}
        </p>
        <p className="mt-2 text-[9px] tracking-[0.18em] text-[var(--mint)]">
          {open.length} REMINDER{open.length === 1 ? "" : "S"} · {notesCount} NOTES
        </p>
        <div className="mt-3 flex items-center gap-1.5 text-[var(--fog-dim)]">
          <IconLogo className="h-3.5 w-3.5" />
          <span className="text-[8px] tracking-[0.25em]">MURMUR OS 0.9</span>
        </div>
      </div>

      {/* LISTENING */}
      <div className={layer(screen === "listening")}>
        <div className="flex h-10 items-center gap-1.5">
          {[0.9, 0.6, 1.1, 0.5, 0.8].map((d, i) => (
            <span
              key={i}
              className="eq-bar h-8 w-[5px] rounded-full bg-[var(--mint)]"
              style={{ animationDelay: `${i * 0.12}s`, animationDuration: `${d}s` }}
            />
          ))}
        </div>
        <p className="mt-3 text-[10px] leading-relaxed text-[var(--paper)]">
          {liveText ? `"${liveText}"` : "Listening…"}
        </p>
        <p className="mt-1 text-[8px] tracking-[0.3em] text-[var(--fog)]">SPEAK NOW</p>
      </div>

      {/* CONFIRM */}
      <div className={layer(screen === "confirm")}>
        {confirm && (
          <div className="pop-in flex flex-col items-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--mint)]/60 bg-[var(--mint)]/15 text-[var(--mint)]">
              <IconCheck className="h-6 w-6" />
            </span>
            <p className="mt-3 text-[9px] tracking-[0.3em] text-[var(--mint)]">{confirm.kind}</p>
            <p className="mt-1.5 text-[11px] leading-snug text-[var(--paper)]">{confirm.text}</p>
          </div>
        )}
      </div>

      {/* QUOTE */}
      <div className={layer(screen === "quote")}>
        {quote && (
          <div className="pop-in">
            <p className="text-[8px] tracking-[0.35em] text-[var(--amber)]">◆ MOTIVATION</p>
            <p className="font-display mt-2.5 text-[13px] font-semibold leading-snug text-[var(--paper)]">
              “{quote.text}”
            </p>
            <p className="mt-2 text-[9px] tracking-[0.2em] text-[var(--fog)]">— {quote.author.toUpperCase()}</p>
          </div>
        )}
      </div>

      {/* LIST */}
      <div className={layer(screen === "list")}>
        <p className="text-[9px] tracking-[0.3em] text-[var(--mint)]">REMINDERS · {open.length} OPEN</p>
        <div className="mt-2.5 w-full space-y-1.5">
          {reminders.slice(0, 4).map((r) => (
            <button
              key={r.id}
              onClick={() => props.onToggleReminder(r.id)}
              className="flex w-full items-center gap-2 rounded-md border border-[var(--line)] bg-white/[0.03] px-2.5 py-1.5 text-left transition-colors hover:border-[var(--mint)]/50"
            >
              <span
                className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border ${
                  r.done ? "border-[var(--mint)] bg-[var(--mint)] text-[#06251b]" : "border-[var(--fog-dim)]"
                }`}
              >
                {r.done && <IconCheck className="h-2.5 w-2.5" />}
              </span>
              <span
                className={`truncate text-[10px] ${r.done ? "text-[var(--fog-dim)] line-through" : "text-[var(--paper)]"}`}
              >
                {r.text}
              </span>
            </button>
          ))}
          {reminders.length === 0 && (
            <p className="text-[10px] text-[var(--fog)]">All clear. Nice.</p>
          )}
        </div>
      </div>

      {/* VIDEOS */}
      <div className={layer(screen === "videos")}>
        <p className="text-[8px] tracking-[0.22em] text-[var(--amber)]">▶ SUGGESTED · “{topic.toUpperCase().slice(0, 22)}”</p>
        <div className="mt-2 w-full space-y-1">
          {videos.map((v, i) => (
            <div
              key={i}
              className={`flex items-center gap-2 rounded-md border px-2 py-1.5 text-left ${
                i === 0 ? "border-[var(--amber)]/50 bg-[var(--amber)]/10" : "border-[var(--line)] bg-white/[0.03]"
              }`}
            >
              <IconPlay className="h-3 w-3 shrink-0 text-[var(--amber)]" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[9px] leading-tight text-[var(--paper)]">{v.title}</p>
                <p className="text-[8px] text-[var(--fog)]">{v.channel} · {v.views} · {v.dur}</p>
              </div>
              {i === 0 && <span className="text-[7px] tracking-widest text-[var(--amber)]">TOP</span>}
            </div>
          ))}
        </div>
        <div className="mt-2 flex w-full gap-1.5">
          <a
            href={youtubeSearchUrl(topic)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={props.onNow}
            className="flex flex-1 items-center justify-center gap-1 rounded-full bg-[var(--amber)] px-2 py-1.5 text-[9px] font-bold tracking-widest text-[var(--ink)] transition-transform hover:scale-[1.04] active:scale-95"
          >
            NOW <IconArrowUpRight className="h-3 w-3" />
          </a>
          <button
            onClick={props.onLater}
            className="flex-1 rounded-full border border-[var(--mint)]/60 px-2 py-1.5 text-[9px] font-bold tracking-widest text-[var(--mint)] transition-colors hover:bg-[var(--mint)]/15"
          >
            LATER
          </button>
        </div>
      </div>

      {/* PRIVACY OVERLAY */}
      <div
        className={`group/priv absolute inset-0 z-20 flex flex-col items-center justify-center rounded-full transition-opacity duration-500 ${
          privacy ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={props.onTogglePrivacy}
        role="button"
        aria-label="Privacy glass engaged — tap watch face to lift"
        title="Tap to lift the privacy glass"
      >
        <div className="absolute inset-0 rounded-full bg-[#05080b]/70 backdrop-blur-[7px]" />
        <div className="louver absolute inset-0 rounded-full opacity-80 transition-opacity duration-500 group-hover/priv:opacity-0" />
        <div className="relative flex flex-col items-center">
          <IconLock className="h-6 w-6 text-[var(--coral)]" />
          <p className="mt-2 text-[9px] tracking-[0.3em] text-[var(--paper)]">PRIVACY GLASS</p>
          <p className="mt-1 text-[8px] text-[var(--fog)]">28° ANGLE-LOCK · TAP TO PEEK</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- the hero */

export default function WatchDemo() {
  const [reminders, setReminders] = useState<Reminder[]>([
    { id: 1, text: "Pick up oat milk", done: false },
    { id: 2, text: "Renew library books", done: false },
    { id: 3, text: "Check zone-2 run plan", done: true },
  ]);
  const [notesCount, setNotesCount] = useState(2);
  const [screen, setScreen] = useState<Screen>("home");
  const [privacy, setPrivacy] = useState(false);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [videos, setVideos] = useState<VideoSuggestion[]>([]);
  const [topic, setTopic] = useState("");
  const [confirm, setConfirm] = useState<Confirm | null>(null);
  const [feed, setFeed] = useState<FeedItem[]>([
    { id: 0, tag: "SYSTEM", text: "Murmur ready. Speak or type a command below.", time: stamp() },
  ]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [liveText, setLiveText] = useState("");
  const [ticking, setTicking] = useState(false);
  const [now, setNow] = useState(() => new Date());

  const idRef = useRef(10);
  const lastQuoteRef = useRef(-1);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const recRef = useRef<{ stop: () => void } | null>(null);

  const srSupported =
    typeof window !== "undefined" &&
    Boolean((window as unknown as Record<string, unknown>).SpeechRecognition || (window as unknown as Record<string, unknown>).webkitSpeechRecognition);

  function stamp() {
    return new Date().toLocaleTimeString("en-US", { hour12: false });
  }

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);
  useEffect(() => () => recRef.current?.stop(), []);

  const pushFeed = (tag: FeedTag, text: string) => {
    idRef.current += 1;
    const item: FeedItem = { id: idRef.current, tag, text, time: stamp() };
    setFeed((f) => [item, ...f].slice(0, 6));
  };

  const tickWrist = () => {
    setTicking(true);
    window.setTimeout(() => setTicking(false), 420);
  };

  const flash = (s: Screen, ms: number) => {
    setScreen(s);
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [setTimeout(() => setScreen("home"), ms)];
  };

  const nextQuote = (): Quote => {
    let i = Math.floor(Math.random() * QUOTES.length);
    if (i === lastQuoteRef.current) i = (i + 1) % QUOTES.length;
    lastQuoteRef.current = i;
    return QUOTES[i];
  };

  /* -------------------------------------------------------- command core */

  const handleCommand = (raw: string) => {
    const text = raw.trim();
    if (!text || screen === "listening") return;
    setInput("");
    tickWrist();
    const action = parseCommand(text);

    switch (action.type) {
      case "privacy": {
        setPrivacy(action.on);
        pushFeed("PRIVACY", action.on
          ? "Privacy glass engaged — 28° louver + blur-on-glance."
          : "Privacy glass lifted. Screen visible again.");
        break;
      }
      case "quote": {
        const q = nextQuote();
        setQuote(q);
        flash("quote", 6500);
        pushFeed("QUOTE", `Dropped on wrist: “${q.text.slice(0, 60)}${q.text.length > 60 ? "…" : ""}”`);
        break;
      }
      case "list": {
        flash("list", 8000);
        pushFeed("SYSTEM", `Reading your list — ${reminders.filter((r) => !r.done).length} open on the wrist.`);
        break;
      }
      case "done": {
        const q = action.query.toLowerCase();
        const match = reminders.find((r) => !r.done && (r.text.toLowerCase().includes(q) || q.includes(r.text.toLowerCase())));
        if (match) {
          setReminders((rs) => rs.map((r) => (r.id === match.id ? { ...r, done: true } : r)));
          setConfirm({ kind: "MARKED DONE", text: match.text });
          flash("confirm", 2600);
          pushFeed("REMINDER", `✓ Closed: “${match.text}”`);
        } else {
          pushFeed("SYSTEM", `Couldn't match “${action.query}” — nothing closed.`);
        }
        break;
      }
      case "videos": {
        setTopic(action.topic);
        setVideos(makeVideoSuggestions(action.topic));
        flash("videos", 12000);
        pushFeed("SUGGEST", `3 video candidates on “${action.topic}” — now or later?`);
        break;
      }
      case "remind": {
        idRef.current += 1;
        setReminders((rs) => [{ id: idRef.current, text: action.text, done: false }, ...rs]);
        setConfirm({ kind: "REMINDER SAVED", text: action.text });
        flash("confirm", 2800);
        pushFeed("REMINDER", `Saved: “${action.text}” — nudge queued for the right moment.`);
        break;
      }
      case "note":
      case "fallback": {
        setNotesCount((n) => n + 1);
        setConfirm({ kind: action.type === "note" ? "NOTE FILED" : "HEARD — FILED AS NOTE", text: action.text });
        flash("confirm", 2800);
        pushFeed("NOTE", `Filed to the vault: “${action.text}”`);
        break;
      }
      case "time": {
        pushFeed("SYSTEM", `Wrist says ${stamp()} — it was already on the face, but sure.`);
        break;
      }
      case "help": {
        pushFeed("SYSTEM", "Try: “remind me to…”, “note: …”, “send me motivation”, “check the YouTube video on…”, “what's on my list?”, “privacy on/off”.");
        break;
      }
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleCommand(input);
  };

  /* ------------------------------------------------------------- voice in */

  const toggleMic = () => {
    if (listening) {
      recRef.current?.stop();
      setListening(false);
      setScreen("home");
      return;
    }
    const w = window as unknown as Record<string, unknown>;
    const SRCtor = (w.SpeechRecognition || w.webkitSpeechRecognition) as (new () => {
      lang: string;
      interimResults: boolean;
      continuous: boolean;
      onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
      onerror: (() => void) | null;
      onend: (() => void) | null;
      start: () => void;
      stop: () => void;
    }) | undefined;
    if (!SRCtor) return;
    const rec = new SRCtor();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    let finalText = "";
    rec.onresult = (e) => {
      let interim = "";
      for (let i = 0; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript;
        else interim += r[0].transcript;
      }
      setLiveText(finalText || interim);
    };
    rec.onerror = () => {
      setListening(false);
      setScreen("home");
    };
    rec.onend = () => {
      setListening(false);
      setLiveText("");
      setScreen("home");
      if (finalText.trim()) handleCommand(finalText);
    };
    recRef.current = rec;
    setListening(true);
    setLiveText("");
    setScreen("listening");
    pushFeed("SYSTEM", "Mic hot — listening on the wrist.");
    rec.start();
  };

  const onLater = () => {
    idRef.current += 1;
    setReminders((rs) => [{ id: idRef.current, text: `Watch: ${topic}`, done: false }, ...rs]);
    setConfirm({ kind: "FILED FOR LATER", text: `Watch: ${topic}` });
    flash("confirm", 2800);
    pushFeed("REMINDER", `Queued for later with the link: “Watch: ${topic}”`);
  };

  const onNow = () => {
    pushFeed("SUGGEST", `Handing “${topic}” off to your phone ↗`);
  };

  const toggleReminder = (id: number) => {
    setReminders((rs) => rs.map((r) => (r.id === id ? { ...r, done: !r.done } : r)));
  };

  const line1 = useScramble("Say it.", 200);
  const line2 = useScramble("It sticks.", 900);
  const openCount = reminders.filter((r) => !r.done).length;

  /* ------------------------------------------------------------- render */

  return (
    <section id="demo" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-faint" aria-hidden />
      <div className="pointer-events-none absolute -top-40 left-[-10%] h-[560px] w-[560px] rounded-full bg-[var(--mint)]/10 blur-[140px] glow-breathe" aria-hidden />
      <div className="pointer-events-none absolute top-24 right-[-12%] h-[520px] w-[520px] rounded-full bg-[var(--amber)]/10 blur-[140px] glow-breathe" style={{ animationDelay: "-3s" }} aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-28 sm:pt-36 pb-16">
        <div className="grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr]">
          {/* ---------------- left : pitch + console ---------------- */}
          <div>
            <p className="font-mono2 text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[var(--mint)] flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="ring-pulse absolute inline-flex h-full w-full rounded-full bg-[var(--mint)]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--mint)]" />
              </span>
              Murmur · concept watch OS 0.9 · live demo
            </p>

            <h1 className="font-display mt-7 font-extrabold leading-[0.93] tracking-tight text-[clamp(3.2rem,9vw,6.2rem)]">
              <span className="block text-[var(--paper)]">{line1 || " "}</span>
              <span className="stroke-paper block">{line2 || " "}</span>
            </h1>

            <p className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--fog)]">
              Murmur is a smartwatch built for exactly one job: <em className="text-[var(--paper)] not-italic font-semibold">catching the thought before it escapes</em>.
              Reminders, notes, a hit of motivation, a video to check later — spoken to your wrist,
              parsed on-device, filed before the light turns green. Try it on the watch →
            </p>

            {/* command console */}
            <form onSubmit={onSubmit} className="mt-9">
              <div
                className={`flex items-center gap-2 rounded-full border bg-[var(--ink-2)]/90 p-1.5 pl-2 transition-colors duration-300 ${
                  listening ? "border-[var(--mint)] shadow-[0_0_0_4px_rgba(59,232,176,0.12)]" : "border-[var(--line)] focus-within:border-[var(--fog-dim)]"
                }`}
              >
                <button
                  type="button"
                  onClick={toggleMic}
                  disabled={!srSupported}
                  title={srSupported ? "Tap to speak a command" : "Voice input needs Chrome or Edge — typing works everywhere"}
                  aria-label="Toggle voice input"
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    listening
                      ? "bg-[var(--coral)] text-[var(--ink)] scale-105"
                      : srSupported
                        ? "bg-[var(--mint)] text-[var(--ink)] hover:scale-105 active:scale-95"
                        : "bg-[var(--ink-3)] text-[var(--fog-dim)] cursor-not-allowed"
                  }`}
                >
                  <IconMic className="h-5 w-5" />
                </button>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={listening ? "Listening… speak now" : "Talk to the watch — or type it. e.g. remind me to…"}
                  aria-label="Command for the watch"
                  className="min-w-0 flex-1 bg-transparent text-sm sm:text-base text-[var(--paper)] placeholder:text-[var(--fog-dim)] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send command"
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    input.trim() ? "bg-[var(--amber)] text-[var(--ink)] hover:scale-105 active:scale-95" : "bg-[var(--ink-3)] text-[var(--fog-dim)]"
                  }`}
                >
                  <IconSend className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-2.5 pl-2 font-mono2 text-[10px] tracking-wide text-[var(--fog-dim)]">
                {srSupported ? "● real mic — this demo listens via the Web Speech API" : "○ voice input needs Chrome/Edge · typing works everywhere"}
              </p>
            </form>

            {/* command chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {COMMAND_CHIPS.map((c) => (
                <button
                  key={c}
                  onClick={() => handleCommand(c)}
                  className="group rounded-full border border-[var(--line)] px-3.5 py-1.5 font-mono2 text-[11px] text-[var(--fog)] transition-all duration-200 hover:border-[var(--mint)]/60 hover:text-[var(--mint)] hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span className="mr-1.5 text-[var(--mint-dim)] group-hover:text-[var(--mint)]">›</span>
                  {c}
                </button>
              ))}
            </div>

            {/* wrist feed */}
            <div className="mt-8 rounded-lg border border-[var(--line)] bg-[var(--ink-2)]/70">
              <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-2.5">
                <p className="font-mono2 text-[10px] tracking-[0.3em] text-[var(--fog)]">WRIST FEED</p>
                <p className="font-mono2 text-[10px] text-[var(--fog-dim)]">
                  {openCount} open · {notesCount} notes · glass {privacy ? "ON" : "off"}
                </p>
              </div>
              <ul className="divide-y divide-[var(--line)]">
                {feed.map((f) => (
                  <li key={f.id} className="pop-in flex items-baseline gap-3 px-4 py-2.5">
                    <span className="font-mono2 text-[10px] text-[var(--fog-dim)]">{f.time}</span>
                    <span className={`shrink-0 rounded-[3px] border px-1.5 py-0.5 font-mono2 text-[9px] tracking-widest ${TAG_STYLE[f.tag]}`}>
                      {f.tag}
                    </span>
                    <span className="min-w-0 truncate text-[13px] text-[var(--paper)]/90">{f.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ---------------- right : the watch ---------------- */}
          <div className="relative mx-auto w-fit lg:mx-0 lg:justify-self-center">
            {/* ambient halo */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,232,176,0.14)_0%,rgba(255,180,84,0.07)_45%,transparent_70%)] glow-breathe" aria-hidden />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--line)] spin-slow" aria-hidden />

            {listening && (
              <>
                <span className="ring-pulse pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--mint)]/50" aria-hidden />
                <span className="ring-pulse pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--mint)]/30" style={{ animationDelay: "0.5s" }} aria-hidden />
              </>
            )}

            <div className={`relative flex flex-col items-center ${ticking ? "wrist-tick" : ""}`}>
              {/* top band */}
              <div className="band-texture h-[68px] w-[128px] rounded-t-[46px] border border-b-0 border-white/10 bg-gradient-to-b from-[#232f39] to-[#1a242c]" />
              {/* body */}
              <div className="relative z-10 -my-2 h-[300px] w-[300px] rounded-full bg-[linear-gradient(145deg,#33414d_0%,#1b2630_35%,#0d141a_100%)] p-[11px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.12)]">
                <div className="h-full w-full rounded-full bg-[#05080b] p-[7px]">
                  <WatchScreen
                    screen={screen}
                    privacy={privacy}
                    reminders={reminders}
                    notesCount={notesCount}
                    now={now}
                    quote={quote}
                    videos={videos}
                    topic={topic}
                    confirm={confirm}
                    liveText={liveText}
                    listening={listening}
                    onToggleReminder={toggleReminder}
                    onLater={onLater}
                    onNow={onNow}
                    onTogglePrivacy={() => setPrivacy((p) => !p)}
                  />
                </div>
                {/* crown + button */}
                <button
                  onClick={() => {
                    setPrivacy((p) => !p);
                    pushFeed("PRIVACY", !privacy ? "Crown long-press — privacy glass engaged." : "Crown long-press — privacy glass lifted.");
                    tickWrist();
                  }}
                  title="Crown: toggle privacy glass"
                  aria-label="Toggle privacy glass via crown"
                  className={`absolute -right-[7px] top-[86px] h-11 w-[13px] rounded-r-[5px] border border-black/40 transition-colors duration-300 hover:bg-[#57697a] ${
                    privacy ? "bg-[var(--coral)]" : "bg-[#43535f]"
                  }`}
                />
                <div className="absolute -right-[5px] top-[146px] h-8 w-[10px] rounded-r-[4px] border border-black/40 bg-[#384753]" />
              </div>
              {/* bottom band */}
              <div className="band-texture h-[68px] w-[128px] rounded-b-[46px] border border-t-0 border-white/10 bg-gradient-to-t from-[#232f39] to-[#1a242c]" />
            </div>

            {/* hardware callouts */}
            <div className="pointer-events-none absolute -left-24 top-16 hidden w-40 text-right xl:block">
              <p className="font-mono2 text-[10px] leading-relaxed text-[var(--fog)]">2× beam-forming mics<br />+ bone conduction</p>
              <div className="ml-auto mt-1 h-px w-14 bg-[var(--line)]" />
            </div>
            <div className="pointer-events-none absolute -right-28 top-1/2 hidden w-44 xl:block">
              <div className="mt-1 h-px w-14 bg-[var(--line)]" />
              <p className="mt-1 font-mono2 text-[10px] leading-relaxed text-[var(--fog)]">28° privacy louver glass<br />— ask for “privacy on”</p>
            </div>
            <div className="pointer-events-none absolute -left-20 bottom-14 hidden w-40 text-right xl:block">
              <p className="font-mono2 text-[10px] leading-relaxed text-[var(--fog)]">haptic tap language:<br />save = double tick</p>
              <div className="ml-auto mt-1 h-px w-14 bg-[var(--line)]" />
            </div>
          </div>
        </div>

        {/* ---------------- stat strip ---------------- */}
        <div className="mt-20 grid grid-cols-2 border-y border-[var(--line)] md:grid-cols-4">
          {[
            { big: "~300ms", small: "voice → intent, on the watch" },
            { big: "∞", small: "reminders & notes, no tiers" },
            { big: "0", small: "audio bytes leave the wrist" },
            { big: "48h", small: "battery, always-listen on" },
          ].map((s, i) => (
            <div
              key={s.big}
              className={`group px-6 py-7 transition-colors duration-300 hover:bg-white/[0.03] ${i > 0 ? "border-l border-[var(--line)]" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} ${i === 2 ? "border-l-0 md:border-l" : ""}`}
            >
              <p className="font-display text-3xl sm:text-4xl font-bold text-[var(--paper)] transition-colors duration-300 group-hover:text-[var(--mint)]">
                {s.big}
              </p>
              <p className="mt-1.5 font-mono2 text-[10px] tracking-[0.14em] uppercase text-[var(--fog)]">{s.small}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
