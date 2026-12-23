"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { TezzeractText } from "@/components/ui/TezzeractText";
import SlidingNumber from "@/components/landing/SlidingNumber";
import { formatGb, formatPrice, formatRate, monthlyPrice } from "@/lib/pricing";

/** What people store, with a typical size. Picking one moves the slider there; moving the slider
 *  afterwards changes only the size, so the pick stays selected. */
const PRESETS = [
  { gb: 100, label: "Everyday documents", art: "/images/calculator/sometimes.webp" },
  { gb: 1000, label: "Active projects", art: "/images/calculator/often.webp" },
  { gb: 10000, label: "Company archive", art: "/images/calculator/rarely.webp" },
];

/** Size-card render with the same hover as the "How it works" step images: it floats, glows
 *  softly, and is pulled toward the cursor while the card is hovered. */
function usePresetArt({ src, active, index }: { src: string; active: boolean; index: number }) {
  const reduceMotion = useReducedMotion();
  const boxRef = useRef<HTMLSpanElement>(null);
  const spring = { stiffness: 120, damping: 20, mass: 0.7 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const rotate = useSpring(0, spring);

  const reset = () => {
    x.set(0);
    y.set(0);
    rotate.set(0);
  };

  // Listens on the whole card, so the pull starts as soon as the cursor enters it.
  const onMove = (e: React.MouseEvent) => {
    const box = boxRef.current;
    if (reduceMotion || !box) return;
    const rect = box.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const distance = Math.hypot(dx, dy);
    const maxRadius = Math.max(rect.width, rect.height) * 0.9;
    if (distance === 0 || distance >= maxRadius) return reset();
    const intensity = Math.pow(1 - distance / maxRadius, 1.3);
    x.set((dx / distance) * intensity * 14);
    y.set((dy / distance) * intensity * 14);
    rotate.set((dx / distance) * intensity * 3);
  };

  return {
    onMove,
    reset,
    art: (
      // Hidden on phones, where the cards stack and the renders would only add height.
      <span ref={boxRef} className="relative mt-4 hidden min-h-[150px] flex-1 sm:block">
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-[15%] rounded-full bg-[#00A9EE]/15 blur-[30px]"
          style={{ x, y }}
          animate={reduceMotion ? undefined : { scale: [0.9, 1.15, 0.9], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 5.5 + index * 0.7, ease: "easeInOut", repeat: Infinity }}
        />
        {/* Hard Light sits on the pulled wrapper so it reaches the card behind the image. */}
        <motion.span className="absolute inset-0 block mix-blend-hard-light" style={{ x, y, rotate }}>
          <motion.span
            className="absolute inset-0 block"
            animate={reduceMotion ? undefined : { y: [-6, 6, -6], x: [-2, 2, -2], rotate: [-1.2, 1.2, -1.2] }}
            transition={{ duration: 5.2 + index * 0.6, ease: "easeInOut", repeat: Infinity }}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="180px"
              className={`object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.45)] transition-all duration-500 ${
                active ? "scale-[1.3] opacity-100" : "scale-[1.17] opacity-45"
              }`}
            />
          </motion.span>
        </motion.span>
      </span>
    ),
  };
}

function PresetCard({
  preset,
  index,
  active,
  onSelect,
}: {
  preset: (typeof PRESETS)[number];
  index: number;
  active: boolean;
  onSelect: () => void;
}) {
  const art = usePresetArt({ src: preset.art, active, index });
  return (
    <label
      onMouseMove={art.onMove}
      onMouseLeave={art.reset}
      className={`flex cursor-pointer flex-col rounded-2xl border px-4 py-3 text-left transition-colors duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#00A9EE] ${
        active ? "border-[#00A9EE] bg-[#00A9EE]/10" : "border-white/15 hover:border-white/30"
      }`}
    >
      <input
        type="radio"
        name="storage-preset"
        value={preset.gb}
        checked={active}
        onChange={onSelect}
        // Clicking the card that is already picked puts the slider back on its size.
        onClick={onSelect}
        className="sr-only"
      />
      <span className="block text-sm font-medium">{preset.label}</span>
      <span className="mt-1 block text-xs opacity-50">Around {formatGb(preset.gb)}</span>
      {art.art}
    </label>
  );
}

const MIN_GB = 1;
const MAX_GB = 10000;

function sliderToGb(t: number) {
  const raw = MIN_GB * Math.pow(MAX_GB / MIN_GB, t / 100);
  // Tidy values only, so the label and the price agree: whole GB under 10, then steps of 5 GB, 50 GB
  // and 500 GB (0.5 TB).
  const step = raw < 10 ? 1 : raw < 100 ? 5 : raw < 1000 ? 50 : 500;
  return Math.min(MAX_GB, Math.max(MIN_GB, Math.round(raw / step) * step));
}

/** Where the slider sits (0 to 100, logarithmic) for a given size; the inverse of sliderToGb. */
function gbToSlider(gb: number) {
  return (100 * Math.log(gb / MIN_GB)) / Math.log(MAX_GB / MIN_GB);
}

/** The preset nearest to a size on the slider's scale. */
const closestPreset = (gb: number) =>
  PRESETS.reduce((best, p) =>
    Math.abs(Math.log(p.gb / gb)) < Math.abs(Math.log(best.gb / gb)) ? p : best,
  ).gb;

interface CostCalculatorProps {
  /** Starting size, for pages that open on their own example. */
  initialGb?: number;
  intro?: string;
  /** Leave out the heading and intro, for a page whose hero already introduces the calculator. */
  bare?: boolean;
}

export default function CostCalculator({
  initialGb = 100,
  intro = "Slide to the space you need and see what it costs. Your bill follows what you store, up or down.",
  bare = false,
}: CostCalculatorProps) {
  const [position, setPosition] = useState(gbToSlider(initialGb));
  const [picked, setPicked] = useState(() => closestPreset(initialGb));

  const gb = sliderToGb(position);
  const totalText = formatPrice(monthlyPrice(gb));

  return (
    <section
      id="calculator"
      aria-label={bare ? "Estimate your monthly cost" : undefined}
      className={`relative px-4 sm:px-6 lg:px-8 ${bare ? "pb-16" : "py-16"}`}
    >
      {!bare && (
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="tz-heading text-3xl md:text-[40px] md:leading-[1.15]">Estimate your monthly cost</h2>
          <TezzeractText as="p" className="mx-auto mt-3 max-w-md opacity-70">
            {intro}
          </TezzeractText>
        </div>
      )}

      <div className={`mx-auto ${bare ? "" : "mt-10"} grid max-w-5xl gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 sm:rounded-[36px] md:grid-cols-[1.2fr_1fr] lg:rounded-[40px] xl:max-w-6xl`}>
        <div className="flex flex-col bg-[#161616] p-6 sm:p-8">
          <div className="flex items-baseline justify-between">
            <label htmlFor="storage-size" className="text-sm font-medium opacity-80">
              Storage needed
            </label>
            <span className="text-3xl font-light tracking-tight">{formatGb(gb)}</span>
          </div>
          <input
            id="storage-size"
            type="range"
            min={0}
            max={100}
            step="any"
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            className="tz-range mt-5 w-full"
            style={{ ["--fill" as string]: `${position}%` }}
            aria-valuetext={formatGb(gb)}
          />
          <div className="mt-2 flex justify-between text-xs opacity-40">
            <span>{formatGb(MIN_GB)}</span>
            <span>{formatGb(MAX_GB)}</span>
          </div>

          <fieldset className="mt-8 flex flex-1 flex-col">
            <legend className="text-sm font-medium opacity-80">What are you storing?</legend>
            <div className="mt-3 grid flex-1 gap-3 sm:grid-cols-3">
              {PRESETS.map((preset, i) => (
                <PresetCard
                  key={preset.gb}
                  preset={preset}
                  index={i}
                  active={picked === preset.gb}
                  onSelect={() => {
                    setPicked(preset.gb);
                    setPosition(gbToSlider(preset.gb));
                  }}
                />
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col bg-[#161616] p-6 text-sm sm:p-8">
          <p className="text-xs uppercase tracking-widest opacity-40">Estimate</p>
          <dl className="mt-5 space-y-3">
            <div className="flex justify-between gap-4">
              <dt className="font-medium opacity-60">Storage</dt>
              <dd>{formatGb(gb)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-medium opacity-60">Works out at</dt>
              <dd>{formatRate(gb)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-medium opacity-60">Space you don&apos;t use</dt>
              <dd>Free</dd>
            </div>
          </dl>

          <div className="mt-6 border-t border-dashed border-white/15 pt-6 md:mt-auto">
            <p className="flex items-baseline gap-1 font-sans text-5xl font-light tracking-tight">
              <span>$</span>
              <SlidingNumber value={totalText} />
            </p>
            <p className="mt-1 font-sans text-xs opacity-50">a month</p>
            <span className="sr-only" aria-live="polite">
              {`Estimated cost: $${totalText} a month for ${formatGb(gb)}.`}
            </span>
          </div>

          <a href="/waitlist" className="mt-6 inline-block font-sans">
            <TezzeractButton>Start storing {formatGb(gb)}</TezzeractButton>
          </a>
        </div>
      </div>
    </section>
  );
}
