"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

// Entrance for the waitlist form card: it starts lower down, hidden behind the app window below it
// (which is drawn in front), and rises into place while fading in.

export default function RiseFromBehind({ className, children }: { className?: string; children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { y: 110, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
