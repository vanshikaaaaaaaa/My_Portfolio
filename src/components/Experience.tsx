"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { experience } from "@/lib/data";
import { Reveal, SectionTitle } from "./ui";

export default function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <section id="experience" className="mx-auto w-full max-w-5xl px-6 py-24">
      <SectionTitle eyebrow="Experience" title="Where I've been building" />
      <div className="relative space-y-5 border-l border-line pl-6 sm:pl-8">
        {experience.map((e, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={e.role} delay={i * 0.1}>
              <span
                className={`absolute -left-[7px] mt-6 h-3.5 w-3.5 rounded-full border-2 border-background transition-colors ${
                  isOpen ? "bg-accent2 shadow-[0_0_14px_rgba(34,211,238,0.8)]" : "bg-accent/70"
                }`}
              />
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="glass w-full rounded-2xl p-5 text-left transition-colors hover:border-accent/50 sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">
                    {e.role} <span className="text-accent2">@ {e.org}</span>
                  </h3>
                  <span className="font-mono text-xs text-muted">{e.period}</span>
                </div>
                <p className="mt-1 text-sm text-muted">{e.blurb}</p>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="mt-4 space-y-2 overflow-hidden text-sm text-foreground/85"
                    >
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {p}
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
                <p className="mt-3 font-mono text-[11px] text-accent2/80">
                  {isOpen ? "click to collapse" : "click to expand"}
                </p>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
