"use client";

import { animate } from "framer-motion";
import { useRef, useState } from "react";
import { Reveal, SectionTitle } from "./ui";

const TASK_MS = 25;

export default function Performance() {
  const [tasks, setTasks] = useState(8);
  const [pool, setPool] = useState(8);
  const [progress, setProgress] = useState(1);
  const [running, setRunning] = useState(false);
  const ctl = useRef<ReturnType<typeof animate> | null>(null);

  const rounds = Math.ceil(tasks / pool);
  const pooledMs = rounds * TASK_MS;
  const sequentialMs = tasks * TASK_MS;
  const gain = Math.round((1 - pooledMs / sequentialMs) * 100);

  const run = () => {
    ctl.current?.stop();
    setRunning(true);
    ctl.current = animate(0, 1, {
      duration: 2.4,
      ease: "linear",
      onUpdate: setProgress,
      onComplete: () => setRunning(false),
    });
  };

  const renderLane = (lanes: number, total: number, label: string, color: string) => (
    <div key={label}>
      <div className="mb-2 flex items-baseline justify-between">
        <p className="text-sm font-semibold">{label}</p>
        <p className="font-mono text-xs text-muted">{total} ms</p>
      </div>
      <div className="glass space-y-1 rounded-xl p-2">
        {Array.from({ length: Math.min(lanes, 8) }, (_, lane) => (
          <div key={lane} className="relative h-3 rounded bg-white/5">
            {Array.from({ length: tasks }, (_, t) => ({ t, lane: t % lanes, round: Math.floor(t / lanes) }))
              .filter((x) => x.lane === lane)
              .map((x) => {
                const start = (x.round * TASK_MS) / sequentialMs;
                const width = TASK_MS / sequentialMs;
                const done = progress >= start;
                return (
                  <span
                    key={x.t}
                    className="absolute top-0 h-full rounded transition-opacity"
                    style={{
                      left: `${start * 100}%`,
                      width: `calc(${width * 100}% - 2px)`,
                      background: color,
                      opacity: done ? 1 : 0.18,
                    }}
                  />
                );
              })}
          </div>
        ))}
        {lanes > 8 && <p className="px-1 font-mono text-[10px] text-muted">+{lanes - 8} more workers</p>}
      </div>
    </div>
  );

  return (
    <section id="performance" className="mx-auto w-full max-w-5xl px-6 py-24">
      <SectionTitle eyebrow="Try it" title="From 200ms to 20ms with a thread pool" />
      <Reveal>
        <div className="glass rounded-3xl p-6 sm:p-8">
          <p className="max-w-2xl text-sm text-muted">
            At FICO, moving independent lookups onto an Executor thread pool took a decisioning call from
            200ms to 20ms. This is a simplified model of the idea: each task takes {TASK_MS}ms, drag the
            sliders and press run.
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <label className="text-sm">
              Independent tasks: <span className="font-mono text-accent2">{tasks}</span>
              <input
                type="range"
                min={2}
                max={24}
                value={tasks}
                onChange={(e) => {
                  setTasks(Number(e.target.value));
                  setProgress(1);
                }}
                className="mt-2 w-full accent-violet-500"
              />
            </label>
            <label className="text-sm">
              Pool size: <span className="font-mono text-accent2">{pool}</span>
              <input
                type="range"
                min={1}
                max={24}
                value={pool}
                onChange={(e) => {
                  setPool(Number(e.target.value));
                  setProgress(1);
                }}
                className="mt-2 w-full accent-violet-500"
              />
            </label>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {renderLane(1, sequentialMs, "One thread (sequential)", "#f472b6")}
            {renderLane(pool, pooledMs, `Thread pool (${pool} workers)`, "#22d3ee")}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-lg font-semibold">
              {sequentialMs}ms <span className="text-muted">&rarr;</span>{" "}
              <span className="gradient-text">{pooledMs}ms</span>{" "}
              <span className="text-sm font-normal text-muted">({gain}% faster)</span>
            </p>
            <button
              onClick={run}
              disabled={running}
              className="rounded-full bg-gradient-to-r from-accent to-accent2 px-6 py-2.5 text-sm font-semibold text-black disabled:opacity-60"
            >
              {running ? "Running..." : "Run simulation"}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
