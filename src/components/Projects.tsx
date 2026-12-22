"use client";

import { projects } from "@/lib/data";
import { Reveal, SectionTitle, Tilt } from "./ui";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto w-full max-w-5xl px-6 py-24">
      <SectionTitle eyebrow="Projects" title="Things I've built" />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.12}>
            <Tilt className="h-full">
              <article
                className="glass group relative h-full overflow-hidden rounded-3xl p-6"
                style={{
                  backgroundImage:
                    "radial-gradient(320px circle at var(--mx,50%) var(--my,0%), rgba(139,92,246,0.18), transparent 60%)",
                }}
              >
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent2">{p.tag}</p>
                <h3 className="mt-2 text-2xl font-bold">{p.title}</h3>
                <p className="mt-3 text-sm text-muted">{p.blurb}</p>
                <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-full bg-white/8 px-2.5 py-1 font-mono text-[11px] text-muted">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-4">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-accent2 underline-offset-4 hover:underline"
                    >
                      {l.label} &rarr;
                    </a>
                  ))}
                </div>
              </article>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
