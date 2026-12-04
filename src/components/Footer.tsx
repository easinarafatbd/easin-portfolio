"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { me } from "@/content";

const pages = [
  { href: "#work", label: "Work" },
  { href: "#server", label: "Server" },
  { href: "#experience", label: "Experience" },
  { href: "#teaching", label: "Teaching" },
  { href: "#gallery", label: "Gallery" },
];

const elsewhere = [
  { href: me.linkedin, label: "LinkedIn", out: true },
  { href: me.github, label: "GitHub", out: true },
  { href: me.cv, label: "Download CV", out: false },
];

// the time in Dhaka, read only in the browser and refreshed every 30 seconds
const tick = (cb: () => void) => {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
};
const dhakaTime = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dhaka" }).format(new Date());

export function Footer() {
  const time = useSyncExternalStore(tick, dhakaTime, () => null);

  return (
    <footer className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="grain relative isolate overflow-hidden rounded-[32px] bg-cocoa text-ground">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
          <div className="absolute inset-x-0 bottom-[-30%] h-[80%] bg-[radial-gradient(55%_60%_at_50%_100%,var(--ember)_0%,rgb(36_23_15/0)_70%)] opacity-80" />
        </div>

        <div className="wrap pt-16 md:pt-20">
          <div className="relative grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr_auto] md:gap-12">
            <div className="col-span-2 md:col-span-1">
              <p className="text-xl font-semibold tracking-[-0.02em]">{me.name}</p>
              <p className="mt-1 text-[#c9b3a1]">Full-stack software engineer</p>
              <p className="mt-6 flex items-center gap-2.5 text-[0.95rem] text-[#c9b3a1]">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#9fd37c]/60" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#9fd37c]" />
                </span>
                Dhaka{time && <span className="tabular-nums text-ground">· {time}</span>}
              </p>
            </div>

            <nav aria-label="Footer">
              <p className="text-sm text-[#a8927f]">Pages</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {pages.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className="draw text-[#e6d5c6] hover:text-ground">
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-sm text-[#a8927f]">Elsewhere</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {elsewhere.map((e) => (
                  <li key={e.label}>
                    <a
                      href={e.href}
                      {...(e.out ? { target: "_blank", rel: "me noreferrer" } : { download: true })}
                      className="draw inline-flex items-center gap-1.5 text-[#e6d5c6] hover:text-ground"
                    >
                      {e.label}
                      {e.out && <ArrowUpRight size={14} aria-hidden />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#top"
              className="group grid size-12 place-items-center self-start rounded-full max-md:absolute max-md:right-0 max-md:top-0 md:size-14 bg-white/[0.06] ring-1 ring-white/15 transition-colors duration-300 hover:bg-honey hover:text-ink"
              aria-label="Back to top"
            >
              <ArrowUp size={20} className="transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </div>

          {/* the name, set large as the page's last word */}
          <p
            className="mt-16 select-none whitespace-nowrap bg-gradient-to-b from-[#f7cf7d] via-honey to-[#d9773a]/40 bg-clip-text text-center text-[clamp(3.4rem,14.2vw,13.6rem)] font-semibold leading-[0.82] tracking-[-0.06em] text-transparent md:mt-20"
            aria-hidden
          >
            Easin Arafat
          </p>

          <div className="flex flex-col justify-between gap-2 border-t border-white/10 py-6 text-sm text-[#a8927f] sm:flex-row">
            <p>© 2026 {me.fullName}</p>
            <p>Built with Next.js, Motion and Three.js</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
