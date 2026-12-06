"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

/**
 * Interactive contact form for canal survey, Excel, and AutoCAD inquiries.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Canal Cross-Section Sheet Help");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
          Your Message Is Ready!
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Thank you, {name}. To get the quickest reply on your sheet or drawing, send this question
          directly to our WhatsApp Civil Engineers Community or email us.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a
            href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
              `[${topic}] ${name} (${email}): ${message}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
          >
            Send via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage("");
            }}
            className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
          >
            Ask Another Question
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="contact-name"
          className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          Your Name
        </label>
        <input
          id="contact-name"
          required
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Engr. Ahmed Khan"
          className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        />
      </div>
      <div>
        <label
          htmlFor="contact-email"
          className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          Email Address
        </label>
        <input
          id="contact-email"
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        />
      </div>
      <div>
        <label
          htmlFor="contact-topic"
          className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          <option>Canal Cross-Section Sheet Help</option>
          <option>AutoCAD LISP (HCXSEC) Support</option>
          <option>Level Book / Survey Calculation</option>
          <option>APM / OFRB Outlet Discharge Query</option>
          <option>MS Office Tutorial Request</option>
          <option>Correction, Feedback, or Partnership</option>
        </select>
      </div>
      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          Message / RD Details
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your canal bed width, side slope, RD range, or Excel formula question..."
          className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        />
      </div>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-800"
      >
        <Send className="h-4 w-4" />
        Submit Question
      </button>
    </form>
  );
}
