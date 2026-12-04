"use client";

import { motion, useReducedMotion } from "motion/react";
import { education } from "@/content";

// School to university as a staircase that climbs; the courses I took alongside sit beneath it.
const year = (when: string) => Number(when.match(/\d{4}/)?.[0] ?? 0);
const split = (e: (typeof education)[number]) => {
  const [what, grade] = e.what.split(" · ");
  return { ...e, what, grade, now: e.when.includes("now") };
};
const isDegree = (w: string) => /dakhil|alim|bsc/i.test(w);
const steps = education.filter((e) => isDegree(e.what)).sort((a, b) => year(a.when) - year(b.when)).map(split);
const alongside = education.filter((e) => !isDegree(e.what)).sort((a, b) => year(a.when) - year(b.when)).map(split);

// each step a little taller and a little warmer than the last
const look = [
  { h: "lg:h-[230px]", bg: "bg-[#f6e3cf]", ink: "text-ink", sub: "text-ink/60", pill: "bg-white/70 text-ink/80" },
  { h: "lg:h-[300px]", bg: "bg-[#f1c999]", ink: "text-ink", sub: "text-ink/65", pill: "bg-white/70 text-ink/80" },
  { h: "lg:h-[370px]", bg: "bg-cocoa", ink: "text-ground", sub: "text-[#c9b3a1]", pill: "bg-honey text-ink" },
];

const ease = [0.2, 0.8, 0.2, 1] as const;

export function Education() {
  const reduce = useReducedMotion();

  return (
    <section id="education" className="py-24 md:py-32" aria-labelledby="edu-title">
      <div className="wrap">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 id="edu-title" className="h-sec">
            Where I learned
          </h2>
          <p className="max-w-[24rem] text-muted md:text-right">From school in Jhalakathi to computer science in Dhaka.</p>
        </div>

        {/* the staircase */}
        <ol className="mt-12 grid gap-3 lg:mt-16 lg:grid-cols-3 lg:items-end lg:gap-4">
          {steps.map((s, i) => {
            const l = look[i] ?? look[look.length - 1];
            return (
              <motion.li
                key={s.what}
                className={`relative flex origin-bottom flex-col justify-between overflow-hidden rounded-[28px] p-7 sm:p-8 ${l.h} ${l.bg}`}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease, delay: i * 0.12 }}
              >
                {/* the year, set large as the step's tread */}
                <p className={`text-[clamp(3rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums ${l.ink} opacity-90`}>
                  {year(s.when)}
                  {s.now && <span className="text-honey">+</span>}
                </p>
                <div className="mt-10 lg:mt-0">
                  <p className={`text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] ${l.ink}`}>{s.what}</p>
                  <p className={`mt-1 text-[0.95rem] ${l.sub}`}>{s.where}</p>
                  {(s.grade || s.now) && (
                    <span className={`mt-4 inline-block rounded-full px-3 py-1 text-[0.82rem] font-medium tabular-nums ${l.pill}`}>
                      {s.now ? "Studying now" : s.grade}
                    </span>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ol>

        {/* alongside */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:gap-4">
          {alongside.map((a, i) => (
            <motion.div
              key={a.what}
              className="flex items-center justify-between gap-6 rounded-[24px] bg-card px-7 py-6 shadow-[0_0_0_1px_var(--line)]"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, ease, delay: 0.3 + i * 0.1 }}
            >
              <div>
                <p className="text-[1.05rem] font-semibold tracking-[-0.01em]">{a.what}</p>
                <p className="mt-0.5 text-[0.92rem] text-muted">{a.where}</p>
              </div>
              <p className="shrink-0 text-2xl font-semibold tracking-[-0.03em] text-ink/80 tabular-nums">{a.when}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
