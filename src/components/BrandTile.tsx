"use client";

import { motion, useReducedMotion } from "motion/react";
import type { SimpleIcon } from "simple-icons";

// A glossy app-icon tile that sits inside a line of text, sized in em so it follows the font.
export function BrandTile({
  icon,
  bg,
  fg = "#fff",
  tilt = 0,
  delay = 0,
}: {
  icon: SimpleIcon;
  bg: string;
  fg?: string;
  tilt?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: tilt - 25, y: 10 }}
      animate={{ opacity: 1, scale: 1, rotate: tilt, y: 0 }}
      whileHover={reduce ? undefined : { scale: 1.12, rotate: 0, y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 16, delay }}
      className="relative mx-[0.08em] inline-grid size-[0.86em] translate-y-[0.06em] place-items-center overflow-hidden rounded-[0.24em] align-baseline"
      style={{
        background: bg,
        boxShadow: `inset 0 0.04em 0 rgb(255 255 255 / 0.55), inset 0 -0.08em 0.14em rgb(0 0 0 / 0.22), 0 0.16em 0.3em -0.12em ${bg === "#fff" ? "rgb(43 29 22 / 0.35)" : bg}, 0 0.04em 0.08em rgb(43 29 22 / 0.18)`,
      }}
    >
      {/* light falling on the top half */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/45 to-transparent" />
      <svg viewBox="0 0 24 24" className="relative size-[0.5em] drop-shadow-[0_0.02em_0.03em_rgb(0_0_0/0.25)]" fill={fg}>
        <path d={icon.path} />
      </svg>
    </motion.span>
  );
}
