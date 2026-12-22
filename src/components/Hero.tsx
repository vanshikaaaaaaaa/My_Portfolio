"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { clients, profile } from "@/lib/data";
import { Magnetic } from "./ui";

function useTyping(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let wi = 0;
    let ci = 0;
    let deleting = false;
    let t: ReturnType<typeof setTimeout>;
    const step = () => {
      const word = words[wi];
      ci += deleting ? -1 : 1;
      setText(word.slice(0, ci));
      let delay = deleting ? 35 : 70;
      if (!deleting && ci === word.length) {
        deleting = true;
        delay = 1500;
      } else if (deleting && ci === 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
        delay = 350;
      }
      t = setTimeout(step, delay);
    };
    t = setTimeout(step, 600);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

export default function Hero() {
  const typed = useTyping(profile.roles);
  const marquee = [...clients, ...clients, ...clients, ...clients];

  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-center px-6 pt-28">
      <div className="mx-auto w-full max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs text-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Open to new opportunities
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl"
        >
          Hi, I&apos;m <span className="gradient-text">Vanshika</span>.
          <br />
          <span className="caret text-foreground/90">{typed}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="mt-6 max-w-2xl text-lg text-muted"
        >
          {profile.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <a
              href="#contact"
              className="inline-block rounded-full bg-gradient-to-r from-accent to-accent2 px-6 py-3 text-sm font-semibold text-black shadow-[0_0_40px_-8px_rgba(139,92,246,0.9)]"
            >
              Drop me an email
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.resumeFile}
              download
              className="glass inline-block rounded-full px-6 py-3 text-sm font-semibold"
            >
              Download resume
            </a>
          </Magnetic>
          <a
            href={profile.resumeView}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted underline-offset-4 hover:text-foreground hover:underline"
          >
            View on Drive
          </a>
        </motion.div>
      </div>

      <div className="mx-auto mt-20 w-full max-w-5xl overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-muted">
          Backends I&apos;ve shipped for
        </p>
        <div className="marquee-track flex w-max gap-12 text-2xl font-semibold text-foreground/35">
          {marquee.map((c, i) => (
            <span key={`${c}-${i}`}>{c}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
