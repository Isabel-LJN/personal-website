import { CopyEmailButton } from "./CopyEmailButton";
import { giteeUrl } from "@/lib/seo";
import type { Dictionary } from "@/i18n/types";

interface ContactAsideProps {
  dict: Dictionary;
}

export function ContactAside({ dict }: ContactAsideProps) {
  const { contact, meta } = dict;

  return (
    <aside className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80">
      <div className="h-1 bg-[var(--color-accent)]" aria-hidden />
      <div className="p-5 sm:p-6">
        <p className="aw-label mb-3">{contact.aside.emailLabel}</p>
        <div className="flex items-center justify-between gap-3">
          <a
            href={`mailto:${meta.email}`}
            className="min-w-0 break-all text-base font-semibold text-black underline decoration-transparent underline-offset-4 transition-colors hover:decoration-[var(--color-accent)]"
          >
            {meta.email}
          </a>
          <CopyEmailButton
            email={meta.email}
            copyLabel={contact.aside.copy}
            copiedLabel={contact.aside.copied}
          />
        </div>
        <p className="mt-3 flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
          <span
            className="size-1.5 shrink-0 rounded-full bg-[#3d6b5a]"
            aria-hidden
          />
          {contact.aside.responseNote}
        </p>
      </div>
      <a
        href={giteeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between border-t border-[var(--color-border)] px-5 py-4 text-sm font-medium text-black transition-colors hover:bg-white/60 sm:px-6"
      >
        Gitee
        <span aria-hidden>→</span>
      </a>
    </aside>
  );
}