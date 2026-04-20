import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

const headlines = [
  "AI² Predicts\nWhat Binds",
  "Decoding Nature's\nPotential",
  "Accelerating Drug\nDiscovery"
];

const targetPool = [
  "ILF-2", "KRAS-G12", "JAK-1", "HER-2", "PARP-1",
  "MCL-1", "BRD-4", "SRC-3", "EGFR-T790M", "MDM-2",
  "BCL-2", "PI3K-α", "NB-A", "NB-B", "mTOR",
];
const statusMeta: Record<string, string> = {
  validated: "bg-[#10b981]",
  ranked: "bg-neural-teal",
  scoring: "bg-biological-pulse",
  queued: "bg-deep-proton/30",
};
const statusKeys = Object.keys(statusMeta);

type FeedEvent = { id: number; target: string; score: string; status: string };

const seedEvents: FeedEvent[] = [
  { id: 1, target: "ILF-2 · 4412", score: "0.94", status: "validated" },
  { id: 2, target: "KRAS-G12 · 2891", score: "0.87", status: "ranked" },
  { id: 3, target: "PARP-1 · 6103", score: "0.91", status: "scoring" },
];

function makeEvent(id: number): FeedEvent {
  const base = targetPool[Math.floor(Math.random() * targetPool.length)];
  const suffix = Math.floor(1000 + Math.random() * 9000);
  const score = (0.78 + Math.random() * 0.21).toFixed(2);
  const status = statusKeys[Math.floor(Math.random() * statusKeys.length)];
  return { id, target: `${base} · ${suffix}`, score, status };
}

function FeedRow({ event }: { event: FeedEvent }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${statusMeta[event.status]}`} />
      <span className="text-deep-proton font-semibold">{event.target}</span>
      <span className="text-deep-proton/85 ml-auto tabular-nums">p={event.score}</span>
      <span className="text-[#3d5a6f]/75 uppercase tracking-[0.1em] text-[0.55rem] w-[56px] text-right">
        {event.status}
      </span>
    </div>
  );
}

function LivePredictionFeed() {
  const [events, setEvents] = React.useState<FeedEvent[]>(seedEvents);

  React.useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    let nextId = seedEvents.length + 1;
    const tick = () => {
      setEvents((prev) => [makeEvent(nextId++), ...prev].slice(0, 3));
    };
    const interval = setInterval(tick, 3400);
    return () => clearInterval(interval);
  }, []);

  const slotOpacity = [1, 0.82, 0.62];

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-[0.58rem] uppercase tracking-[0.22em] font-semibold text-[#3d5a6f]">
          Recent predictions
        </span>
        <span className="text-[0.55rem] uppercase tracking-[0.2em] font-mono text-[#3d5a6f]/80">
          live
        </span>
      </div>
      <div className="font-mono text-[0.68rem] tabular-nums space-y-2">
        {[0, 1, 2].map((slot) => {
          const e = events[slot];
          return (
            <div key={slot} className="relative h-[18px]">
              <AnimatePresence mode="wait" initial={false}>
                {e && (
                  <motion.div
                    key={e.id}
                    initial={{ opacity: 0, y: -4, filter: "blur(4px)" }}
                    animate={{ opacity: slotOpacity[slot], y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: 4, filter: "blur(4px)" }}
                    transition={{
                      duration: 0.7,
                      ease: [0.16, 1, 0.3, 1],
                      delay: slot * 0.22,
                    }}
                    className="absolute inset-0"
                  >
                    <FeedRow event={e} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Hero() {
  const [currentHeadline, setCurrentHeadline] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let rafId = 0;
    let lastY = -1;

    const apply = () => {
      rafId = 0;
      const y = window.scrollY;
      if (y === lastY) return;
      lastY = y;

      // Upward float: card lifts up gently as you scroll
      const riseRaw = Math.max(0, Math.min(1, y / 900));
      // gentle ease-out so it starts lifting immediately, settles at the top
      const riseEased = 1 - Math.pow(1 - riseRaw, 1.4);
      const lift = riseEased * 160;

      // Opacity fades only in the tail — card floats up visibly, then dissolves past the edge
      const fadeRaw = Math.max(0, Math.min(1, (y - 500) / 500));
      const opacity = 1 - fadeRaw;

      const el = cardRef.current;
      if (!el) return;
      el.style.opacity = String(opacity);
      el.style.transform = `translate3d(0, ${-lift}px, 0)`;
      el.style.filter = "";
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  React.useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentHeadline((prev) => (prev + 1) % headlines.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden flex items-center py-28 lg:py-0"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-labelledby="hero-heading"
    >
      <div className="relative z-10 w-full px-6 sm:px-[6vw] max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="max-w-[700px]">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-sans uppercase tracking-[0.2em] text-xs font-bold text-neural-teal mb-6 block"
            >
              AI-First Drug Discovery
            </motion.span>
            <div
              className="min-h-[120px] sm:min-h-[180px] lg:min-h-[260px] mb-6 sm:mb-8 relative"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.h1
                  id="hero-heading"
                  key={currentHeadline}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.8 }}
                  className="font-serif text-[clamp(2.5rem,6vw,6.5rem)] leading-[1.05] text-deep-proton whitespace-pre-line"
                >
                  {headlines[currentHeadline]}
                </motion.h1>
              </AnimatePresence>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base sm:text-lg lg:text-xl leading-relaxed text-deep-proton/80 mb-8 lg:mb-12 max-w-[550px]"
            >
              AI that Screens, Prioritizes and Optimizes — Pre-Experiment Predictions That Evolve With Data
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4 sm:gap-6"
            >
              <a
                href="#stats"
                className="inline-flex items-center justify-center leading-none bg-neural-teal text-white px-8 sm:px-10 h-12 sm:h-14 rounded-full text-sm font-bold shadow-[0_10px_30px_rgba(100,140,166,0.3)] hover:translate-y-[-3px] hover:shadow-[0_15px_40px_rgba(100,140,166,0.5)] hover:bg-[#53758b] transition-all duration-300"
              >
                Explore the Platform
              </a>
              <a
                href="#tabs-section"
                className="inline-flex items-center justify-center leading-none border-2 border-deep-proton text-deep-proton px-8 sm:px-10 h-12 sm:h-14 rounded-full text-sm font-bold hover:bg-deep-proton hover:text-white transition-all duration-300"
              >
                View Pipeline
              </a>
            </motion.div>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="mt-8 text-xs uppercase tracking-[0.2em] font-semibold text-deep-proton/60 hover:text-neural-teal transition-colors"
              aria-pressed={isPaused}
            >
              {isPaused ? "▶ Resume headlines" : "⏸ Pause headlines"}
            </button>
          </div>
        </div>
      </div>

      {/* Notification-style Stat Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-10 right-10 z-[5] hidden lg:block pointer-events-none"
        aria-hidden="true"
      >
      <div
        ref={cardRef}
        style={{
          willChange: "opacity, transform, filter",
          transform: "translate3d(0,0,0)",
        }}
      >
        <div className="p-6 max-w-[340px] shadow-[0_24px_60px_-20px_rgba(51,63,72,0.25)] backdrop-blur-xl bg-white/85 border border-white/70 rounded-[20px] overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <motion.span
                  animate={{ scale: [1, 2.6, 2.6], opacity: [0.55, 0, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-full bg-neural-teal"
                />
                <span className="relative rounded-full bg-neural-teal h-2 w-2" />
              </span>
              <span className="text-[0.65rem] uppercase tracking-[0.22em] font-semibold text-[#3d5a6f]">
                Live Prediction Engine
              </span>
            </div>
          </div>

          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <div className="flex items-baseline gap-1">
                <svg className="w-4 h-4 -mr-0.5 translate-y-[-2px]" viewBox="0 0 24 24" fill="none" stroke="#0f7a52" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 15l6-6 6 6" />
                </svg>
                <span className="font-serif text-[2.75rem] leading-none text-deep-proton tracking-tight">27</span>
                <span className="font-serif text-2xl text-deep-proton/70 leading-none">%</span>
              </div>
              <div className="text-[0.7rem] mt-1.5 font-medium text-deep-proton/65 tracking-wide">
                vs. traditional screening
              </div>
            </div>

            <svg className="w-[108px] h-12 shrink-0" viewBox="0 0 108 48" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#648CA6" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#648CA6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M2 40 L18 36 L34 38 L50 28 L66 24 L82 14 L104 8 L104 48 L2 48 Z"
                fill="url(#sparkFill)"
              />
              <path
                d="M2 40 L18 36 L34 38 L50 28 L66 24 L82 14 L104 8"
                stroke="#648CA6"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="104" cy="8" r="3.5" fill="#F2C7B5" stroke="white" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-deep-proton/15 to-transparent mb-3" />

          <LivePredictionFeed />
        </div>
      </div>
      </motion.div>

      <div
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 opacity-60 text-[0.7rem] tracking-[0.3em] uppercase z-[5] text-deep-proton font-bold"
        aria-hidden="true"
      >
        <span>Scroll</span>
        <div className="w-[1px] h-12 bg-deep-proton/30 relative overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-neural-teal"
          />
        </div>
      </div>
    </section>
  );
}
