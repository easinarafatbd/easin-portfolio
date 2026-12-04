"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

// From the first line of code to now. On wide screens the years slide past sideways as you scroll down.
const steps = [
  { when: "2022", title: "Dakhil, science", line: "Finished school with a GPA of 5.00 out of 5." },
  { when: "2023", title: "Wrote my first code", line: "Started Complete Web Development at Programming Hero, batch 8." },
  { when: "2024", title: "Alim, science", line: "GPA 4.88 out of 5, and finished the web development course." },
  { when: "Jan 2025", title: "Started ScaleUp Web", line: "My own studio: online stores, news sites and SaaS for clients." },
  { when: "2025", title: "BSc in CSE", line: "Started at University of Scholars, and did 600 hours of freelancing training." },
  { when: "Nov 2025", title: "Taught 75 learners", line: "Digital marketing in three computer labs, in a government skills programme." },
  { when: "Sep 2026", title: "Joined Next Leaders", line: "Sole developer. I built the company's production server on a mini PC." },
  { when: "Now", title: "FB Lead Finder", line: "About 200,000 pages and 1,000,000 ads processed for paying users." },
];

function Step({ s, i, last, row }: { s: (typeof steps)[number]; i: number; last: boolean; row: boolean }) {
  return (
    <li className={`relative shrink-0 ${row ? "w-[19rem] pt-12" : "w-full pl-10"}`}>
      {/* the dot on the rail */}
      <span className={`absolute left-0 grid size-4 place-items-center ${row ? "top-0" : "top-1.5"}`} aria-hidden>
        {last && <span className="absolute inline-flex size-full animate-ping rounded-full bg-honey/50" />}
        <span className={`relative size-4 rounded-full ring-4 ring-card ${last ? "bg-honey" : "bg-ink"}`} />
      </span>
      <p className="text-[clamp(2.4rem,4vw,3.4rem)] font-semibold leading-none tracking-[-0.045em] text-ink/90">
        {s.when}
      </p>
      <p className="mt-4 text-lg font-semibold tracking-[-0.01em]">{s.title}</p>
      <p className="mt-1.5 max-w-[17rem] leading-relaxed text-muted">{s.line}</p>
      <span className="sr-only">Step {i + 1} of {steps.length}</span>
    </li>
  );
}

export function Journey() {
  const reduce = useReducedMotion();
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [wide, setWide] = useState(false);
  const [dist, setDist] = useState(0);

  // pin and slide only on wide screens with motion allowed; everywhere else it is a plain list
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const pinned = wide && !reduce;

  useEffect(() => {
    const el = track.current;
    if (!pinned || !el) return;
    const measure = () => setDist(Math.max(0, el.scrollWidth - el.parentElement!.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: sec, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });
  const x = useTransform(p, [0, 1], [0, -dist]);

  return (
    <section
      id="journey"
      ref={sec}
      className="relative bg-card"
      style={pinned ? { height: `calc(100vh + ${dist}px)` } : undefined}
      aria-labelledby="journey-title"
    >
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-start overflow-hidden pt-32" : "py-24 md:py-32"}>
        <div className="wrap">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 id="journey-title" className="h-sec">
              From first line to production
            </h2>
            <p className="text-muted">2022 to now, in eight steps</p>
          </div>

          <div className="relative mt-14 lg:mt-20">
            {/* the rail, and the part already travelled */}
            <span className={`absolute rounded-full bg-line ${pinned ? "inset-x-0 top-[7px] h-[2px]" : "bottom-0 left-[7px] top-2 w-[2px]"}`} aria-hidden />
            {pinned && (
              <motion.span
                className="absolute inset-x-0 top-[7px] h-[2px] origin-left rounded-full bg-gradient-to-r from-honey to-[#d9773a]"
                style={{ scaleX: p }}
                aria-hidden
              />
            )}
            <motion.ol
              ref={track}
              style={pinned ? { x } : undefined}
              className={`relative flex ${pinned ? "w-max flex-row gap-14" : "flex-col gap-10"}`}
            >
              {steps.map((s, i) => (
                <Step key={s.title} s={s} i={i} last={i === steps.length - 1} row={pinned} />
              ))}
            </motion.ol>
          </div>
        </div>
      </div>
    </section>
  );
}
