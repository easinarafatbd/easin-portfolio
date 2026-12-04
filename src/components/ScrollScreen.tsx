"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { PeekBuddy } from "./PeekBuddy";

// A big screen that leans back under the hero text and stands up straight as you scroll.
// A 3D honey bear cub peeks over its top middle.
export function ScrollScreen({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  const rotateX = useTransform(p, [0.35, 1], [24, 0]);
  const scale = useTransform(p, [0.35, 1], [0.9, 1]);
  const y = useTransform(p, [0.35, 1], [30, 0]);

  return (
    <div ref={ref} className="pt-[clamp(60px,7vw,100px)] [perspective:1400px]">
      <motion.div
        style={reduce ? undefined : { rotateX, scale, y, transformOrigin: "50% 0%" }}
        className="relative mx-auto max-w-[1260px] rounded-[30px] bg-gradient-to-b from-[#3a281d] to-[#24170f] p-2.5 shadow-[0_0_0_1px_rgb(255_255_255/0.08)_inset,0_1px_0_rgb(255_255_255/0.12)_inset,0_50px_100px_-40px_rgb(43_29_22/0.7),0_30px_60px_-30px_rgb(217_119_58/0.35)] will-change-transform sm:p-3.5"
      >
        <PeekBuddy progress={p} still={reduce} />
        <div className="relative overflow-hidden rounded-[20px] bg-cocoa ring-1 ring-black/40 h-[480px] sm:h-[540px] md:h-[600px] lg:h-[660px]">
          {children}
          {/* glass reflection */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.06)_0%,transparent_35%)]" aria-hidden />
        </div>
      </motion.div>
      {/* the stand under the screen */}
      <div className="mx-auto h-5 w-[34%] max-w-[300px] rounded-b-[14px] bg-gradient-to-b from-[#24170f] to-[#3a281d]" aria-hidden />
      <div className="mx-auto h-2 w-[46%] max-w-[420px] rounded-full bg-[#2a1c14]/25 blur-[2px]" aria-hidden />
    </div>
  );
}
