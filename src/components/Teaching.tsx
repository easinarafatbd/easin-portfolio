"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { teaching } from "@/content";

// The one moment here: the number counts up and a dot lights for every learner.
export function Teaching() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.5 });
  const [n, setN] = useState(0);
  const count = reduce ? teaching.students : n;

  useEffect(() => {
    if (!seen || reduce) return;
    const a = animate(0, teaching.students, {
      duration: 1.8,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => a.stop();
  }, [seen, reduce]);

  return (
    <section id="teaching" className="py-24 md:py-32" aria-labelledby="teaching-title">
      <div className="wrap">
        <div
          ref={box}
          className="panel-warm grid gap-10 px-6 py-14 sm:px-10 md:grid-cols-[auto_1fr] md:items-center md:gap-16 md:px-16 md:py-20"
        >
          <div aria-hidden>
            <p className="text-[clamp(7rem,18vw,13rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-ink tabular-nums">
              {count}
            </p>
            {/* one dot per learner */}
            <div className="mt-8 grid w-fit grid-cols-[repeat(15,auto)] gap-[5px]">
              {Array.from({ length: teaching.students }, (_, i) => (
                <span
                  key={i}
                  className={`size-[9px] rounded-full transition-colors duration-300 ${i < count ? "bg-ink" : "bg-ink/10"}`}
                />
              ))}
            </div>
          </div>

          <div>
            <h2 id="teaching-title" className="h-sec">
              I taught {teaching.students} people digital marketing
            </h2>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-ink/75">
              In a government skills programme, across {teaching.labs} computer labs, with most of my
              students older than me. Every class came with its own slides, from the first ad to a live
              website.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {teaching.topics.map((t, i) => (
                <motion.li
                  key={t}
                  className="rounded-full bg-card/70 px-3.5 py-1.5 text-[0.92rem] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.7)]"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={seen ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1], delay: 0.6 + i * 0.07 }}
                >
                  {t}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
