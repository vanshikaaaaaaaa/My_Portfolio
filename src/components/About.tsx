"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { achievements, education, stats } from "@/lib/data";
import { Reveal, SectionTitle } from "./ui";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => c.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="mx-auto w-full max-w-5xl px-6 py-24">
      <SectionTitle eyebrow="About" title="Backends that decide in milliseconds" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="glass h-full rounded-2xl p-5">
              <p className="gradient-text text-4xl font-bold">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Reveal>
          <div className="glass h-full rounded-2xl p-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent2">Education</p>
            <p className="mt-3 text-lg font-semibold">{education.degree}</p>
            <p className="text-sm text-muted">{education.school}</p>
            <p className="mt-1 text-sm text-muted">
              {education.period} &middot; {education.score}
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass h-full rounded-2xl p-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent2">Highlights</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {achievements.map((a) => (
                <li key={a} className="flex gap-2">
                  <span className="text-accent">&#9656;</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
