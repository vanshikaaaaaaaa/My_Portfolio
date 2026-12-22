"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/lib/data";

type Cmd = { label: string; hint: string; run: () => void };

export default function CommandPalette({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const cmds: Cmd[] = useMemo(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    const ext = (href: string) => () => window.open(href, "_blank", "noopener,noreferrer");
    return [
      { label: "Go to About", hint: "section", run: go("about") },
      { label: "Go to Experience", hint: "section", run: go("experience") },
      { label: "Try the performance demo", hint: "section", run: go("performance") },
      { label: "Go to Skills", hint: "section", run: go("skills") },
      { label: "Go to Projects", hint: "section", run: go("projects") },
      { label: "Email Vanshika", hint: "contact", run: go("contact") },
      { label: "Copy email address", hint: "action", run: () => void navigator.clipboard?.writeText(profile.email) },
      { label: "Download resume (PDF)", hint: "action", run: () => { const a = document.createElement("a"); a.href = profile.resumeFile; a.download = ""; a.click(); } },
      { label: "Open LinkedIn", hint: "link", run: ext(profile.linkedin) },
      { label: "Open GitHub", hint: "link", run: ext(profile.github) },
    ];
  }, []);

  const filtered = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const exec = (c: Cmd | undefined) => {
    if (!c) return;
    setOpen(false);
    setQ("");
    setIdx(0);
    setTimeout(c.run, 120);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[18vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-label="Command palette"
            className="glass w-full max-w-lg overflow-hidden rounded-2xl bg-[#0d0d18]/90 shadow-2xl"
            initial={{ y: -16, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -16, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
          >
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setIdx(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setIdx((i) => Math.min(i + 1, filtered.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setIdx((i) => Math.max(i - 1, 0));
                } else if (e.key === "Enter") {
                  exec(filtered[idx]);
                }
              }}
              placeholder="Type a command or search..."
              className="w-full border-b border-line bg-transparent px-5 py-4 text-sm outline-none placeholder:text-muted"
            />
            <ul className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-3 py-4 text-sm text-muted">No matches</li>}
              {filtered.map((c, i) => (
                <li key={c.label}>
                  <button
                    onMouseEnter={() => setIdx(i)}
                    onClick={() => exec(c)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${
                      i === idx ? "bg-accent/25" : ""
                    }`}
                  >
                    {c.label}
                    <span className="font-mono text-[10px] uppercase text-muted">{c.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
