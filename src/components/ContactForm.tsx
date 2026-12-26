"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { contact, profile, site } from "@/data/content";
import { Icon } from "./primitives";

type Status = "idle" | "sending" | "sent" | "error";

const inputCls =
  "w-full rounded-xl border border-line bg-ink/70 px-4 py-3.5 text-paper placeholder:text-muted/70 light:bg-surface light:placeholder:text-faint transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

const labelCls = "mb-2 block text-sm font-medium text-paper";

function Label({ htmlFor, children, optional }: { htmlFor: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className={labelCls}>
      {children}
      {optional ? (
        <span className="ml-1.5 text-xs font-normal text-muted">(optional)</span>
      ) : (
        <span aria-hidden className="ml-0.5 text-accent">
          *
        </span>
      )}
    </label>
  );
}

function Field({
  id,
  name,
  label,
  optional,
  ...input
}: { id: string; name: string; label: string; optional?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <input id={id} name={name} required={!optional} className={inputCls} {...input} />
    </div>
  );
}

function Select({
  id,
  name,
  label,
  options,
  placeholder,
  defaultValue = "",
  optional,
}: {
  id: string;
  name: string;
  label: string;
  options: string[];
  placeholder: string;
  defaultValue?: string;
  optional?: boolean;
}) {
  return (
    <div>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <div className="relative">
        <select
          id={id}
          name={name}
          required={!optional}
          defaultValue={defaultValue}
          key={defaultValue}
          className={`${inputCls} appearance-none pr-12`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <Icon name="chevronDown" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
      </div>
    </div>
  );
}

/**
 * Full project enquiry form, used on /contact and in the header's pop-up.
 * `idPrefix` keeps element ids unique when both are on the page at once.
 */
export function ContactForm({ idPrefix = "", className = "" }: { idPrefix?: string; className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  // /contact?type=<n> preselects a package (used by the Services "Book a Call" buttons)
  const params = useSearchParams();
  const typeParam = params.get("type");
  const preset = typeParam === null ? "" : (contact.projectTypes[Number(typeParam)] ?? "");
  const id = (name: string) => `${idPrefix}${name}`;
  const statusId = id("form-status");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim() || "-";

    // No endpoint configured → open the visitor's email client instead
    if (!site.formEndpoint) {
      const subject = encodeURIComponent(`${get("projectType")}: enquiry from ${get("name")}`);
      const body = encodeURIComponent(
        [
          get("message"),
          "",
          `Name: ${get("name")}`,
          `Email: ${get("email")}`,
          `Phone / WhatsApp: ${get("phone")}`,
          `Company: ${get("company")}`,
          `Website: ${get("website")}`,
          `Business type: ${get("businessType")}`,
          `Project type: ${get("projectType")}`,
          `Budget: ${get("budget")}`,
          `Timeline: ${get("timeline")}`,
        ].join("\n"),
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || json.ok === false) throw new Error(json.error || String(res.status));
      setStatus("sent");
      form.reset();
    } catch (err) {
      // Show the server's own message (e.g. rate limit) when it sent one
      const msg = err instanceof Error && !/^\d+$/.test(err.message) ? err.message : "";
      setErrorMsg(msg);
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`card card-featured rounded-[2rem] border border-line bg-surface/80 p-6 backdrop-blur md:p-10 ${className}`}
      aria-describedby={statusId}
    >
      {/* Spam trap: hidden from people, but bots fill it in and get silently dropped */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id("name")} name="name" label="Full name" autoComplete="name" placeholder="Your name" />
        <Field
          id={id("email")}
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
        />
        <Field
          id={id("phone")}
          name="phone"
          label="Phone / WhatsApp"
          type="tel"
          autoComplete="tel"
          placeholder="+1 555 000 0000"
          optional
        />
        <Field
          id={id("company")}
          name="company"
          label="Company"
          autoComplete="organization"
          placeholder="Company name"
          optional
        />
        <Field
          id={id("website")}
          name="website"
          label="Website"
          type="url"
          autoComplete="url"
          placeholder="https://yourcompany.com"
          optional
        />
        <Select
          id={id("businessType")}
          name="businessType"
          label="Business type"
          options={contact.businessTypes}
          placeholder="Select your industry…"
        />
        <Select
          id={id("projectType")}
          name="projectType"
          label="Project type"
          options={contact.projectTypes}
          placeholder="Select a service…"
          defaultValue={preset}
        />
        <Select
          id={id("budget")}
          name="budget"
          label="Budget"
          options={contact.budgets}
          placeholder="Select a range…"
        />
        <div className="sm:col-span-2">
          <Select
            id={id("timeline")}
            name="timeline"
            label="Project timeline"
            options={contact.timelines}
            placeholder="When do you need it?"
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor={id("message")}>Project details</Label>
          <textarea
            id={id("message")}
            name="message"
            required
            rows={5}
            placeholder="What workflow would you like an AI agent to take over? Which tools do you use today?"
            className={`${inputCls} resize-y`}
          />
        </div>
      </div>
      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <motion.button
          type="submit"
          disabled={status === "sending"}
          whileTap={{ scale: 0.97 }}
          className="group inline-flex items-center gap-2 rounded-full bg-accent-deep px-7 py-3.5 font-display text-sm font-semibold text-white transition-shadow duration-300 hover:shadow-[0_0_32px_0_rgba(255,31,61,0.45)] light:hover:shadow-[0_8px_24px_-8px_rgba(225,6,0,0.45)] disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
          <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-0.5" />
        </motion.button>
        <div id={statusId} aria-live="polite" className="text-sm">
          <AnimatePresence>
            {status === "idle" && (
              <p className="text-muted">I reply within 24 hours.</p>
            )}
            {status === "sent" && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-paper">
                Thanks! I&apos;ll get back to you within 24 hours.
              </motion.p>
            )}
            {status === "error" && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent light:rounded-md light:bg-soft light:text-strong light:shadow-[0_0_0_2px_#e10600]">
                {errorMsg || `Something went wrong. Please email me at ${profile.email}.`}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}
