"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { profile } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#performance", label: "Performance" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
];

export default function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-accent to-accent2"
      />
      <nav className="glass mx-auto mt-3 flex max-w-5xl items-center justify-between rounded-full px-4 py-2 sm:px-6">
        <a href="#top" className="text-sm font-semibold tracking-tight">
          VR<span className="text-accent2">.</span>
        </a>
        <ul className="hidden items-center gap-6 text-sm text-muted md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a className="transition-colors hover:text-foreground" href={l.href}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted transition-colors hover:text-foreground sm:flex"
            aria-label="Open command palette"
          >
            Search <kbd className="rounded bg-white/10 px-1.5 font-mono text-[10px]">Ctrl K</kbd>
          </button>
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-accent to-accent2 px-4 py-1.5 text-xs font-semibold text-black"
          >
            Hire me
          </a>
        </div>
      </nav>
      <span className="sr-only">{profile.name}</span>
    </header>
  );
}
