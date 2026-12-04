"use client";

import { motion, useReducedMotion } from "motion/react";
import { DatabaseBackup, RotateCcw, Sparkles } from "lucide-react";

// Under the diagram: the three habits that keep the server running without me.
const habits = [
  { icon: RotateCcw, title: "Restarts itself", line: "If something stops, it comes back on its own within minutes." },
  { icon: DatabaseBackup, title: "Backs itself up", line: "Every database, every night, with a tested restore." },
  { icon: Sparkles, title: "Cleans itself", line: "Old builds are cleared after every deploy." },
];

export function ServerStatus() {
  const reduce = useReducedMotion();

  return (
    <ul className="mt-6 grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-3 lg:mt-8">
      {habits.map((h, i) => (
        <motion.li
          key={h.title}
          className="flex gap-4 bg-[#24170f] p-6"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1], delay: i * 0.08 }}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-honey/15 text-honey">
            <h.icon size={18} aria-hidden />
          </span>
          <div>
            <p className="font-semibold text-ground">{h.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-[#c9b3a1]">{h.line}</p>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
