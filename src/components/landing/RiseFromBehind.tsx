"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

// Entrance used on the waitlist page: a block starts lower down and invisible, then rises into place
// while fading in. The page chains three of them (form, countdown, app window) with growing delays.

export default function RiseFromBehind({
  className,
  children,
  delay = 0.25,
  distance = 110,
  duration = 1.1,
  hidden,
}: {
  className?: string;
  children: ReactNode;
  delay?: number;
  distance?: number;
  duration?: number;
  hidden?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      aria-hidden={hidden || undefined}
      initial={reduceMotion ? false : { y: distance, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
