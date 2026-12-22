"use client";

import { useState } from "react";
import { profile } from "@/lib/data";
import { Reveal, SectionTitle } from "./ui";

const inputCls =
  "w-full rounded-xl border border-line bg-white/5 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-accent2/70";

export default function Contact() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [replyTo, setReplyTo] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const subject = `Opportunity${role ? `: ${role}` : ""}${company ? ` at ${company}` : ""}`;
  const body =
    `Hi Vanshika,\n\n${message.trim()}\n\n` +
    `${name ? `Regards,\n${name}` : "Regards"}${company ? `\n${company}` : ""}${replyTo ? `\n${replyTo}` : ""}`;

  const validate = () => {
    if (message.trim().length < 10) {
      setError("Please add a short message (at least 10 characters).");
      return false;
    }
    if (replyTo && !/^\S+@\S+\.\S+$/.test(replyTo)) {
      setError("That reply-to email does not look right.");
      return false;
    }
    setError("");
    return true;
  };

  const openGmail = () => {
    if (!validate()) return;
    const q = new URLSearchParams({ view: "cm", fs: "1", to: profile.email, su: subject, body });
    window.open(`https://mail.google.com/mail/?${q.toString()}`, "_blank", "noopener,noreferrer");
  };

  const openMailApp = () => {
    if (!validate()) return;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError(`Copy failed. My email is ${profile.email}`);
    }
  };

  return (
    <section id="contact" className="mx-auto w-full max-w-5xl px-6 py-24">
      <SectionTitle eyebrow="Contact" title="Hiring? Drop me an email" />
      <div className="grid gap-6 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <div className="glass h-full rounded-3xl p-6">
            <p className="text-lg font-semibold">Let&apos;s talk about your team.</p>
            <p className="mt-2 text-sm text-muted">
              Fill the form and it opens a ready-to-send email to me in Gmail or your mail app. I reply to
              recruiters quickly.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <button
                onClick={copyEmail}
                className="flex w-full items-center justify-between rounded-xl border border-line bg-white/5 px-4 py-2.5 text-left hover:border-accent2/60"
              >
                <span className="truncate">{profile.email}</span>
                <span className="ml-3 font-mono text-xs text-accent2">{copied ? "copied" : "copy"}</span>
              </button>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-line bg-white/5 px-4 py-2.5 hover:border-accent2/60"
              >
                LinkedIn &rarr;
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-line bg-white/5 px-4 py-2.5 hover:border-accent2/60"
              >
                GitHub &rarr;
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-3">
          <form
            className="glass space-y-3 rounded-3xl p-6"
            onSubmit={(e) => {
              e.preventDefault();
              openGmail();
            }}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <input className={inputCls} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              <input className={inputCls} placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
              <input className={inputCls} placeholder="Role you are hiring for" value={role} onChange={(e) => setRole(e.target.value)} />
              <input className={inputCls} placeholder="Your email (so I can reply)" value={replyTo} onChange={(e) => setReplyTo(e.target.value)} type="email" autoComplete="email" />
            </div>
            <textarea
              className={`${inputCls} min-h-32 resize-y`}
              placeholder="Tell me about the role and your team..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-label="Message"
            />
            {error && (
              <p role="alert" className="text-sm text-rose-400">
                {error}
              </p>
            )}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-accent to-accent2 px-6 py-2.5 text-sm font-semibold text-black shadow-[0_0_40px_-10px_rgba(139,92,246,0.9)]"
              >
                Open in Gmail
              </button>
              <button type="button" onClick={openMailApp} className="glass rounded-full px-6 py-2.5 text-sm font-semibold">
                Use my mail app
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
