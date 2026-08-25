import Nav from "./components/Nav";
import WatchDemo from "./components/WatchDemo";
import Stream from "./components/Stream";
import Pipeline from "./components/Pipeline";
import Features from "./components/Features";
import Roadmap from "./components/Roadmap";
import SpecsFaq from "./components/SpecsFaq";
import Footer from "./components/Footer";

/** Ambient drifting waveforms — the site's background voice. */
function Ambient() {
  const wave =
    "M0 400 Q 75 340 150 400 T 300 400 T 450 400 T 600 400 T 750 400 T 900 400 T 1050 400 T 1200 400 T 1350 400 T 1500 400 T 1650 400 T 1800 400 T 1950 400 T 2100 400 T 2250 400 T 2400 400";
  const wave2 =
    "M0 400 Q 100 300 200 400 T 400 400 T 600 400 T 800 400 T 1000 400 T 1200 400 T 1400 400 T 1600 400 T 1800 400 T 2000 400 T 2200 400 T 2400 400";
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <svg className="wave-a absolute left-0 top-[12%] h-[220px] w-[200%] opacity-[0.07]" viewBox="0 0 2400 800" preserveAspectRatio="none">
        <path d={wave} fill="none" stroke="#3be8b0" strokeWidth="2" />
      </svg>
      <svg className="wave-b absolute left-0 top-[38%] h-[260px] w-[200%] opacity-[0.05]" viewBox="0 0 2400 800" preserveAspectRatio="none">
        <path d={wave2} fill="none" stroke="#ffb454" strokeWidth="2" />
      </svg>
      <svg className="wave-a absolute left-0 bottom-[6%] h-[200px] w-[200%] opacity-[0.06]" style={{ animationDuration: "52s" }} viewBox="0 0 2400 800" preserveAspectRatio="none">
        <path d={wave} fill="none" stroke="#3be8b0" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-[var(--ink)] text-[#e8efea]">
      <Ambient />
      <div className="noise-overlay" aria-hidden />
      <Nav />
      <main className="relative z-10">
        <WatchDemo />
        <Stream />
        <Pipeline />
        <Features />
        <Roadmap />
        <SpecsFaq />
      </main>
      <Footer />
    </div>
  );
}
