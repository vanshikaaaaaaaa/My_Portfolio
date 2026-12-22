"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { skillGroups } from "@/lib/data";
import { Reveal, SectionTitle } from "./ui";

export default function Skills() {
  const [active, setActive] = useState("All");
  const tabs = ["All", ...skillGroups.map((g) => g.name)];
  const shown = skillGroups
    .filter((g) => active === "All" || g.name === active)
    .flatMap((g) => g.items.map((item) => ({ item, group: g.name })));

  return (
    <section id="skills" className="mx-auto w-full max-w-5xl px-6 py-24">
      <SectionTitle eyebrow="Skills" title="The toolbox" />
      <Reveal>
        <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={active === t}
              onClick={() => setActive(t)}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                active === t
                  ? "bg-gradient-to-r from-accent to-accent2 font-semibold text-black"
                  : "glass text-muted hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <motion.div layout className="glass flex min-h-40 flex-wrap content-start gap-2.5 rounded-3xl p-6">
          <AnimatePresence mode="popLayout">
            {shown.map(({ item, group }) => (
              <motion.span
                key={`${group}-${item}`}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ y: -3, scale: 1.06 }}
                transition={{ type: "spring", stiffness: 400, damping: 26 }}
                className="cursor-default rounded-full border border-line bg-white/5 px-4 py-1.5 text-sm hover:border-accent2/60 hover:text-accent2"
              >
                {item}
              </motion.span>
            ))}
          </AnimatePresence>
        </motion.div>
      </Reveal>
    </section>
  );
}
