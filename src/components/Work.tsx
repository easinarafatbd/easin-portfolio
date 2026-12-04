"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, Check, MousePointer2 } from "lucide-react";
import { featured, more, products, type Project } from "@/content";

const host = (p: Project) => (p.url ? new URL(p.url).host.replace(/^www\./, "") : null);

// each product's own colour, used for its panel and its ticks
const brand: Record<string, { panel: string; ink: string }> = {
  "Amar Organic Shop": { panel: "linear-gradient(150deg,#f1f5e6 0%,#d5e4b9 100%)", ink: "#4f6b2c" },
  "FB Lead Finder": { panel: "linear-gradient(150deg,#f1eeff 0%,#d8cfff 100%)", ink: "#5b3df0" },
  "BD Live Ad Map": { panel: "linear-gradient(150deg,#e9efff 0%,#c2d3ff 100%)", ink: "#2452e0" },
};

const tints: Record<string, string> = {
  NECOB: "linear-gradient(150deg,#fbe9e4 0%,#f1c7bb 100%)",
  Postman: "linear-gradient(150deg,#eef2ff 0%,#cfdafe 100%)",
  HavItAll: "linear-gradient(150deg,#f4efe9 0%,#ddd1c3 100%)",
  "The Reform Times": "linear-gradient(150deg,#f7efe2 0%,#e8d3b3 100%)",
};

// The site itself, clean, on a soft shadow. With a full-page shot, hovering scrolls through the page.
function Preview({ p, sizes }: { p: Project; sizes: string }) {
  return (
    <div className="group/preview overflow-hidden rounded-[18px] bg-white shadow-[0_0_0_1px_rgb(43_29_22/0.06),0_2px_4px_rgb(43_29_22/0.04),0_40px_80px_-40px_rgb(43_29_22/0.6)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface [container-type:size]">
        {p.full ? (
          <>
            <Image
              src={p.full.src}
              alt={`${p.name} home page`}
              width={1440}
              height={p.full.h}
              sizes={sizes}
              className="absolute inset-x-0 top-0 h-auto w-full ease-[cubic-bezier(0.45,0,0.2,1)] [transition-duration:700ms] [transition-property:transform] group-hover/preview:[transform:translateY(calc(-100%+100cqh))] group-hover/preview:[transition-duration:var(--d)] motion-reduce:!transform-none"
              style={{ ["--d" as string]: `${Math.round((p.full.h / 900) * 1.5 * 10) / 10}s` }}
            />
            <span className="pointer-events-none absolute bottom-3 right-3 hidden items-center gap-1.5 rounded-full bg-cocoa/85 px-3 py-1.5 text-[0.72rem] text-[#f3e6da] backdrop-blur transition-opacity duration-300 group-hover/preview:opacity-0 [@media(hover:hover)]:flex">
              <MousePointer2 size={12} aria-hidden /> Hover to scroll the site
            </span>
          </>
        ) : (
          <Image src={p.image} alt={`${p.name} home page`} fill sizes={sizes} className="zoom object-cover object-top" />
        )}
      </div>
    </div>
  );
}

function Card({ p, i, n, progress, still }: { p: Project; i: number; n: number; progress: MotionValue<number>; still: boolean }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.04]);
  const b = brand[p.name];
  return (
    <div className="lg:sticky" style={{ top: `calc(104px + ${i * 22}px)` }}>
      <motion.article
        style={still ? undefined : { scale, transformOrigin: "50% 0%" }}
        className="grid gap-2 rounded-[32px] bg-card p-2 shadow-[0_0_0_1px_rgb(43_29_22/0.06),0_30px_70px_-40px_rgb(43_29_22/0.45)] lg:grid-cols-[0.82fr_1.18fr] lg:p-2.5"
      >
        <div className="flex flex-col px-5 py-7 sm:px-8 lg:px-10 lg:py-11">
          <p className="flex items-center gap-2 text-[0.92rem] text-muted">
            <span className="size-2 rounded-full" style={{ background: b.ink }} aria-hidden />
            {p.kind}
          </p>
          <h3 className="mt-3 text-[clamp(1.9rem,3.2vw,2.9rem)] font-semibold leading-[1.02] tracking-[-0.035em]">{p.name}</h3>
          <p className="mt-4 max-w-[30rem] text-[1.05rem] leading-relaxed text-muted">{p.line}</p>
          {p.points && (
            <ul className="mt-6 flex flex-col gap-3">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-3 leading-snug">
                  <span className="mt-[1px] grid size-5 shrink-0 place-items-center rounded-full text-white" style={{ background: b.ink }} aria-hidden>
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {pt}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-auto lg:pt-8">
            {p.url && (
              <a href={p.url} target="_blank" rel="noreferrer" className="btn btn-primary !min-h-[44px]">
                Visit {host(p)} <ArrowUpRight size={15} aria-hidden />
              </a>
            )}
            {p.note && <span className="text-sm text-muted">{p.note}</span>}
          </div>
          {p.stack.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full bg-surface px-2.5 py-1 text-[0.8rem] text-ink/75">
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="order-first flex items-center rounded-[26px] px-4 py-6 sm:px-8 sm:py-10 lg:order-none lg:px-10" style={{ background: b.panel }}>
          <div className="w-full">
            <Preview p={p} sizes="(min-width: 1024px) 680px, 100vw" />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function Work() {
  const still = useReducedMotion() ?? false;
  const stack = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ["start start", "end end"] });
  const list = [featured, ...products];
  const live = [...list, ...more].filter((p) => p.url).length;

  return (
    <section id="work" className="py-24 md:py-32" aria-labelledby="work-title">
      <div className="wrap">
        <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[40rem]">
            <h2 id="work-title" className="h-sec">Things I have built</h2>
            <p className="mt-4 text-lg text-muted">Client stores, our own products and the server they run on.</p>
          </div>
          <p className="flex items-center gap-2 text-[0.95rem] text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#28c840]/60" />
              <span className="relative inline-flex size-2 rounded-full bg-[#28c840]" />
            </span>
            {live} sites live right now
          </p>
        </div>

        <div ref={stack} className="flex flex-col gap-6 lg:gap-10 lg:pb-10">
          {list.map((p, i) => (
            <Card key={p.name} p={p} i={i} n={list.length} progress={scrollYProgress} still={still} />
          ))}
        </div>

        <div className="mt-24 mb-8 flex items-end justify-between gap-4 md:mt-32">
          <h3 className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold tracking-[-0.03em]">More I have shipped</h3>
          <p className="hidden text-[0.95rem] text-muted sm:block">Platforms, stores and a news site</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {more.map((p) => {
            const tint = tints[p.name] ?? "linear-gradient(150deg,#f6ede4,#e9dccd)";
            const inner = (
              <>
                {/* the screenshot runs off the bottom-right edge of a soft panel */}
                <div className="relative aspect-[16/10.5] overflow-hidden rounded-[22px]" style={{ background: tint }}>
                  <div className="absolute left-[9%] top-[11%] w-[108%] overflow-hidden rounded-[12px] shadow-[0_0_0_1px_rgb(43_29_22/0.06),0_30px_60px_-24px_rgb(43_29_22/0.5)] transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-x-[3%] group-hover:-translate-y-[4%] motion-reduce:transition-none">
                    <Image
                      src={p.image}
                      alt={`${p.name} home page`}
                      width={1440}
                      height={900}
                      sizes="(min-width: 768px) 640px, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
                <div className="flex flex-1 items-start justify-between gap-6 px-3 pb-3 pt-5 sm:px-4">
                  <div>
                    <p className="text-[1.25rem] font-semibold tracking-[-0.02em]">{p.name}</p>
                    <p className="mt-1.5 max-w-[30rem] leading-snug text-muted">{p.line}</p>
                  </div>
                  <span className="mt-1 shrink-0 rounded-full bg-surface px-3 py-1 text-[0.8rem] text-ink/75">{p.kind}</span>
                </div>
                {p.url && (
                  <span className="pointer-events-none absolute right-5 top-5 grid size-10 place-items-center rounded-full bg-white/90 text-ink shadow-[0_8px_20px_-8px_rgb(43_29_22/0.45)] backdrop-blur transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110" aria-hidden>
                    <ArrowUpRight size={18} className="-rotate-45" />
                  </span>
                )}
              </>
            );
            return p.url ? (
              <a key={p.name} href={p.url} target="_blank" rel="noreferrer" className="card lift group relative flex flex-col p-2" aria-label={`${p.name}, visit ${host(p)}`}>
                {inner}
              </a>
            ) : (
              <article key={p.name} className="card group relative flex flex-col p-2">
                {inner}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
