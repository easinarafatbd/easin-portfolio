"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Briefcase, GraduationCap, MapPin, RefreshCw, Rocket, X, ArrowUpRight } from "lucide-react";
import QRCode from "qrcode";
import { education, jobs, me } from "@/content";

// The avatar in the nav, ringed like a story. Tap it for a short profile card; tap the card to flip it to a QR code.

const ring = "conic-gradient(from 210deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5, #feda75)";

function Avatar({ size, spin }: { size: number; spin: boolean }) {
  const pad = Math.max(2, Math.round(size / 16));
  return (
    <span className="relative grid shrink-0 place-items-center rounded-full" style={{ width: size, height: size }}>
      <span
        className={`absolute inset-0 rounded-full ${spin ? "animate-[spin_6s_linear_infinite] motion-reduce:animate-none" : ""}`}
        style={{ background: ring }}
        aria-hidden
      />
      <span className="relative rounded-full bg-card" style={{ padding: pad }}>
        <Image
          src="/images/team/easin-avatar.webp"
          alt=""
          width={size * 2}
          height={size * 2}
          className="rounded-full object-cover"
          style={{ width: size - pad * 4, height: size - pad * 4 }}
          priority={size < 60}
        />
      </span>
    </span>
  );
}

const current = jobs.filter((j) => j.when.includes("now"));
const studying = education.find((e) => e.when.includes("now"));
const target = me.facebook
  ? { url: me.facebook, title: "Follow me on Facebook", button: "Open Facebook" }
  : { url: me.linkedin, title: "Connect with me on LinkedIn", button: "Open LinkedIn" };

function Card({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const [qr, setQr] = useState("");
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    close.current?.focus();
    QRCode.toString(target.url, {
      type: "svg",
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#2b1d16", light: "#fffbf7" },
    }).then(setQr);
  }, []);

  const face = "absolute inset-0 flex flex-col rounded-[28px] p-7 [backface-visibility:hidden]";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${me.name}, profile`}
      className="relative h-[520px] w-[min(360px,calc(100vw-2rem))] [perspective:1400px]"
      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: -24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: -16 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        ref={close}
        type="button"
        onClick={onClose}
        className="absolute -right-2 -top-2 z-10 grid size-10 place-items-center rounded-full bg-ink text-ground shadow-lg"
        aria-label="Close"
      >
        <X size={18} />
      </button>

      <motion.div
        className="relative size-full cursor-pointer [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 18 }}
        onClick={() => setFlipped((f) => !f)}
      >
        {/* front: the short bio */}
        <div className={`${face} bg-card shadow-[0_0_0_1px_var(--line),0_40px_80px_-30px_rgb(43_29_22/0.55)]`} aria-hidden={flipped}>
          <div className="flex flex-col items-center text-center">
            <Avatar size={104} spin />
            <p className="mt-4 text-2xl font-semibold tracking-[-0.03em]">{me.name}</p>
            <p className="mt-1 text-[0.95rem] text-muted">{me.headline}</p>
          </div>
          <ul className="mt-6 flex flex-col gap-3 text-[0.95rem]">
            {current.map((j) => (
              <li key={j.org} className="flex items-start gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-ink/80">
                  {/founder/i.test(j.role) ? <Rocket size={15} /> : <Briefcase size={15} />}
                </span>
                <span className="pt-1 leading-snug">
                  {j.role.split(",")[0]} <span className="text-muted">at</span> {j.org}
                </span>
              </li>
            ))}
            {studying && (
              <li className="flex items-start gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-ink/80">
                  <GraduationCap size={15} />
                </span>
                <span className="pt-1 leading-snug">
                  Studying {studying.what.replace("Computer Science & Engineering", "CSE")}{" "}
                  <span className="text-muted">at</span> {studying.where.split(",")[0]}
                </span>
              </li>
            )}
            <li className="flex items-start gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-ink/80">
                <MapPin size={15} />
              </span>
              <span className="pt-1 leading-snug">{me.city}</span>
            </li>
          </ul>
          <p className="mt-auto flex items-center justify-center gap-2 text-sm text-muted">
            <RefreshCw size={14} aria-hidden /> Tap the card to scan my QR
          </p>
        </div>

        {/* back: the QR */}
        <div
          className={`${face} items-center justify-center bg-cocoa text-center text-ground [transform:rotateY(180deg)]`}
          aria-hidden={!flipped}
        >
          <p className="text-xl font-semibold tracking-[-0.02em]">{target.title}</p>
          <p className="mt-1 text-sm text-[#c9b3a1]">Scan with your phone camera</p>
          <div className="mt-6 rounded-[22px] p-[3px]" style={{ background: ring }}>
            <div
              className="size-[208px] overflow-hidden rounded-[19px] bg-card p-3 [&_svg]:size-full"
              dangerouslySetInnerHTML={{ __html: qr }}
              role="img"
              aria-label={`QR code for ${target.url}`}
            />
          </div>
          <a
            href={target.url}
            target="_blank"
            rel="me noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="btn mt-6 !min-h-[44px] bg-honey text-ink hover:brightness-105"
            tabIndex={flipped ? 0 : -1}
          >
            {target.button} <ArrowUpRight size={15} aria-hidden />
          </a>
          <p className="mt-auto flex items-center gap-2 text-sm text-[#a8927f]">
            <RefreshCw size={14} aria-hidden /> Tap to flip back
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProfileStory() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const trigger = btn.current;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <button
        ref={btn}
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full transition-transform duration-300 hover:scale-105 active:scale-95"
        aria-label={`Open ${me.name}'s profile card`}
        aria-haspopup="dialog"
      >
        <Avatar size={40} spin={false} />
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                className="fixed inset-0 z-[90] flex items-start justify-center bg-cocoa/45 px-4 pt-24 backdrop-blur-md md:pt-28"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
              >
                <Card onClose={() => setOpen(false)} />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
