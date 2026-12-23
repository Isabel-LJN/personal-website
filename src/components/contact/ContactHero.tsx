import type { Dictionary } from "@/i18n/types";

interface ContactHeroProps {
  dict: Dictionary;
}

export function ContactHero({ dict }: ContactHeroProps) {
  const { contact } = dict;

  return (
    <div>
      <p className="aw-label mb-4">{contact.subtitle}</p>
      <h1 className="aw-headline text-balance">{contact.title}</h1>
      <div className="mt-5 h-[2px] w-12 bg-[var(--color-accent)]" aria-hidden />
      <p className="aw-body mt-5 max-w-md text-balance">{contact.description}</p>
    </div>
  );
}