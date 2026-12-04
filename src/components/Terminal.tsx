"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useReducedMotion } from "motion/react";
import { featured, jobs, me, more, products, teaching } from "@/content";

// The screen in the hero is a terminal. It plays a short intro, then anyone can type in it.

const projects = [featured, ...products, ...more];
const slug = (s: string) => s.toLowerCase().replace(/^the /, "").replace(/[^a-z0-9]+/g, "-");

const C = {
  user: "text-[#9fd37c]",
  path: "text-[#f7cf7d]",
  key: "text-honey",
  dim: "text-[#8f7a68]",
  link: "text-[#f7cf7d] underline decoration-[#f7cf7d]/40 underline-offset-2 hover:decoration-[#f7cf7d]",
};

// "EA" in block letters; # becomes a full block
const logo = [
  "#######   #####  ",
  "##       ##   ## ",
  "#####    ####### ",
  "##       ##   ## ",
  "#######  ##   ## ",
].map((l) => l.replaceAll("#", "█"));

function Rows({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <div className="grid grid-cols-[auto_1fr] gap-x-5">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <span className={C.key}>{k}</span>
          <span>{v}</span>
        </div>
      ))}
    </div>
  );
}

const out: Record<string, () => ReactNode> = {
  neofetch: () => (
    <div className="flex gap-8 py-1">
      <pre className="hidden bg-gradient-to-b from-[#f7cf7d] to-[#d9773a] bg-clip-text font-mono leading-[1.15] text-transparent sm:block" aria-hidden>
        {logo.join("\n")}
      </pre>
      <div className="min-w-0">
        <p>
          <span className={C.user}>easin</span>@<span className={C.user}>dhaka</span>
        </p>
        <p className={C.dim}>-----------</p>
        <Rows
          rows={[
            ["Name", me.name],
            ["Role", "Full-stack software engineer"],
            ["Location", me.city],
            ["Work", "Sole developer at Next Leaders, founder of ScaleUp Web"],
            ["Stack", "TypeScript, React, Next.js, Node.js, MongoDB, Docker"],
            ["Workflow", "Plans with AI agents, reviews every line"],
            ["Shipping", "since 2023"],
          ]}
        />
        <p className="mt-2 flex gap-0" aria-hidden>
          {["#2b1d16", "#d9773a", "#9fd37c", "#e9a23b", "#8fb8ff", "#f4b98a", "#f3e6da"].map((c) => (
            <span key={c} className="h-3 w-6" style={{ background: c }} />
          ))}
        </p>
      </div>
    </div>
  ),
  projects: () => (
    <div className="flex flex-wrap gap-x-6">
      {projects.map((p) => (
        <span key={p.name} className="font-semibold text-[#8fb8ff]">
          {slug(p.name)}/
        </span>
      ))}
    </div>
  ),
  stats: () => (
    <Rows
      rows={[
        ["pages", "about 200,000 processed"],
        ["ads", "about 1,000,000 processed"],
        ["users", "paying customers"],
        ["runs on", "web, Chrome extension, Android app, MCP server"],
      ]}
    />
  ),
  contact: () => (
    <Rows
      rows={[
        ["email", <a key="e" className={C.link} href={`mailto:${me.email}`}>{me.email}</a>],
        ["github", <a key="g" className={C.link} href={me.github} target="_blank" rel="noreferrer">{me.github.replace("https://", "")}</a>],
        ["linkedin", <a key="l" className={C.link} href={me.linkedin} target="_blank" rel="noreferrer">{me.linkedin.replace("https://", "")}</a>],
      ]}
    />
  ),
  help: () => (
    <Rows
      rows={[
        ["whoami", "who I am"],
        ["neofetch", "the short version"],
        ["projects", "things I have built"],
        ["stack", "tools I use"],
        ["experience", "where I work"],
        ["teaching", "the class I taught"],
        ["contact", "how to reach me"],
        ["cv", "download my CV"],
        ["clear", "clear the screen"],
      ]}
    />
  ),
  whoami: () => <p>{me.name}, a full-stack software engineer in Dhaka. I build web apps, Chrome extensions, Android apps and the servers they run on.</p>,
  stack: () => (
    <Rows
      rows={[
        ["frontend", "TypeScript, React, Next.js, Tailwind CSS"],
        ["backend", "Node.js, Express, Python"],
        ["data", "MongoDB, MySQL"],
        ["infra", "Docker, Ubuntu, Cloudflare Tunnel"],
        ["mobile", "React Native, Chrome extensions"],
        ["ai", "AI agents, MCP servers"],
      ]}
    />
  ),
  experience: () => (
    <div className="space-y-1">
      {jobs.map((j) => (
        <p key={j.org}>
          <span className={C.key}>{j.org}</span> <span className={C.dim}>{j.when}</span>
          <br />
          {j.role}
        </p>
      ))}
    </div>
  ),
  teaching: () => (
    <p>
      Taught {teaching.students} learners in {teaching.labs} computer labs: {teaching.topics.join(", ")}.
    </p>
  ),
  cv: () => (
    <p>
      <a className={C.link} href={me.cv} download>
        Easin-Arafat-CV.pdf
      </a>{" "}
      <span className={C.dim}>ready to download</span>
    </p>
  ),
  hire: () => (
    <p>
      <span className={C.user}>Access granted.</span> Write to{" "}
      <a className={C.link} href={`mailto:${me.email}`}>
        {me.email}
      </a>
      , I reply fast.
    </p>
  ),
};

const alias: Record<string, string> = {
  ls: "projects",
  "ls ~/projects": "projects",
  "ls projects": "projects",
  "cat ~/projects/fb-lead-finder/stats.txt": "stats",
  "sudo hire easin": "hire",
  "hire easin": "hire",
  skills: "stack",
  "cat skills.txt": "stack",
  about: "whoami",
  work: "experience",
};

function run(cmd: string): ReactNode {
  const c = cmd.trim().toLowerCase();
  const key = alias[c] ?? c;
  if (out[key]) return out[key]();
  return (
    <p>
      command not found: {cmd.trim()}. Type <span className={C.key}>help</span> to see what works.
    </p>
  );
}

// command output rises in softly, like it was printed a moment ago
function Reveal({ children, off }: { children: ReactNode; off: boolean | null }) {
  return (
    <motion.div
      className="mt-1"
      initial={off ? false : { opacity: 0, y: 10, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

const intro = ["neofetch", "ls ~/projects", "cat ~/projects/fb-lead-finder/stats.txt", "contact"];

function Prompt() {
  return (
    <span className="mr-[0.6em] shrink-0">
      <span className={C.user}>easin@dhaka</span>
      <span className="text-white/40">:</span>
      <span className={C.path}>~</span>
      <span className="text-white/60">$</span>
    </span>
  );
}

export function Terminal() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState("");
  const [visible, setVisible] = useState(true);
  const [mine, setMine] = useState<{ cmd: string; out: ReactNode }[]>([]);
  const [cleared, setCleared] = useState(false);
  const [input, setInput] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const wantFocus = useRef(false);

  const shown = reduce ? intro.length : step;
  const done = shown >= intro.length;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the intro types itself, one command at a time
  useEffect(() => {
    if (done || !visible) return;
    const cmd = intro[step];
    const t =
      typing.length < cmd.length
        ? setTimeout(() => setTyping(cmd.slice(0, typing.length + 1)), typing.length === 0 ? (step === 0 ? 700 : 1300) : 55)
        : setTimeout(() => {
            setTyping("");
            setStep((s) => s + 1);
          }, 380);
    return () => clearTimeout(t);
  }, [step, typing, done, visible]);

  // new lines glide into view on a spring, never a jump
  useEffect(() => {
    const el = body.current;
    if (!el) return;
    const to = el.scrollHeight - el.clientHeight;
    if (to <= el.scrollTop + 1) return;
    if (reduce) {
      el.scrollTop = to;
      return;
    }
    const a = animate(el.scrollTop, to, { type: "spring", stiffness: 70, damping: 18, onUpdate: (v) => (el.scrollTop = v) });
    return () => a.stop();
  }, [step, typing, mine, reduce]);

  // after a skip, put the caret in the real prompt
  useEffect(() => {
    if (done && wantFocus.current) {
      wantFocus.current = false;
      field.current?.focus({ preventScroll: true });
    }
  }, [done]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim();
    setInput("");
    if (!cmd) return;
    if (cmd.toLowerCase() === "clear") {
      setCleared(true);
      setMine([]);
      return;
    }
    setMine((m) => [...m, { cmd, out: run(cmd) }]);
  };

  const skipIntro = () => {
    if (!done) {
      wantFocus.current = true;
      setTyping("");
      setStep(intro.length);
    }
  };

  return (
    <div ref={box} className="flex h-full flex-col bg-[#1c120c] text-[#f3e6da]">
      <div className="relative min-h-0 flex-1">
      <div
        ref={body}
        onClick={() => field.current?.focus({ preventScroll: true })}
        className="relative h-full cursor-text overflow-y-auto overscroll-contain px-5 pb-8 pt-6 font-mono text-[0.78rem] leading-[1.7] [mask-image:linear-gradient(to_bottom,transparent_0,black_40px,black_calc(100%-28px),transparent)] [scrollbar-width:none] sm:px-7 sm:text-[0.88rem] lg:text-[0.95rem] [&::-webkit-scrollbar]:hidden"
      >
        <p className={C.dim}>Last login from Dhaka. Type help after the intro, or click here to skip it.</p>

        <div className="mt-3 space-y-3">
          {!cleared &&
            intro.slice(0, shown).map((cmd) => (
              <div key={cmd}>
                <p className="flex flex-wrap">
                  <Prompt />
                  {cmd}
                </p>
                <Reveal off={reduce}>{run(cmd)}</Reveal>
              </div>
            ))}
          {mine.map((m, k) => (
            <div key={k}>
              <p className="flex flex-wrap break-all">
                <Prompt />
                {m.cmd}
              </p>
              <Reveal off={reduce}>{m.out}</Reveal>
            </div>
          ))}

          {done ? (
            <form onSubmit={submit} className="flex items-center">
              <label htmlFor="term-input" className="flex shrink-0">
                <Prompt />
                <span className="sr-only">Type a command, for example help</span>
              </label>
              <input
                id="term-input"
                ref={field}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder="help"
                className="min-w-0 flex-1 bg-transparent caret-honey !shadow-none !outline-none placeholder:text-white/25"
              />
            </form>
          ) : (
            <p className="flex flex-wrap">
              <Prompt />
              {typing}
              <span className="ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[3px] animate-pulse bg-honey" aria-hidden />
              <input ref={field} onFocus={skipIntro} className="sr-only" aria-label="Skip the intro and type a command" readOnly />
            </p>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
