"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { me } from "@/content";
import { ProfileStory } from "./ProfileStory";

const links = [
  { href: "#work", label: "Work" },
  { href: "#server", label: "Server" },
  { href: "#experience", label: "Experience" },
  { href: "#teaching", label: "Teaching" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:pt-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-[58px] max-w-[880px] items-center justify-between rounded-2xl pl-2.5 pr-2 transition-[background-color,box-shadow] duration-300 ${
          scrolled || open
            ? "bg-card/80 shadow-[0_0_0_1px_var(--line),0_12px_30px_-18px_rgb(43_29_22/0.35)] backdrop-blur-xl"
            : "bg-card/45 shadow-[0_0_0_1px_rgb(234_219_205/0.6)] backdrop-blur-md"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <ProfileStory />
          <a href="#top" className="hidden rounded-lg py-1 pr-2 text-[0.95rem] font-semibold sm:inline" aria-label="Easin Arafat, back to top">
            {me.name}
          </a>
        </div>

        <ul className="hidden items-center gap-1 text-[0.93rem] md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-2 text-muted transition-colors hover:bg-surface/70 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <a href={me.cv} download className="btn btn-primary hidden !min-h-[42px] !rounded-[11px] !px-4 sm:inline-flex">
            <Download size={15} aria-hidden /> CV
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="mx-auto mt-2 max-w-[880px] rounded-2xl bg-card p-3 shadow-[0_0_0_1px_var(--line),0_20px_40px_-20px_rgb(43_29_22/0.4)] md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3.5 text-xl font-medium hover:bg-surface">
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a href={me.cv} download className="btn btn-primary w-full">
                <Download size={16} aria-hidden /> Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
