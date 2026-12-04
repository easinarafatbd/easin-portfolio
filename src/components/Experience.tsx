"use client";

import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import {
  siCloudflare, siDocker, siExpress, siGit, siGithub, siJavascript, siMongodb, siMysql, siNextdotjs,
  siNodedotjs, siPostgresql, siPuppeteer, siPython, siReact, siRedis, siTailwindcss, siTypescript, siUbuntu,
  type SimpleIcon,
} from "simple-icons";
import { jobs } from "@/content";
import { Logo } from "./Logo";

// Roles as big rows you open one at a time; the tools I use drift past underneath.

const rowA: SimpleIcon[] = [siNextdotjs, siReact, siTypescript, siJavascript, siTailwindcss, siNodedotjs, siExpress, siPython, siPuppeteer];
const rowB: SimpleIcon[] = [siMongodb, siMysql, siPostgresql, siRedis, siDocker, siUbuntu, siCloudflare, siGit, siGithub];

// where to see the work from each role, on this page
const proof: Record<string, { href: string; label: string }> = {
  "Next Leaders": { href: "#server", label: "See the server I run" },
  "ScaleUp Web": { href: "#work", label: "See the work" },
  "e-Learning & Earning Ltd.": { href: "#teaching", label: "See the class" },
};

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const parse = (s: string, today: number) => {
  if (s.trim() === "now") return today;
  const m = s.trim().toLowerCase().match(/^([a-z]{3}) (\d{4})$/);
  return m ? Number(m[2]) * 12 + MONTHS.indexOf(m[1]) : null;
};
// "Sep 2026 – now" becomes "4 mos"; year-only ranges show nothing
function length(when: string, today: number) {
  const [a, b] = when.split("–");
  const from = parse(a, today);
  const to = b ? parse(b, today) : null;
  if (from === null || to === null) return null;
  const n = to - from + 1;
  const y = Math.floor(n / 12);
  const m = n % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" ");
}
const noop = () => () => {};
const thisMonth = () => new Date().getFullYear() * 12 + new Date().getMonth();

const ease = [0.2, 0.8, 0.2, 1] as const;

function Marquee({ items, reverse, still }: { items: SimpleIcon[]; reverse?: boolean; still: boolean }) {
  const list = still ? items : [...items, ...items];
  return (
    <div className="group/m overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <ul
        className={`flex w-max gap-3 py-1.5 ${still ? "flex-wrap" : "animate-[marquee_38s_linear_infinite] group-hover/m:[animation-play-state:paused]"} ${reverse ? "[animation-direction:reverse]" : ""}`}
      >
        {list.map((t, i) => (
          <li
            key={`${t.slug}-${i}`}
            aria-hidden={i >= items.length || undefined}
            className="flex shrink-0 items-center gap-2.5 rounded-full bg-card py-2.5 pl-2.5 pr-5 text-[0.98rem] shadow-[0_0_0_1px_var(--line)]"
          >
            <span className="grid size-8 place-items-center rounded-full bg-surface">
              <Logo icon={t} size={17} />
            </span>
            {t.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Experience() {
  const reduce = useReducedMotion() ?? false;
  const [open, setOpen] = useState<string | null>(jobs[0]?.org ?? null);
  const today = useSyncExternalStore(noop, thisMonth, () => null);

  return (
    <section id="experience" className="bg-surface py-24 md:py-32" aria-labelledby="exp-title">
      <div className="wrap">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 id="exp-title" className="h-sec">
            Where I have worked
          </h2>
          <p className="text-muted">Open a role to read more.</p>
        </div>

        <ul className="mt-12 border-b border-ink/10">
          {jobs.map((j) => {
            const isOpen = open === j.org;
            const now = j.when.includes("now");
            const link = proof[j.org];
            const len = today !== null ? length(j.when, today) : null;
            const id = `job-${j.org.replace(/\W+/g, "-").toLowerCase()}`;
            return (
              <li key={j.org} className="border-t border-ink/10">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : j.org)}
                  aria-expanded={isOpen}
                  aria-controls={id}
                  className="group grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 text-left md:grid-cols-[13rem_1fr_auto_auto] md:py-8"
                >
                  <span className="flex items-center gap-2 text-sm tabular-nums text-muted max-md:col-span-2 md:text-[0.95rem]">
                    {now && (
                      <span className="relative flex size-2">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#28c840]/60" />
                        <span className="relative inline-flex size-2 rounded-full bg-[#28c840]" />
                      </span>
                    )}
                    {j.when}
                  </span>
                  <span className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.035em] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:translate-x-2">
                    {j.org}
                  </span>
                  <span className="hidden text-right text-muted md:block">{j.role}</span>
                  <span
                    className={`grid size-11 place-items-center rounded-full transition-colors duration-300 ${isOpen ? "bg-ink text-ground" : "bg-card text-ink shadow-[0_0_0_1px_var(--line)] group-hover:bg-honey"}`}
                    aria-hidden
                  >
                    <Plus size={18} className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={id}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-4 pb-8 md:grid-cols-[13rem_1fr] md:gap-x-6">
                        <p className="text-sm text-muted md:pt-1">
                          <span className="md:hidden">{j.role}</span>
                          {len && <span className="tabular-nums max-md:before:content-['_·_']">{len}</span>}
                        </p>
                        <div>
                          <p className="max-w-[40rem] text-[1.1rem] leading-relaxed text-ink/85">{j.note}</p>
                          {link && (
                            <a href={link.href} className="btn btn-soft mt-5 !min-h-[44px]">
                              {link.label} <ArrowRight size={15} aria-hidden />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>

      {/* tools, drifting past */}
      <div className="mt-20 md:mt-24">
        <h3 className="wrap text-xl font-semibold tracking-[-0.02em]">Tools I use every week</h3>
        <div className="mt-6 flex flex-col gap-2">
          <Marquee items={rowA} still={reduce} />
          <Marquee items={rowB} reverse still={reduce} />
        </div>
      </div>

      <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(calc(-50% - 0.375rem)); } }`}</style>
    </section>
  );
}
