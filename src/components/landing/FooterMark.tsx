"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";

// The icon tile in the footer headline. Same micro-interaction as the floating 3D renders
// (FloatingImage): it drifts gently, is pulled a little toward the cursor, and glows softly behind.
// It listens on the window, not on itself, so it never blocks clicks. No Hard Light blend here,
// because the tile is a solid brand colour that should stay as it is.

export default function FooterMark() {
  const reduceMotion = useReducedMotion();
  const boxRef = useRef<HTMLSpanElement>(null);

  const spring = { stiffness: 120, damping: 20, mass: 0.7 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const rotate = useSpring(0, spring);

  useEffect(() => {
    if (reduceMotion) return;

    const reset = () => {
      x.set(0);
      y.set(0);
      rotate.set(0);
    };

    const onMove = (e: MouseEvent) => {
      const box = boxRef.current;
      if (!box) return;
      const rect = box.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy);
      // The reach and pull are measured against the tile's size, so they suit any screen width.
      const maxRadius = rect.width * 1.6;
      if (distance > 0 && distance < maxRadius) {
        const intensity = Math.pow(1 - distance / maxRadius, 1.3);
        x.set((dx / distance) * intensity * rect.width * 0.22);
        y.set((dy / distance) * intensity * rect.width * 0.22);
        rotate.set((dx / distance) * intensity * 6);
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
  }, [reduceMotion, x, y, rotate]);

  return (
    <span ref={boxRef} aria-hidden className="pointer-events-none relative inline-block size-[0.95em] shrink-0">
      {/* Soft glow behind the tile */}
      <motion.span
        className="absolute -inset-[18%] rounded-full bg-[#00A9EE]/30 blur-[28px]"
        style={{ x, y }}
        animate={reduceMotion ? undefined : { scale: [0.9, 1.15, 0.9], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 5.5, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.span className="absolute inset-0 block" style={{ x, y, rotate }}>
        {/* Continuous floating motion */}
        <motion.span
          className="absolute inset-0 grid place-items-center rounded-[28%] bg-[linear-gradient(135deg,#00A8EE_0%,#00378A_100%)] text-white shadow-[0_0.12em_0.4em_-0.1em_rgba(26,90,255,0.65),inset_0_1px_0_rgba(255,255,255,0.35)]"
          animate={reduceMotion ? undefined : { y: [-6, 6, -6], x: [-2, 2, -2], rotate: [-1.2, 1.2, -1.2] }}
          transition={{ duration: 5.2, ease: "easeInOut", repeat: Infinity }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand/totedrive-icon-white.svg" alt="" width={266} height={229} className="h-auto w-[56%]" />
        </motion.span>
      </motion.span>
    </span>
  );
}
