import { siCloudflare, siDocker, siDuckdb, siMongodb, siPostgresql, siUbuntu } from "simple-icons";
import { Globe, Cpu } from "lucide-react";
import { Logo } from "./Logo";
import { ServerStatus } from "./ServerStatus";

// One request travels the chain: the light runs each link in turn and every card glows as it arrives.
const STEP = 0.8; // seconds per hop; the loop is 4 hops long

function Link({ k }: { k: number }) {
  // a connector with a light pulse running along it, sideways on desktop, down on mobile
  return (
    <div className="relative flex shrink-0 items-center justify-center max-lg:h-10 lg:w-14" aria-hidden>
      <div className="relative overflow-hidden rounded-full bg-white/10 max-lg:h-full max-lg:w-[2px] lg:h-[2px] lg:w-full">
        <span
          className="pulse absolute rounded-full bg-honey shadow-[0_0_12px_2px_var(--honey)] max-lg:left-0 max-lg:h-4 max-lg:w-full lg:top-0 lg:h-full lg:w-6"
          style={{ animationDelay: `${k * STEP}s` }}
        />
      </div>
    </div>
  );
}

function Node({ title, sub, children, k, wide = false }: { title: string; sub: string; children: React.ReactNode; k: number; wide?: boolean }) {
  return (
    <div
      className={`node rounded-3xl bg-white/[0.04] p-5 ring-1 ring-white/10 backdrop-blur-sm ${wide ? "lg:flex-[1.6]" : "lg:flex-1"}`}
      style={{ animationDelay: `${k * STEP}s` }}
    >
      <div className="flex items-center gap-2">{children}</div>
      <p className="mt-4 font-semibold text-ground">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-[#c9b3a1]">{sub}</p>
    </div>
  );
}

export function Server() {
  return (
    <section id="server" className="grain relative isolate overflow-hidden bg-cocoa py-24 text-ground md:py-32" aria-labelledby="server-title">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-x-0 bottom-[-20%] h-[85%] bg-[radial-gradient(60%_65%_at_50%_100%,var(--ember)_0%,rgb(36_23_15/0)_72%)] opacity-95" />
      </div>
      <div className="wrap">
        <div className="mx-auto max-w-[44rem] text-center">
          <h2 id="server-title" className="h-sec">
            I turned a 2015 mini PC into our production server
          </h2>
          <p className="mx-auto mt-4 max-w-[38rem] text-lg leading-relaxed text-[#d9c6b6]">
            At Next Leaders I set it up and run it myself. Our live products reach the internet through
            a secure tunnel, on their own HTTPS domains.
          </p>
        </div>

        {/* the numbers that matter, on one strip */}
        <dl className="mt-12 grid overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 [gap:1px] sm:grid-cols-3">
          {[
            ["8", "live projects on one box"],
            ["20", "containers running"],
            ["270M", "rows, filtered in under a second"],
          ].map(([n, l]) => (
            <div key={l} className="bg-[#24170f] px-5 py-6 sm:px-7">
              <dt className="sr-only">{l}</dt>
              <dd className="text-[clamp(2rem,3.6vw,2.8rem)] font-semibold leading-none tracking-[-0.04em] text-ground tabular-nums">{n}</dd>
              <dd className="mt-2 text-sm text-[#c9b3a1]">{l}</dd>
            </div>
          ))}
        </dl>

<div className="mt-6 flex flex-col lg:mt-8 lg:flex-row lg:items-stretch">
          <Node k={0} title="Visitors" sub="Customers on web and mobile">
            <Globe size={22} className="text-honey" aria-hidden />
          </Node>
          <Link k={0} />
          <Node k={1} title="Cloudflare Tunnel" sub="HTTPS and protection, through a secure tunnel">
            <Logo icon={siCloudflare} />
          </Node>
          <Link k={1} />
          <Node k={2} title="Mini PC" sub="Ubuntu on WSL2, set up and run by me">
            <Cpu size={22} className="text-honey" aria-hidden />
            <Logo icon={siUbuntu} />
          </Node>
          <Link k={2} />
          <Node k={3} title="Docker" sub="Our apps and their databases, each in its own container" wide>
            <Logo icon={siDocker} />
            <Logo icon={siPostgresql} />
            <Logo icon={siMongodb} />
            <Logo icon={siDuckdb} />
          </Node>
        </div>

        <ServerStatus />
      </div>

      <style>{`
        .pulse { left: -40%; top: -40%; animation: pulse-x 3.2s cubic-bezier(.5,0,.5,1) infinite both; }
        .node { animation: node-glow 3.2s ease-out infinite both; }
        @media (max-width: 1023.98px) { .pulse { left: 0; animation-name: pulse-y; } }
        @media (min-width: 1024px) { .pulse { top: 0; } }
        @keyframes pulse-x { 0% { left: -40%; } 25% { left: 110%; } 100% { left: 110%; } }
        @keyframes pulse-y { 0% { top: -40%; } 25% { top: 110%; } 100% { top: 110%; } }
        @keyframes node-glow {
          0%, 28%, 100% { box-shadow: 0 0 0 0 rgb(233 162 59 / 0); background-color: rgb(255 255 255 / 0.04); }
          6% { box-shadow: 0 0 0 1px rgb(233 162 59 / 0.55), 0 0 40px -6px rgb(233 162 59 / 0.55); background-color: rgb(255 255 255 / 0.07); }
        }
        @media (prefers-reduced-motion: reduce) { .pulse { animation: none; left: 40%; top: 30%; } .node { animation: none; } }
      `}</style>
    </section>
  );
}
