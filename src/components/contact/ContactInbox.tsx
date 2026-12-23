"use client";

import { useEffect, useState } from "react";

type Message = {
  id: string;
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
};

const copy = {
  zh: {
    title: "站内留言",
    intro: "访客在联系页提交的留言会保存在这里。",
    password: "查看密码",
    enter: "查看留言",
    logout: "退出",
    empty: "还没有留言。",
    wrong: "密码不对。",
    unconfigured: "还没有设置查看密码。",
    failed: "留言暂时读不出来。",
    reply: "回复",
  },
  en: {
    title: "Site messages",
    intro: "Messages left on the contact page are stored here.",
    password: "Password",
    enter: "View messages",
    logout: "Sign out",
    empty: "No messages yet.",
    wrong: "Wrong password.",
    unconfigured: "No inbox password has been set.",
    failed: "Messages couldn't be loaded.",
    reply: "Reply",
  },
};

export function ContactInbox({ locale }: { locale: "zh" | "en" }) {
  const t = copy[locale];
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch("/api/contact/inbox", { cache: "no-store" });
    if (res.status === 401) {
      setAuthed(false);
      setReady(true);
      return;
    }
    const payload = (await res.json().catch(() => null)) as {
      ok?: boolean;
      messages?: Message[];
    } | null;
    if (!res.ok || !payload?.ok) {
      setError(t.failed);
      setReady(true);
      return;
    }
    setMessages(payload.messages ?? []);
    setAuthed(true);
    setError("");
    setReady(true);
  }

  useEffect(() => {
    load().catch(() => {
      setError(t.failed);
      setReady(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function login(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const res = await fetch("/api/contact/inbox", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.status === 503) {
      setError(t.unconfigured);
      return;
    }
    if (!res.ok) {
      setError(t.wrong);
      return;
    }
    setPassword("");
    await load();
  }

  async function logout() {
    await fetch("/api/contact/inbox", { method: "DELETE" });
    setAuthed(false);
    setMessages([]);
  }

  return (
    <section className="pt-8 pb-24 sm:pt-10">
      <div className="editorial-container max-w-3xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h1 className="aw-headline text-balance">{t.title}</h1>
            <p className="aw-body mt-4">{t.intro}</p>
          </div>
          {authed ? (
            <button
              type="button"
              onClick={logout}
              className="rounded-full border border-[var(--color-border)] px-4 py-2 text-xs font-semibold text-black hover:border-black"
            >
              {t.logout}
            </button>
          ) : null}
        </div>

        {!ready ? null : !authed ? (
          <form
            onSubmit={login}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-6"
          >
            <label htmlFor="inbox-password" className="aw-label mb-2 block">
              {t.password}
            </label>
            <input
              id="inbox-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/50 px-4 py-3 text-sm focus:border-black focus:outline-none"
            />
            {error ? (
              <p className="mt-3 text-sm text-red-600" role="alert">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              className="mt-5 rounded-full bg-[var(--color-accent)] px-6 py-3 text-xs font-semibold text-black"
            >
              {t.enter}
            </button>
          </form>
        ) : messages.length === 0 ? (
          <p className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-6 text-sm text-[var(--color-text-secondary)]">
            {t.empty}
          </p>
        ) : (
          <ul className="space-y-4">
            {messages.map((item) => (
              <li
                key={item.id}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-base font-semibold text-black">{item.subject}</h2>
                  <time className="text-xs text-[var(--color-text-dim)]">
                    {new Date(item.createdAt).toLocaleString(
                      locale === "zh" ? "zh-CN" : "en-US"
                    )}
                  </time>
                </div>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                  {item.name}
                  {item.company ? ` · ${item.company}` : ""} · {item.email}
                </p>
                <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-black">
                  {item.message}
                </p>
                <a
                  href={`mailto:${item.email}?subject=${encodeURIComponent(`Re: ${item.subject}`)}`}
                  className="mt-4 inline-flex text-sm font-medium text-black underline decoration-[var(--color-accent)] underline-offset-4"
                >
                  {t.reply}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
