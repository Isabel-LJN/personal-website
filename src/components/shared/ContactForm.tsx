"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Dictionary } from "@/i18n/types";

type FormLabels = Dictionary["contact"]["form"];

interface ContactFormProps {
  className?: string;
  labels: FormLabels;
}

type ContactData = {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
};

const MESSAGE_LIMIT = 2000;

export function ContactForm({ className, labels }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [subject, setSubject] = useState("");
  const [messageLength, setMessageLength] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data: ContactData & { website: string } = {
      name: (formData.get("name") as string) ?? "",
      email: (formData.get("email") as string) ?? "",
      company: (formData.get("company") as string) ?? "",
      subject: (formData.get("subject") as string) ?? "",
      message: (formData.get("message") as string) ?? "",
      website: (formData.get("website") as string) ?? "",
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const contentType = res.headers.get("content-type") ?? "";
      const payload = contentType.includes("application/json")
        ? ((await res.json()) as { ok?: boolean; saved?: boolean })
        : null;

      if (!res.ok || payload?.ok !== true || payload.saved !== true) {
        setStatus("error");
        return;
      }

      setStatus("success");
      formRef.current?.reset();
      setSubject("");
      setMessageLength(0);
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/50 px-4 py-3 text-sm text-black placeholder:text-[var(--color-text-dim)] transition-colors focus:border-black focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 disabled:opacity-60";

  const labelClass = "mb-2 flex items-baseline gap-2 aw-label text-[var(--color-text-dim)]";

  if (status === "success") {
    return (
      <div className={className} role="status">
        <div className="flex items-start gap-4">
          <span
            className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-base font-bold text-black"
            aria-hidden
          >
            ✓
          </span>
          <div>
            <p className="text-lg font-semibold tracking-tight text-black">
              {labels.successTitle}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {labels.success}
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-5 text-sm font-medium text-black underline decoration-[var(--color-accent)] underline-offset-4"
            >
              {labels.sendAnother}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const busy = status === "loading";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onInput={() => {
        if (status === "error") setStatus("idle");
      }}
      className={className}
      aria-busy={busy}
    >
      <div className="hidden" aria-hidden>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset disabled={busy} className="m-0 min-w-0 border-0 p-0">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelClass}>
              {labels.name} *
            </label>
            <input
              id="name"
              name="name"
              required
              autoComplete="name"
              className={inputClass}
              placeholder={labels.placeholders.name}
            />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              {labels.email} *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              aria-describedby="email-hint"
              className={inputClass}
              placeholder={labels.placeholders.email}
            />
            <p
              id="email-hint"
              className="mt-2 text-xs text-[var(--color-text-dim)]"
            >
              {labels.emailHint}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="subject" className={labelClass}>
            {labels.subject} *
          </label>
          <div className="mb-3 flex flex-wrap gap-2">
            {labels.topics.map((topic) => {
              const active = subject === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => {
                    setSubject(topic);
                    if (status === "error") setStatus("idle");
                  }}
                  aria-pressed={active}
                  className={
                    active
                      ? "rounded-full border border-black bg-[var(--color-accent)] px-3 py-1.5 text-xs font-medium text-black"
                      : "rounded-full border border-[var(--color-border)] bg-white/50 px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-black hover:text-black"
                  }
                >
                  {topic}
                </button>
              );
            })}
          </div>
          <input
            id="subject"
            name="subject"
            required
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className={inputClass}
            placeholder={labels.placeholders.subject}
          />
        </div>

        <div className="mt-5">
          <label htmlFor="company" className={labelClass}>
            {labels.company}
            <span className="font-normal normal-case tracking-normal">
              {labels.optional}
            </span>
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            className={inputClass}
            placeholder={labels.placeholders.company}
          />
        </div>

        <div className="mt-5">
          <label htmlFor="message" className={labelClass}>
            {labels.message} *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            maxLength={MESSAGE_LIMIT}
            onChange={(event) => setMessageLength(event.target.value.length)}
            className={`${inputClass} min-h-[9rem] resize-y`}
            placeholder={labels.placeholders.message}
          />
          <p className="mt-2 text-right text-[11px] tabular-nums text-[var(--color-text-dim)]">
            {messageLength} / {MESSAGE_LIMIT}
          </p>
        </div>
      </fieldset>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" variant="accent" size="lg" disabled={busy}>
          {busy ? (
            <span
              className="size-3 animate-spin rounded-full border-2 border-black/25 border-t-black"
              aria-hidden
            />
          ) : null}
          {busy ? labels.submitting : labels.submit}
        </Button>
      </div>

      {status === "error" ? (
        <p className="mt-4 text-sm font-medium text-red-600" role="alert">
          {labels.unavailable}
        </p>
      ) : null}
    </form>
  );
}