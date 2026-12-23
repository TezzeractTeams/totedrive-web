"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTime,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ChevronDown } from "lucide-react";
import FileFace from "@/components/product/FileFace";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { TezzeractButtonLight } from "@/components/ui/TezzeractButtonLight";
import { TezzeractH1 } from "@/components/ui/TezzeractH1";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { CARD_HEIGHT_UNITS, FolderBack, FolderFlap, FolderSheet } from "@/components/landing/HeroScrollFolder";
import { FeatureCopy, SharingCursors, FeaturesStatic } from "@/components/landing/FeaturesNew";
import { SyncBeams, SyncDevices } from "@/components/landing/SyncScene";
import SlidingNumber from "@/components/landing/SlidingNumber";
import AuroraBackground from "@/components/landing/AuroraBackground";
import { BASE_RATE, formatPrice, monthlyPrice } from "@/lib/pricing";
import { SecurityBackdrop, SecurityFront } from "@/components/landing/SecurityScene";
import HeroDriveWindow, { windowTop } from "@/components/landing/HeroDriveWindow";
import {
  CARD_FIT,
  descriptionTop,
  headingTop,
  isMobile,
  CARD_REST,
  GRABS,
  HERO_END,
  SHARE_END,
  SYNC_END,
  SECURE_END,
  syncTimeline,
  MOBILE_MAX,
  ease,
  folderFullY,
  folderRestScale,
  folderRestY,
  folderScale,
  folderTarget,
  grabMotion,
  lerp,
  seg,
  type Grab,
} from "@/components/landing/heroSceneMath";

interface FloatingFile {
  name: string;
  size: string;
  /** Start position on desktop, as a fraction of the stage (card centre). */
  at: [number, number];
  /** Start position on phones; null hides the card there. */
  mobileAt: [number, number] | null;
  scale: number;
  tilt: number;
}

// Order is also the order the cards fly into the folder.
const FILES: FloatingFile[] = [
  {
    name: "notes.docx",
    size: "84 KB",
    at: [0.417, 0.08],
    mobileAt: [0.5, 0.04],
    scale: 0.6,
    tilt: -5,
  },
  {
    name: "brief.pdf",
    size: "2.1 MB",
    at: [0.145, 0.14],
    mobileAt: [0.15, 0.05],
    scale: 1.25,
    tilt: -8,
  },
  {
    name: "clip.mp4",
    size: "1.2 GB",
    at: [0.712, 0.09],
    mobileAt: [0.85, 0.05],
    scale: 0.95,
    tilt: 6,
  },
  {
    name: "song.mp3",
    size: "7.4 MB",
    at: [0.85, 0.205],
    mobileAt: null,
    scale: 0.75,
    tilt: -4,
  },
  {
    name: "photos/",
    size: "8.4 GB",
    at: [0.11, 0.42],
    mobileAt: null,
    scale: 0.95,
    tilt: 5,
  },
  {
    name: "backup.zip",
    size: "16.7 GB",
    at: [0.884, 0.585],
    mobileAt: [0.87, 0.8],
    scale: 1.3,
    tilt: 7,
  },
  {
    name: "logo.fig",
    size: "12 MB",
    at: [0.14, 0.68],
    mobileAt: [0.13, 0.81],
    scale: 1.15,
    tilt: -6,
  },
  {
    name: "data.csv",
    size: "640 KB",
    at: [0.29, 0.76],
    mobileAt: [0.32, 0.125],
    scale: 0.6,
    tilt: 4,
  },
  {
    name: "site.html",
    size: "18 KB",
    at: [0.77, 0.77],
    mobileAt: [0.68, 0.125],
    scale: 0.9,
    tilt: -5,
  },
];

/** When card `index` flies into the folder, as a window of the hero progress. */
const flightWindow = (index: number) => {
  const start = 0.2 + index * 0.045;
  return [start, start + 0.27] as const;
};

const SIZE_UNITS: Record<string, number> = { KB: 1e-6, MB: 1e-3, GB: 1 };
/** "16.7 GB" -> 16.7, "84 KB" -> 0.000084 */
const sizeToGb = (size: string) => {
  const [amount, unit] = size.split(" ");
  return Number(amount) * (SIZE_UNITS[unit] ?? 0);
};

/** The hero track is this much longer than its scenes up to the security exit need (see HeroNew). */
const TRACK_GROW = 1.15;

// The landing's timeline, by window progress (0 to 1): the window rises, the folder morphs and travels
// into its slot, then the app's own folder card takes over.
const riseAt = (p: number) => ease(seg(p, 0, 0.45));
const morphAt = (p: number) => ease(seg(p, 0.02, 0.25));
const landAt = (p: number) => ease(seg(p, 0.12, 0.7));
const swapAt = (p: number) => ease(seg(p, 0.72, 0.82));
const windowYAt = (p: number, w: number, h: number) => lerp(h + 40, windowTop(w), riseAt(p));

/** Fade-up entrance: each block fades in while rising 24px, staggered by `order`. */
function Reveal({ order, animate, children }: { order: number; animate: boolean; children: React.ReactNode }) {
  if (!animate) return <div className="w-full">{children}</div>;
  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        delay: 0.1 + order * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function HeroCopy({
  animate = false,
  lineOpacity,
  lineY,
}: {
  animate?: boolean;
  lineOpacity?: MotionValue<number>;
  lineY?: MotionValue<number>;
}) {
  return (
    <>
      <Reveal order={1} animate={animate}>
        <TezzeractH1
          className="md:text-center lg:text-[clamp(40px,5vw,64px)] lg:leading-[1.1]"
          style={{
            backgroundImage: "linear-gradient(60deg, #FFFFFF 0%, #B6E6FA 100%)",
          }}
        >
          Your files, stored simply.
          <br />
          Pay only for what you use.
        </TezzeractH1>
      </Reveal>

      <Reveal order={2} animate={animate}>
        <TezzeractText as="p" className="mx-auto mt-6 max-w-xl text-lg opacity-70">
          No subscriptions. No tiers you don&apos;t need. ToteDrive charges you for the space you actually fill —
          nothing more.
        </TezzeractText>
      </Reveal>

      <Reveal order={3} animate={animate}>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="/waitlist">
            <TezzeractButton>Get started free</TezzeractButton>
          </a>
          <a href="#calculator">
            <TezzeractButtonLight>Calculate cost</TezzeractButtonLight>
          </a>
        </div>
      </Reveal>

      <Reveal order={4} animate={animate}>
        <TezzeractText as="p" className="mt-6 text-sm opacity-50">
          No credit card required · Cancel anytime, there&apos;s nothing to cancel
        </TezzeractText>
      </Reveal>

      <Reveal order={5} animate={animate}>
        {/* Fades out quickly on the first bit of scroll, a little ahead of the copy above it. */}
        <motion.div style={{ opacity: lineOpacity, y: lineY }}>
          <div aria-hidden className="tz-scroll-line mt-8" />
        </motion.div>
      </Reveal>
    </>
  );
}

// Animated brand-blue aurora, faded out toward the bottom and sides so it sits where the old
// static glow was: strongest around the top centre of the stage.
const GLOW_MASK = "radial-gradient(ellipse 70% 65% at 50% 22%, #000 30%, transparent 100%)";

/** `lowered` moves it down with the pinned hero copy (see the stage below). */
function Glow({ lowered = false }: { lowered?: boolean }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 -z-10 h-[85%] opacity-80 ${lowered ? "top-16 md:top-[60px]" : "top-0"}`}
      style={{ maskImage: GLOW_MASK, WebkitMaskImage: GLOW_MASK }}
    >
      <AuroraBackground />
    </div>
  );
}

/** The folder's spot: offset from the stage's centre line, bottom edge and scale. */
type Placed = { x: number; y: number; scale: number };

function FileCard({
  file,
  index,
  progress,
  shareP,
  syncP,
  secureP,
  exitP,
  grab,
  time,
  stageW,
  stageH,
  place,
  fade,
}: {
  file: FloatingFile;
  index: number;
  /** Hero progress: the card flying into the folder. */
  progress: MotionValue<number>;
  /** Sharing progress: the card being taken back out, if someone grabs it. */
  shareP: MotionValue<number>;
  /** Sync progress: the folder (and the cards in it) shrinking to dock under the heading. */
  syncP: MotionValue<number>;
  /** Security progress: the folder shrinking into the shield. */
  secureP: MotionValue<number>;
  /** Exit progress: the folder coming down to the next section. */
  exitP: MotionValue<number>;
  grab?: Grab;
  time: MotionValue<number>;
  stageW: MotionValue<number>;
  stageH: MotionValue<number>;
  /** Moves the folder (and so the cards in it) into the product window's landing slot. */
  place: (folder: { y: number; scale: number }) => Placed;
  /** Fades the card out once the folder has turned into the app's folder tile. */
  fade: MotionValue<number>;
}) {
  const [flightStart, flightEnd] = flightWindow(index);
  const endTilt = ((index % 3) - 1) * 2;

  const startOf = (w: number) => {
    const mobile = w < MOBILE_MAX;
    return {
      at: mobile ? file.mobileAt : file.at,
      scale: mobile ? 0.55 : file.scale,
    };
  };

  const local = () => seg(progress.get(), flightStart, flightEnd);
  const grabbed = () => (grab ? grabMotion(shareP.get(), grab, stageW.get(), stageH.get()) : null);

  const x = useTransform(() => {
    const w = stageW.get();
    const t = local();
    const dx = grabbed()?.dx ?? 0;
    const across = place({ y: 0, scale: 1 }).x;
    const { at } = startOf(w);
    if (!at) return 0;
    return (at[0] - 0.5) * w * (1 - ease(seg(t, 0, 0.7))) + dx + across;
  });

  const y = useTransform(() => {
    const w = stageW.get();
    const h = stageH.get();
    const t = local();
    // Read every input before any early return: the value only re-runs for the
    // motion values it read on its first run (when the stage is still unmeasured).
    const now = time.get();
    const folder = place(folderTarget(w, h, syncP.get(), secureP.get(), exitP.get()));
    const g = grabbed();
    const start = startOf(w);
    if (!start.at) return 0;
    const s = folderScale(w);
    const bob = Math.sin(now / 900 + index * 1.7) * 6 * (1 - seg(t, 0, 0.15));
    // The floating navbar covers the top of the stage, so the cards start lower. The shift is
    // largest for the top row and fades to nothing at the bottom, keeping the layout balanced.
    const belowNav = (w < MOBILE_MAX ? 70 : 60) * (1 - start.at[1]);
    const startY = start.at[1] * h + belowNav + 50 * start.scale - h + bob;
    const endY = folder.y - CARD_REST * folder.scale;
    const aboveY = endY - 72 * s;
    const flight = t < 0.65 ? lerp(startY, aboveY, ease(t / 0.65)) : lerp(aboveY, endY, ease((t - 0.65) / 0.35));
    return g ? flight - g.lift + g.dy : flight;
  });

  const scale = useTransform(() => {
    const w = stageW.get();
    const folder = place(folderTarget(w, stageH.get(), syncP.get(), secureP.get(), exitP.get()));
    const stored = lerp(startOf(w).scale, folder.scale * CARD_FIT, ease(seg(local(), 0, 0.65)));
    return stored * lerp(1, 0.82, grabbed()?.dragged ?? 0);
  });

  const rotate = useTransform(
    () => lerp(file.tilt, endTilt, ease(seg(local(), 0, 0.65))) + (grab ? grab.tilt * (grabbed()?.dragged ?? 0) : 0),
  );
  // Stored cards sit behind the glass flap; a card someone is holding comes in front of it.
  const zIndex = useTransform(() => (grab && shareP.get() >= grab.drag[0] ? 25 : 10));

  // In the resting hero the cards are frosted glass; as soon as the scroll scene starts they
  // cross-fade to the app's own file cards, used in the rest of the scenes.
  const solid = useTransform(() => ease(seg(progress.get(), 0.02, 0.16)));
  const glass = useTransform(() => 1 - solid.get());

  // Magnetic pull towards the cursor, as on the 3D renders (FloatingImage.tsx). Only in the resting
  // hero: it fades out over the first moment of scrolling, before the cards fly into the folder.
  const reduceMotion = useReducedMotion();
  const faceRef = useRef<HTMLDivElement>(null);
  const spring = { stiffness: 120, damping: 20, mass: 0.7 };
  const pullX = useSpring(0, spring);
  const pullY = useSpring(0, spring);
  const pullRotate = useSpring(0, spring);
  const atRest = useTransform(() => 1 - seg(progress.get(), 0, 0.03));
  const magnetX = useTransform(() => pullX.get() * atRest.get());
  const magnetY = useTransform(() => pullY.get() * atRest.get());
  const magnetRotate = useTransform(() => pullRotate.get() * atRest.get());

  useEffect(() => {
    if (reduceMotion) return;
    const reset = () => {
      pullX.set(0);
      pullY.set(0);
      pullRotate.set(0);
    };
    const onMove = (e: MouseEvent) => {
      const box = faceRef.current;
      if (!box || atRest.get() <= 0) return reset();
      const rect = box.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy);
      const maxRadius = Math.max(rect.width, rect.height) * 1.1;
      if (distance > 0 && distance < maxRadius) {
        const intensity = Math.pow(1 - distance / maxRadius, 1.3);
        pullX.set((dx / distance) * intensity * 20);
        pullY.set((dy / distance) * intensity * 20);
        pullRotate.set((dx / distance) * intensity * 4);
      } else {
        reset();
      }
    };
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", reset);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", reset);
    };
  }, [reduceMotion, pullX, pullY, pullRotate, atRest]);

  return (
    <motion.div
      aria-hidden
      className={`absolute bottom-0 left-1/2 -ml-[64px] h-[100px] w-[128px] origin-bottom ${
        file.mobileAt ? "block" : "hidden md:block"
      }`}
      style={{ x, y, scale, rotate, zIndex, opacity: fade }}
    >
      <motion.div ref={faceRef} className="absolute inset-0" style={{ x: magnetX, y: magnetY, rotate: magnetRotate }}>
        <motion.div
          className="absolute inset-0 rounded-xl bg-[var(--td-surface)] shadow-[0_6px_24px_-6px_rgba(0,0,0,0.7)] [container-type:inline-size]"
          style={{ opacity: solid }}
        >
          <div className="td-panel absolute inset-0 rounded-xl">
            <FileFace name={file.name} size={file.size} />
          </div>
        </motion.div>
        <motion.div
          className="absolute inset-0 rounded-xl border border-white/15 bg-[linear-gradient(60deg,rgba(0,169,238,0.16)_0%,rgba(255,255,255,0.06)_100%)] text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md [container-type:inline-size]"
          style={{ opacity: glass }}
        >
          <FileFace name={file.name} size={file.size} muted />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Running cost of everything stored so far, shown under the folder while the files go in. */
function CostReadout({
  progress,
  stageW,
  stageH,
}: {
  progress: MotionValue<number>;
  stageW: MotionValue<number>;
  stageH: MotionValue<number>;
}) {
  const [text, setText] = useState({ price: "0.00", gb: "0.0" });

  const stored = () => {
    const mobile = stageW.get() < MOBILE_MAX;
    return FILES.reduce((total, file, i) => {
      if (mobile && !file.mobileAt) return total; // not shown on phones, so not counted
      const [start, end] = flightWindow(i);
      return total + sizeToGb(file.size) * ease(seg(progress.get(), start + 0.5 * (end - start), end));
    }, 0);
  };
  useMotionValueEvent(progress, "change", () => {
    const gb = stored();
    const next = { price: formatPrice(monthlyPrice(gb)), gb: gb.toFixed(1) };
    setText((prev) => (prev.price === next.price && prev.gb === next.gb ? prev : next));
  });

  // Fades up in as the files start to fly, and fades up out as the last one lands.
  const shown = () => ease(seg(progress.get(), 0.2, 0.32)) * (1 - ease(seg(progress.get(), 0.9, 0.99)));
  const opacity = useTransform(shown);
  const y = useTransform(
    () =>
      descriptionTop(stageW.get(), stageH.get()) -
      4 +
      24 * (1 - ease(seg(progress.get(), 0.2, 0.32))) -
      24 * ease(seg(progress.get(), 0.9, 0.99)),
  );

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 z-30 px-6 text-center"
      style={{ opacity, y }}
    >
      <p className="flex items-baseline justify-center gap-1 text-5xl font-light tracking-tight">
        <span>$</span>
        <SlidingNumber value={text.price} />
      </p>
      <p className="mt-1 text-xs opacity-50">a month</p>
      <p className="mt-3 inline-flex items-baseline gap-1 text-xs font-medium opacity-60">
        <SlidingNumber value={text.gb} /> GB stored · ${BASE_RATE} / GB
      </p>
    </motion.div>
  );
}

const COST_HEADING = "Pay only for the space you fill";

/**
 * Heading for the files-into-folder scene. It fades up in as the files start to fly, glides down
 * from a higher spot to the usual heading spot as the folder grows, then fades up out together
 * with the cost readout.
 */
function CostHeading({
  progress,
  stageW,
  stageH,
}: {
  progress: MotionValue<number>;
  stageW: MotionValue<number>;
  stageH: MotionValue<number>;
}) {
  const opacity = useTransform(() => ease(seg(progress.get(), 0.2, 0.32)) * (1 - ease(seg(progress.get(), 0.9, 0.99))));
  const y = useTransform(() => {
    const w = stageW.get();
    const h = stageH.get();
    const p = progress.get();
    const end = headingTop(w, h);
    const start = Math.max(16, end - (isMobile(w) ? 70 : 120));
    return (
      lerp(start, end, ease(seg(p, 0.2, 0.85))) + 24 * (1 - ease(seg(p, 0.2, 0.32))) - 24 * ease(seg(p, 0.9, 0.99))
    );
  });

  return (
    <motion.h2
      className="tz-heading pointer-events-none absolute inset-x-0 top-0 z-30 px-6 text-center text-3xl md:text-[40px] md:leading-[1.15]"
      style={{ opacity, y, fontFamily: "var(--font-manrope)" }}
    >
      {COST_HEADING}
    </motion.h2>
  );
}

export default function HeroNew({ withSharing = true }: { withSharing?: boolean }) {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [measured, setMeasured] = useState(false);
  const stageW = useMotionValue(0);
  const stageH = useMotionValue(0);
  const time = useTime();

  const { scrollYProgress: rawScroll } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  // The track is TRACK_GROW times longer than the scenes before the window need, so they keep their
  // speed: they play over the first part of it, and the product window takes the rest.
  const grow = withSharing ? TRACK_GROW : 1;
  const scrollYProgress = useTransform(() => Math.min(1, rawScroll.get() * grow));
  // The window starts once the security text has faded (30% into the exit) and runs to the end.
  const windowP = useTransform(() =>
    withSharing ? seg(rawScroll.get(), (SECURE_END + 0.3 * (1 - SECURE_END)) / TRACK_GROW, 1) : 0,
  );
  // Everything in the landing is worked out straight from windowP, not from each other's motion values:
  // on a big scroll jump a chained value can be read before it has updated, and then stay stale.
  const rise = useTransform(() => riseAt(windowP.get()));
  // While the window rises the dark folder morphs into ToteDrive's folder card, finishing by the time
  // the window is about halfway up; the finished card then shrinks into its slot, where the real
  // tile (with its name and item count) takes over from it.
  const morph = useTransform(() => morphAt(windowP.get()));
  const swap = useTransform(() => swapAt(windowP.get()));
  // The folder hands over to the card in one step (see HeroDriveWindow).
  const fade = useTransform((): number => (swapAt(windowP.get()) > 0 ? 0 : 1));
  // The files peeking out of the folder give way to the card's blank sheet, which covers them first.
  const cardFade = useTransform(() => 1 - ease(seg(morphAt(windowP.get()), 0.3, 0.6)));
  const sheetFade = useTransform(() => (swapAt(windowP.get()) > 0 ? 0 : Math.min(1, morphAt(windowP.get()) * 3)));
  // The track is split in two: the hero plays first, then the sharing scene.
  const heroEnd = withSharing ? HERO_END : 1;
  const progress = useTransform(() => seg(scrollYProgress.get(), 0, heroEnd));
  const shareP = useTransform(() => (withSharing ? seg(scrollYProgress.get(), heroEnd, SHARE_END) : 0));
  // After the sharing scene the next feature's text takes over, then the sync scene plays (devices and beams).
  const syncP = useTransform(() => (withSharing ? syncTimeline(seg(scrollYProgress.get(), SHARE_END, SYNC_END)) : 0));

  // Last: the security scene (text swap, then the circle, ring and shield).
  const secureP = useTransform(() => (withSharing ? seg(scrollYProgress.get(), SYNC_END, SECURE_END) : 0));

  // Finally the exit: the security text fades up and out and the folder comes down.
  const exitP = useTransform(() => (withSharing ? seg(scrollYProgress.get(), SECURE_END, 1) : 0));

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      stageW.set(stage.clientWidth);
      stageH.set(stage.clientHeight);
      setMeasured(true);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [stageW, stageH, reduceMotion]);

  // The landing slot inside the window (measured by the window) and the window's own position.
  const slotX = useMotionValue(0);
  const slotTop = useMotionValue(0);
  const slotW = useMotionValue(0);
  const slotH = useMotionValue(0);
  const windowY = useTransform(() => windowYAt(windowP.get(), stageW.get(), stageH.get()));

  /** The folder's spot, moved toward the landing slot as `land` goes from 0 to 1. */
  const place = (folder: { y: number; scale: number }): Placed => {
    // Read every input up front (see the note in FileCard about early returns).
    const p = windowP.get();
    const t = landAt(p);
    const m = morphAt(p);
    const top = windowYAt(p, stageW.get(), stageH.get()) + slotTop.get();
    const across = slotX.get();
    const width = slotW.get();
    const height = slotH.get();
    const h = stageH.get();
    if (t <= 0 || width <= 0) return { x: 0, ...folder };
    // Sized to sit inside the slot, centred in it; y is the folder's bottom edge from the stage bottom.
    // As it morphs into the folder card it grows to fill the slot exactly.
    const scale = (width * lerp(0.84, 1, m)) / 180;
    const centred = top + height / 2 + 65 * scale;
    const bottom = lerp(centred, top + height, m) - h;
    // Travel by the folder's centre, not its bottom edge: the folder is scaled from its bottom, so
    // moving the bottom edge made it look like it arrived first and then shrank in place. This way
    // it shrinks as it travels into the slot.
    const half = lerp(130, CARD_HEIGHT_UNITS, m) / 2;
    const fromCentre = folder.y - half * folder.scale;
    const toCentre = bottom - half * scale;
    const s = lerp(folder.scale, scale, t);
    return { x: across * t, y: lerp(fromCentre, toCentre, t) + half * s, scale: s };
  };

  const folderY = useTransform(() => {
    const w = stageW.get();
    return lerp(
      folderRestY(folderRestScale(w)),
      place(folderTarget(w, stageH.get(), syncP.get(), secureP.get(), exitP.get())).y,
      ease(seg(progress.get(), 0, 0.3)),
    );
  });
  const folderSize = useTransform(() => {
    const w = stageW.get();
    return lerp(
      folderRestScale(w),
      place(folderTarget(w, stageH.get(), syncP.get(), secureP.get(), exitP.get())).scale,
      ease(seg(progress.get(), 0, 0.3)),
    );
  });
  const folderX = useTransform(() => place({ y: 0, scale: 1 }).x);
  const flapAngle = useTransform(() => {
    const p = progress.get();
    const q = shareP.get();
    const storing = ease(seg(p, 0.08, 0.28)) * (1 - ease(seg(p, 0.86, 1)));
    const sharing = ease(seg(q, 0.1, 0.22)) * (1 - ease(seg(q, 0.87, 1)));
    return -50 * Math.max(storing, sharing);
  });

  const copyOpacity = useTransform(() => 1 - ease(seg(progress.get(), 0.02, 0.24)));
  const copyY = useTransform(() => -70 * ease(seg(progress.get(), 0.02, 0.3)));
  // The scroll cue lifts and fades a little ahead of the copy, so it is gone before the folder arrives.
  const lineOpacity = useTransform(() => 1 - ease(seg(progress.get(), 0, 0.08)));
  const lineY = useTransform(() => -40 * ease(seg(progress.get(), 0, 0.12)));
  const copyPointerEvents = useTransform(() => (progress.get() > 0.15 ? "none" : "auto"));

  if (reduceMotion) {
    return (
      <>
        <section className="relative flex min-h-[calc(100svh-68px)] items-center justify-center overflow-hidden px-6 py-20">
          <Glow />
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <HeroCopy />
          </div>
        </section>
        {withSharing && <FeaturesStatic />}
      </>
    );
  }

  return (
    <section
      ref={trackRef}
      className={`relative ${withSharing ? "-mb-20 h-[1018vh] md:-mb-28 md:h-[1380vh]" : "h-[200vh] md:h-[240vh]"}`}
    >
      <div ref={stageRef} className="pointer-events-none sticky top-0 h-[100svh] overflow-hidden">
        <Glow lowered />

        <motion.div
          className="relative z-30 mx-auto flex h-full max-w-3xl flex-col items-center justify-center px-6 pb-[68px] pt-[128px] text-center md:pt-[120px]"
          style={{
            opacity: copyOpacity,
            y: copyY,
            pointerEvents: copyPointerEvents,
          }}
        >
          <HeroCopy animate lineOpacity={lineOpacity} lineY={lineY} />
        </motion.div>

        <div className={`absolute inset-0 transition-opacity duration-700 ${measured ? "opacity-100" : "opacity-0"}`}>
          {withSharing && (
            <HeroDriveWindow y={windowY} rise={rise} swap={swap} slotX={slotX} slotTop={slotTop} slotW={slotW} slotH={slotH} />
          )}
          {withSharing && <SecurityBackdrop secureP={secureP} stageW={stageW} stageH={stageH} />}
          <FolderBack x={folderX} y={folderY} scale={folderSize} opacity={fade} morph={morph} />
          {FILES.map((file, i) => (
            <FileCard
              key={file.name}
              file={file}
              index={i}
              progress={progress}
              shareP={shareP}
              syncP={syncP}
              secureP={secureP}
              exitP={exitP}
              grab={GRABS.find((g) => g.file === file.name)}
              time={time}
              stageW={stageW}
              stageH={stageH}
              place={place}
              fade={cardFade}
            />
          ))}
          <FolderSheet x={folderX} y={folderY} scale={folderSize} opacity={sheetFade} morph={morph} />
          <FolderFlap x={folderX} y={folderY} scale={folderSize} rotateX={flapAngle} opacity={fade} morph={morph} />
          {withSharing && <CostReadout progress={progress} stageW={stageW} stageH={stageH} />}
          {withSharing && <CostHeading progress={progress} stageW={stageW} stageH={stageH} />}
          {withSharing && (
            <>
              <FeatureCopy
                shareP={shareP}
                syncP={syncP}
                secureP={secureP}
                exitP={exitP}
                stageW={stageW}
                stageH={stageH}
              />
              <SharingCursors shareP={shareP} stageW={stageW} stageH={stageH} />
              <SyncBeams syncP={syncP} time={time} stageW={stageW} stageH={stageH} />
              <SyncDevices syncP={syncP} stageW={stageW} stageH={stageH} />
              <SecurityFront secureP={secureP} stageW={stageW} stageH={stageH} />
            </>
          )}
        </div>

        {withSharing && <ScrollCue scroll={scrollYProgress} heroEnd={heroEnd} />}
      </div>
    </section>
  );
}

/**
 * Round "scroll down" button at the bottom of the pinned stage. It fades in from below as the
 * sharing scene starts and fades out upward as the security scene ends.
 */
function ScrollCue({ scroll, heroEnd }: { scroll: MotionValue<number>; heroEnd: number }) {
  const inP = useTransform(() => ease(seg(scroll.get(), heroEnd, heroEnd + 0.02)));
  const outP = useTransform(() => ease(seg(scroll.get(), SECURE_END - 0.025, SECURE_END)));
  const opacity = useTransform(() => inP.get() * (1 - outP.get()));
  const y = useTransform(() => (1 - inP.get()) * 28 - outP.get() * 28);
  const pointerEvents = useTransform(() => (opacity.get() > 0.5 ? "auto" : "none"));

  return (
    <motion.button
      type="button"
      aria-label="Scroll down"
      onClick={() => window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" })}
      className="tz-scroll-cue absolute bottom-[13%] left-1/2 z-40 md:bottom-[6.7%] -ml-[25px]"
      style={{ opacity, y, pointerEvents }}
    >
      <ChevronDown className="tz-scroll-cue-arrow h-7 w-7" strokeWidth={1.5} />
    </motion.button>
  );
}
