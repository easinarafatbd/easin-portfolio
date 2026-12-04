"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import { me } from "@/content";
import { HoneyBlob } from "./HoneyBlob";
import { ScrollScreen } from "./ScrollScreen";
import { Terminal } from "./Terminal";
import { BrandTile } from "./BrandTile";
import { siAndroid, siClaude, siDocker, siGooglechrome, siNextdotjs } from "simple-icons";

const ease = [0.2, 0.8, 0.2, 1] as const;

const facts = [
  { big: "1M+", small: "ads processed by my SaaS" },
  { big: "75+", small: "students trained" },
  { big: "2023", small: "shipping code since" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const enter = (delay: number, y = 18) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y, filter: "blur(6px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.9, ease, delay },
        };

  return (
    <section id="top" className="grain relative isolate overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(70%_45%_at_50%_62%,var(--apricot)_0%,rgb(248_242_236/0)_70%)] opacity-80" />
        <div className="cloud left-[-8%] top-[6%] h-[340px] w-[520px] bg-honey-soft/80" />
        <div className="cloud right-[-6%] top-[16%] h-[300px] w-[460px] bg-peach [animation-delay:-8s]" />
        <div className="cloud bottom-[20%] left-[30%] h-[260px] w-[600px] bg-apricot/50 [animation-delay:-14s]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-ground" />
      </div>

      <div className="wrap flex flex-col items-center text-center">
        <motion.p {...enter(0)} className="pill !pl-1.5">
          <span className="relative size-6 overflow-hidden rounded-full">
            <Image src={me.photo} alt="" fill sizes="24px" className="object-cover object-[52%_25%]" />
          </span>
          {me.name} · Software engineer in Dhaka
        </motion.p>

        <motion.h1
          {...enter(0.08)}
          className="mt-7 max-w-[25ch] text-[clamp(2.1rem,5vw,4.5rem)] font-semibold leading-[1.12] tracking-[-0.04em] [text-wrap:pretty]"
        >
          I build <span className="whitespace-nowrap"><BrandTile icon={siClaude} bg="#D97757" tilt={-6} delay={0.5} /> AI-driven</span> software:{" "}
          <span className="whitespace-nowrap"><BrandTile icon={siNextdotjs} bg="#111" tilt={4} delay={0.62} /> web apps,</span>{" "}
          <span className="whitespace-nowrap"><BrandTile icon={siGooglechrome} bg="#fff" fg="#4285F4" tilt={-4} delay={0.74} /> Chrome extensions,</span>{" "}
          <span className="whitespace-nowrap"><BrandTile icon={siAndroid} bg="#3DDC84" tilt={5} delay={0.86} /> Android apps</span> and{" "}
          <span className="whitespace-nowrap"><BrandTile icon={siDocker} bg="#2496ED" tilt={-5} delay={0.98} /> servers</span>
        </motion.h1>

        <motion.p {...enter(0.16)} className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted md:text-[1.2rem]">
          Full-stack software engineer in Dhaka. I plan with AI agents, review every line myself and
          ship to servers I run.
        </motion.p>

        <motion.div {...enter(0.24)} className="mt-9 flex flex-wrap justify-center gap-2.5">
          <a href="#work" className="btn btn-primary">
            See my work <ArrowRight size={16} aria-hidden />
          </a>
          <a href={me.cv} download className="btn btn-soft">
            <Download size={16} aria-hidden /> Download CV
          </a>
        </motion.div>

        <motion.dl {...enter(0.32)} className="mt-12 grid w-full max-w-[34rem] grid-cols-3 gap-4">
          {facts.map((f) => (
            <div key={f.small}>
              <dt className="sr-only">{f.small}</dt>
              <dd className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold tabular-nums tracking-tight">{f.big}</dd>
              <dd className="mt-0.5 text-sm leading-snug text-muted">{f.small}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease, delay: 0.35 }}
        className="relative mx-auto mt-16 w-[min(1260px,100%-2rem)] md:mt-20 md:w-[min(1260px,100%-4rem)]"
      >
        <div className="absolute left-1/2 top-[-140px] -z-10 aspect-square w-[min(640px,95vw)] -translate-x-1/2" aria-hidden>
          <HoneyBlob />
        </div>
        <ScrollScreen>
          <Terminal />
        </ScrollScreen>
      </motion.div>
    </section>
  );
}
