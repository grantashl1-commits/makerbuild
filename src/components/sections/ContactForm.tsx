"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";

type State = { status: "idle" | "sending" | "sent" | "error"; message?: string };

const projectTypes = ["New home (design + build)", "New home (I have plans)", "Renovation / alteration", "Addition / extension", "Something else"];

export function ContactForm() {
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Your enquiry could not be sent. Please email us directly.");
      form.reset();
      setState({ status: "sent" });
    } catch (err) {
      setState({ status: "error", message: err instanceof Error ? err.message : "Your enquiry could not be sent." });
    }
  }

  if (state.status === "sent") {
    return (
      <div className="flex min-h-[420px] flex-col justify-center border border-line p-10" role="status">
        <Icon name="check" size={40} className="mb-8 text-glow" />
        <p className="display text-[clamp(2rem,3.5vw,3.5rem)] text-paper">Thank you, we have it.</p>
        <p className="mt-4 max-w-md text-lg text-mist">Kyly or Aaron will be in touch, usually within a working day, to talk through your project.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-x-8 gap-y-2 sm:grid-cols-2" noValidate={false}>
      <label className="block">
        <span className="label text-stone">First name *</span>
        <input name="firstName" required autoComplete="given-name" className="field" />
      </label>
      <label className="block">
        <span className="label text-stone">Last name *</span>
        <input name="lastName" required autoComplete="family-name" className="field" />
      </label>
      <label className="block">
        <span className="label text-stone">Email *</span>
        <input name="email" type="email" required autoComplete="email" className="field" />
      </label>
      <label className="block">
        <span className="label text-stone">Phone</span>
        <input name="phone" type="tel" autoComplete="tel" className="field" />
      </label>
      <label className="block sm:col-span-2">
        <span className="label text-stone">Project type</span>
        <select name="projectType" className="field" defaultValue="">
          <option value="" disabled>
            Select one
          </option>
          {projectTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="label text-stone">Message *</span>
        <textarea name="message" required rows={5} className="field resize-y" placeholder="Your site, plans, budget and timing" />
      </label>
      {/* Honeypot: real people never see or fill this in. */}
      <label className="hidden" aria-hidden>
        Company website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="mt-8 flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-stone" aria-live="polite">
          {state.status === "error" ? <span className="text-glow">{state.message}</span> : "We usually reply within one working day."}
        </p>
        <button
          type="submit"
          disabled={state.status === "sending"}
          className="group inline-flex items-center justify-center gap-5 bg-paper px-8 py-5 text-ink transition-colors duration-500 hover:bg-glow disabled:opacity-60"
        >
          <span className="label text-[0.85rem]">{state.status === "sending" ? "Sending" : "Send enquiry"}</span>
          <Icon name="arrow" size={18} className="transition-transform duration-500 group-hover:translate-x-1.5" />
        </button>
      </div>
    </form>
  );
}
