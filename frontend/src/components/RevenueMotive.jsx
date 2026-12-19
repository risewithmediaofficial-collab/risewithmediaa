import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const MOTIVE_SEGMENTS = [
  { id: "brand", text: "RiseWithMedia" },
  { id: "sep", text: "-", static: true },
  { id: "focus", text: "Revenue Based" },
  { id: "core", text: "Digital Marketing" },
  { id: "type", text: "Agency" },
];

const HERO_HEADLINES = [
  {
    id: "snooze",
    line1: "“Marketing That Works",
    line2: "While You Snooze”",
  },
  {
    id: "motive",
    line1: "Revenue Based",
    line2: "Digital Marketing Agency",
  },
];

const ACTIVE_CYCLE = [0, 2, 3, 4];

/**
 * Main Hero Display Title alternating between:
 *  1) "Marketing That Works While You Snooze"
 *  2) "Revenue Based Digital Marketing Agency"
 * with a crisp 0.10s fade-out and 0.10s fade-in transition.
 */
export function HeroMixingTitle() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const mq =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq && mq.matches) return;

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_HEADLINES.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const current = HERO_HEADLINES[activeSlide];

  return (
    <div
      onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_HEADLINES.length)}
      title="Revenue Based Digital Marketing Agency"
      className="cursor-pointer select-none min-h-[68px] sm:min-h-[96px] md:min-h-[120px] lg:min-h-[136px] flex flex-col items-start md:items-center justify-center"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.h1
          key={current.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.1, ease: "easeInOut" }}
          className="leading-[1.1] md:leading-[1.08] text-[1.75rem] sm:text-4xl md:text-5xl lg:text-[3.1rem] xl:text-[3.55rem] font-bold tracking-[-0.02em] text-[#000000] font-['Outfit'] text-left md:text-center"
        >
          <span className="block">{current.line1}</span>
          <span className="block mt-1">{current.line2}</span>
        </motion.h1>
      </AnimatePresence>
    </div>
  );
}

/**
 * Reusable Revenue Motive highlight pill with a crisp 0.10s fade transition
 * highlighting each key term across high-interaction areas on all pages.
 */
export default function RevenueMotive({
  variant = "inline",
  className = "",
  prefixIcon = "⚡",
}) {
  const [cyclePos, setCyclePos] = useState(0);

  useEffect(() => {
    const mq =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq && mq.matches) return;

    const interval = setInterval(() => {
      setCyclePos((prev) => (prev + 1) % ACTIVE_CYCLE.length);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  const activeSegIndex = ACTIVE_CYCLE[cyclePos];
  const isDark = variant === "dark";

  const wrapperStyles =
    "inline-flex items-center cursor-pointer select-none max-w-full";

  const baseTextStyles =
    "text-xs sm:text-sm font-semibold font-['Outfit'] tracking-tight transition-colors duration-100 ease-in-out";

  return (
    <div
      onClick={() => setCyclePos((prev) => (prev + 1) % ACTIVE_CYCLE.length)}
      role="note"
      aria-label="RiseWithMedia - Revenue Based Digital Marketing Agency"
      className={`${wrapperStyles} ${className}`}
    >
      <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 leading-snug">
        <span className="text-xs sm:text-sm leading-none shrink-0" aria-hidden="true">
          {prefixIcon}
        </span>

        {MOTIVE_SEGMENTS.map((seg, idx) => {
          const isActive = idx === activeSegIndex;

          if (seg.static) {
            return (
              <span
                key={seg.id}
                className={`${baseTextStyles} text-neutral-400`}
              >
                {seg.text}
              </span>
            );
          }

          const colorClass = isActive
            ? "text-[#12b7d4]"
            : isDark
              ? "text-white/95"
              : "text-[#0a0a0a]";

          return (
            <span
              key={seg.id}
              className={`${baseTextStyles} whitespace-nowrap ${colorClass}`}
            >
              {seg.text}
            </span>
          );
        })}
      </span>
    </div>
  );
}
