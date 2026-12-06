"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/data/site";

/**
 * Two-step note: message first, then where to reply.
 * There is no server yet, so sending opens the visitor's mail app with the note filled in.
 */
export default function NoteForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [msg, setMsg] = useState("");
  const [from, setFrom] = useState("");
  const [error, setError] = useState("");
  const msgRef = useRef<HTMLTextAreaElement>(null);
  const fromRef = useRef<HTMLInputElement>(null);

  const next = () => {
    if (!msg.trim()) {
      setError("Write a line or two first.");
      msgRef.current?.focus();
      return;
    }
    setError("");
    setStep(2);
    requestAnimationFrame(() => fromRef.current?.focus());
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (step === 1) return next();
    if (!/^\S+@\S+\.\S+$/.test(from.trim())) {
      setError("That email doesn't look right.");
      fromRef.current?.focus();
      return;
    }
    setError("");
    const subject = encodeURIComponent("Hello from your portfolio");
    const body = encodeURIComponent(`${msg.trim()}\n\nReply to: ${from.trim()}`);
    location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStep(3);
  };

  return (
    <form className={`note-form step-${step}`} onSubmit={send} noValidate>
      <div className="note-cards">
        <label className="note-card nc-msg" aria-hidden={step !== 1}>
          <span className="mono">What&apos;s on your mind?</span>
          <textarea
            ref={msgRef}
            name="message"
            placeholder="Tell me a story, or a project idea..."
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            tabIndex={step === 1 ? 0 : -1}
            rows={4}
          />
        </label>
        <label className="note-card nc-from" aria-hidden={step !== 2}>
          <span className="mono">Where to find you?</span>
          <input
            ref={fromRef}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="hello@yourmail.com"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            tabIndex={step === 2 ? 0 : -1}
          />
          <span className="note-quote">&ldquo;{msg.trim().slice(0, 80)}{msg.trim().length > 80 ? "…" : ""}&rdquo;</span>
        </label>
        <div className="note-card nc-done" aria-hidden={step !== 3} role="status">
          <span className="mono">Thanks!</span>
          <p>Your mail app should open with the note ready. If it didn&apos;t, write to {site.email}.</p>
        </div>
      </div>

      <div className="note-actions">
        {step === 2 && (
          <button type="button" className="note-btn ghost mono" onClick={() => setStep(1)}>
            Back
          </button>
        )}
        {step === 1 && (
          <button type="button" className="note-btn mono" onClick={next}>
            Next <span>(1/2)</span>
          </button>
        )}
        {step === 2 && (
          <button type="submit" className="note-btn mono">
            Send <span>(2/2)</span>
          </button>
        )}
        {step === 3 && (
          <button
            type="button"
            className="note-btn ghost mono"
            onClick={() => {
              setMsg("");
              setStep(1);
            }}
          >
            Write another
          </button>
        )}
      </div>
      <p className="note-error mono" role="alert">
        {error}
      </p>
    </form>
  );
}
