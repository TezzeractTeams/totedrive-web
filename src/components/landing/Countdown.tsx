"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
// Launch countdown for the waitlist page. Change LAUNCH to move the date (the +05:30 is Sri Lanka time,
// so everyone sees the same moment). Each digit rolls up when it changes.
const LAUNCH = "2027-01-20T12:00:00+05:30";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

// A digit sits in a taller box than it needs, with a soft fade at the top and bottom instead of a hard
// clip, and blurs a little as it rolls, so the old and new digits melt into each other.
// Each digit is painted with a soft top-to-bottom gradient (bright at the top, quieter at the bottom).
const INK = {
  backgroundImage: "linear-gradient(to bottom, rgba(255,255,255,0.95) 26%, rgba(255,255,255,0.38) 76%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  WebkitTextFillColor: "transparent",
} as const;

const FADE = "linear-gradient(to bottom, transparent 0%, #000 24%, #000 76%, transparent 100%)";

function Digit({ value, still }: { value: string; still: boolean }) {
  return (
    <span
      className="relative -my-[0.18em] inline-block h-[1.45em] w-[0.62em] text-center"
      style={{ maskImage: FADE, WebkitMaskImage: FADE }}
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={value}
          className="absolute inset-0 flex items-center justify-center"
          style={INK}
          initial={still ? false : { y: "-45%", opacity: 0, filter: "blur(5px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={still ? undefined : { y: "45%", opacity: 0, filter: "blur(5px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Unit({ label, value, pad }: { label: string; value: number; pad: number }) {
  const still = !!useReducedMotion();
  const text = String(value).padStart(pad, "0");
  return (
    <div className="flex flex-col items-center">
      <span className="mb-1.5 text-[10px] font-light uppercase text-white/45">{label}</span>
      <div className="flex text-[clamp(1.125rem,3.5vw,2.25rem)] font-sans font-light leading-none tracking-tight text-white/80">
        {text.split("").map((ch, i) => (
          <Digit key={text.length - i} value={ch} still={still} />
        ))}
      </div>
    </div>
  );
}

function Colon() {
  return (
    <span aria-hidden className="mx-0.5 mt-[2.6em] flex flex-col gap-1 self-start text-white/70 sm:mx-1.5 sm:gap-1.5">
      <span className="size-0.5 rounded-full bg-current sm:size-[3px]" />
      <span className="size-0.5 rounded-full bg-current sm:size-[3px]" />
    </span>
  );
}

export default function Countdown({ className = "" }: { className?: string }) {
  const [left, setLeft] = useState<ReturnType<typeof parts> | null>(null);

  useEffect(() => {
    const target = new Date(LAUNCH).getTime();
    const tick = () => setLeft(parts(target - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const t = left ?? { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return (
    <div
      role="timer"
      aria-label="Time until launch"
      className={`flex items-start justify-center transition-opacity duration-700 ${left ? "opacity-100" : "opacity-0"} ${className}`}
    >
      <Unit label="Days" value={t.days} pad={2} />
      <Colon />
      <Unit label="Hours" value={t.hours} pad={2} />
      <Colon />
      <Unit label="Minutes" value={t.minutes} pad={2} />
      <Colon />
      <Unit label="Seconds" value={t.seconds} pad={2} />
    </div>
  );
}
