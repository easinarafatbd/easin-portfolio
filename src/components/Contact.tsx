import { siGithub } from "simple-icons";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { me } from "@/content";
import { Logo } from "./Logo";
import { Footer } from "./Footer";

export function Contact() {
  return (
    <>
      <section id="contact" className="grain relative isolate overflow-hidden py-28 md:py-40" aria-labelledby="contact-title">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_100%,var(--apricot)_0%,rgb(248_242_236/0)_70%)] opacity-70" />
          <div className="cloud left-[10%] top-[20%] h-[280px] w-[440px] bg-honey-soft/70" />
          <div className="cloud right-[8%] bottom-[10%] h-[260px] w-[420px] bg-peach [animation-delay:-10s]" />
        </div>
        <div className="wrap text-center">
          <h2 id="contact-title" className="h-hero mx-auto max-w-[14ch]">
            Have a project, a role or advice? Let&apos;s talk.
          </h2>
          <p className="mx-auto mt-6 max-w-[32rem] text-lg text-muted">
            Email is the best way to reach me. I am always happy to show my work on a short call.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            <a href={`mailto:${me.email}`} className="btn btn-primary">
              <Mail size={17} aria-hidden /> Email me
            </a>
            <a href={me.cv} download className="btn btn-soft">
              <Download size={16} aria-hidden /> Download CV
            </a>
          </div>
          <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-muted">
            <li>
              <a href={`mailto:${me.email}`} className="draw break-all hover:text-ink">{me.email}</a>
            </li>
            <li>
              <a href={me.linkedin} target="_blank" rel="me noreferrer" className="draw inline-flex items-center gap-2 hover:text-ink">
                LinkedIn <ArrowUpRight size={16} aria-hidden />
              </a>
            </li>
            <li>
              <a href={me.github} target="_blank" rel="me noreferrer" className="draw inline-flex items-center gap-2 hover:text-ink">
                <Logo icon={siGithub} size={17} /> GitHub
              </a>
            </li>
          </ul>
        </div>
      </section>
      <Footer />
    </>
  );
}
