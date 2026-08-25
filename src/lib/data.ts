export type Quote = { text: string; author: string };

export const QUOTES: Quote[] = [
  { text: "The impediment to action advances action. What stands in the way becomes the way.", author: "Marcus Aurelius" },
  { text: "It is not that we have a short time to live, but that we waste much of it.", author: "Seneca" },
  { text: "You do not rise to the level of your goals. You fall to the level of your systems.", author: "James Clear" },
  { text: "Knowing is not enough; we must apply. Wishing is not enough; we must do.", author: "Johann Wolfgang von Goethe" },
  { text: "Discipline equals freedom.", author: "Jocko Willink" },
  { text: "Whether you think you can or you think you can't — you're right.", author: "Henry Ford" },
  { text: "The best time to plant a tree was twenty years ago. The second best time is now.", author: "Chinese proverb" },
  { text: "Action is the antidote to despair.", author: "Joan Baez" },
  { text: "Do the best you can until you know better. Then when you know better, do better.", author: "Maya Angelou" },
  { text: "Suffering is a gift. In it is hidden mercy.", author: "Rumi" },
];

export type FeedTag =
  | "REMINDER"
  | "NOTE"
  | "QUOTE"
  | "PRIVACY"
  | "SUGGEST"
  | "SYSTEM";

export const COMMAND_CHIPS: string[] = [
  "Remind me to pick up oat milk",
  "Send me motivation",
  "Remind me to check the YouTube video on cold plunges",
  "Note: gift idea for Dana — film camera",
  "What's on my list?",
  "Privacy on",
];

export const STREAM_ITEMS: string[] = [
  "remind me to grab oat milk",
  "note: walking meetings > conference rooms",
  "send me motivation",
  "check the YT video on zone-2 training",
  "remind me — dentist, Thursday 9am",
  "idea: names the dog \"Pixel\"",
  "privacy on",
  "remind me to water the monstera",
  "note: book rec from Sam — Deep Work",
  "motivate me before the 3pm call",
  "remind me to renew the library books",
  "what's on my list?",
];

export type PipelineStep = {
  n: string;
  title: string;
  body: string;
  chips: string[];
};

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    n: "01",
    title: "Wake & speak",
    body: "Wrist up, mic hot. A double-tap on the crystal or a low \"hey Murmur\" opens the capture window — no app hunting, no unlock theater. Mumble-tolerant beam-forming picks your voice out of a café.",
    chips: ["double-tap wake", "hey Murmur", "2 beam-forming mics", "bone-conduction assist"],
  },
  {
    n: "02",
    title: "Intent, on-device",
    body: "A 40 MB language model lives on the watch. It decides in ~300ms whether you're filing a reminder, jotting a note, asking for motivation, or hunting a video — nothing you say leaves your wrist.",
    chips: ["~300ms parse", "40 MB on-wrist model", "0 audio uploaded", "works offline"],
  },
  {
    n: "03",
    title: "File it",
    body: "Every capture lands in the vault — reminders with times and places, notes with tags, quotes in your rotation. Storage is local-first and effectively unlimited: 8 GB holds roughly half a million thoughts.",
    chips: ["local-first vault", "auto-tags", "8 GB ≈ 500k items", "encrypted at rest"],
  },
  {
    n: "04",
    title: "Surface it",
    body: "Murmur gives thoughts back at the right moment: a haptic double-tick at the store, a quote when your heart rate spikes before a call, a video suggestion the second you mention one — with you deciding now or later.",
    chips: ["geo + time nudges", "haptic tap language", "quote engine", "now / later decisions"],
  },
];

export type Feature = {
  icon: "infinity" | "spark" | "louver" | "branch";
  kicker: string;
  title: string;
  body: string;
  bullets: string[];
};

export const FEATURES: Feature[] = [
  {
    icon: "infinity",
    kicker: "Unlimited, unsorted, unbothered",
    title: "Every thought gets a seat",
    body: "No caps, no premium tiers counting your ideas. Reminders, to-dos and notes pile up freely — Murmur quietly organizes them into the vault so 2pm-you can find what 2am-you mumbled.",
    bullets: [
      "Voice add, edit and complete — never touch a keyboard",
      "Auto-tags: errands, people, money, health, ideas",
      "\"Done with the milk\" closes it hands-free",
    ],
  },
  {
    icon: "spark",
    kicker: "Motivation engine",
    title: "\"Send me motivation\" — and it does",
    body: "Curate your own quote packs or import a list. Say the words and a line you actually believe lands on the watch face — optionally on a schedule, or triggered by calendar events like meetings and workouts.",
    bullets: [
      "Your quotes, your authors, your inside jokes",
      "Schedule drops: 6am, pre-meeting, post-run",
      "Wrist-only delivery — never your phone",
    ],
  },
  {
    icon: "louver",
    kicker: "Privacy glass",
    title: "Only your angle sees it",
    body: "A physical 28° louver layer fused to the display plus software blur-on-glance. The person next to you on the train sees dark glass; you see your journal. Flip it on with a word or a crown press.",
    bullets: [
      "\"Privacy on\" — spoken, instant, no menus",
      "Crown long-press engages glass anytime",
      "Audio stays on-device; sync is opt-in & encrypted",
    ],
  },
  {
    icon: "branch",
    kicker: "Smart follow-ups",
    title: "\"Check the YouTube video on…\"",
    body: "Mention a video and Murmur pulls three candidates by topic, right on the wrist. Tap Watch now and it opens on the nearest screen; tap Later and it becomes a reminder with the link tucked inside.",
    bullets: [
      "Three candidates, ranked by topic match",
      "Now → hands off to phone / TV automatically",
      "Later → filed as a reminder with the link",
    ],
  },
];

export type RoadmapItem = { id: string; title: string; tag: string; detail: string; votes: number };

export const ROADMAP: RoadmapItem[] = [
  { id: "cal", title: "Calendar-aware nudges", tag: "CONTEXT", detail: "Reminders surface relative to meetings, not just clock time.", votes: 482 },
  { id: "subvocal", title: "Whisper-to-text (subvocal)", tag: "INPUT", detail: "EMG band reads near-silent speech. Captures in a library.", votes: 391 },
  { id: "search", title: "Semantic vault search", tag: "RECALL", detail: "\"That thing Sam said about pricing\" — found in one query.", votes: 356 },
  { id: "packs", title: "Shareable motivation packs", tag: "SOCIAL", detail: "Send a friend a curated quote pack for exam week.", votes: 214 },
  { id: "clone", title: "Your-voice readbacks", tag: "VOICE", detail: "Reminders read back in a synthesized you, on-device only.", votes: 188 },
  { id: "focus", title: "Focus-mode triage", tag: "QUIET", detail: "Auto-defers non-critical captures during deep work blocks.", votes: 173 },
  { id: "watch2watch", title: "Watch-to-watch sync", tag: "MESH", detail: "Share a reminder with a partner's watch by touching bezels.", votes: 121 },
  { id: "offline-ai", title: "Offline intent v2", tag: "CORE", detail: "Smaller, faster parsing with multi-intent sentences.", votes: 97 },
];

export type Spec = { value: string; label: string; note: string };

export const SPECS: Spec[] = [
  { value: "2×", label: "beam-forming mics", note: "+ bone-conduction pickup for loud streets" },
  { value: "28°", label: "privacy louver glass", note: "physical viewing-angle lock, blur-on-glance" },
  { value: "300ms", label: "voice → intent", note: "parsed by a 40 MB model on the watch itself" },
  { value: "8 GB", label: "offline vault", note: "≈ 500,000 reminders, notes and quotes" },
  { value: "48h", label: "typical battery", note: "36h with always-listen wake word on" },
  { value: "5 ATM", label: "water resistance", note: "shower, rain and lap-swim approved" },
  { value: "2-tick", label: "haptic language", note: "save = double tick · quote = soft pulse · alert = triple" },
  { value: "0", label: "audio bytes uploaded", note: "sync is opt-in and end-to-end encrypted" },
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "Is Murmur a real product I can buy?",
    a: "Not yet — this is a working concept. But the watch at the top of this page is a live demo of the exact interaction model: type or speak the commands you'd use on your wrist and watch the OS respond. The roadmap below is where the build order gets decided.",
  },
  {
    q: "Does my voice ever leave the watch?",
    a: "No. Intent parsing runs on a 40 MB on-device model. If you opt into cross-device sync, captures are encrypted on the watch before they move — the audio itself is discarded the moment it's transcribed.",
  },
  {
    q: "What does \"unlimited\" actually mean?",
    a: "No artificial caps or tiers. The vault is local-first on 8 GB of storage, which fits roughly half a million items — you'll hit the battery's limits long before your idea limits.",
  },
  {
    q: "Can the quotes be mine, not famous people's?",
    a: "Absolutely. Motivation packs are just lists — write your own lines, import a CSV, or record voice notes that Murmur reads back. Scheduled drops and calendar triggers work with any pack.",
  },
  {
    q: "How do the YouTube suggestions work?",
    a: "When a capture mentions a video, Murmur matches the topic against trending and highly-rated uploads and shows three candidates on the wrist. \"Watch now\" hands off to your phone or TV; \"later\" files the link inside a reminder.",
  },
  {
    q: "I have more features in mind. Where do they go?",
    a: "The roadmap is open. Vote for what exists, and the items that climb fastest shape the next milestone — watch-to-watch sync and subvocal input are both community submissions.",
  },
];

export type VideoSuggestion = { title: string; channel: string; dur: string; views: string };

const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

export function makeVideoSuggestions(topic: string): VideoSuggestion[] {
  const t = topic.trim().replace(/[.?!]+$/, "") || "that topic";
  return [
    { title: `${cap(t)} — explained in 9 minutes`, channel: "Deep Dive", dur: "9:12", views: "1.2M" },
    { title: `I tried ${t} for 30 days. Here's what changed.`, channel: "Field Notes", dur: "14:47", views: "861K" },
    { title: `The science of ${t}, without the hype`, channel: "Lab Coat", dur: "11:03", views: "2.4M" },
  ];
}

export function youtubeSearchUrl(topic: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(topic)}`;
}
