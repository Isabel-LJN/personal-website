"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";
import type { KnowledgeArticle } from "@/i18n/knowledge-content";

interface KnowledgeArticlePanelProps {
  article: KnowledgeArticle;
  readMinutesLabel: string;
  takeawayLabel: string;
}

function renderInline(text: string) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-[var(--color-foreground)]">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

export function KnowledgeArticlePanel({
  article,
  readMinutesLabel,
  takeawayLabel,
}: KnowledgeArticlePanelProps) {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <motion.article
      key={article.slug}
      className="knowledge-article-panel"
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease }}
    >
      <header className="border-b border-[var(--color-border)] pb-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="aw-label text-[var(--color-text-dim)]">
            {article.readMinutes} {readMinutesLabel}
          </span>
        </div>
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-3xl">
          {article.title}
        </h2>
        <p className="aw-body mt-4 max-w-2xl text-base leading-relaxed">
          {renderInline(article.intro)}
        </p>
      </header>

      {article.callouts && article.callouts.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {article.callouts.map((card, index) => (
            <motion.div
              key={card.id}
              className="knowledge-callout"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 * index, ease }}
              style={
                {
                  "--callout-accent": card.accent,
                } as CSSProperties
              }
            >
              <span className="knowledge-callout-badge">{card.badge}</span>
              <h3 className="mt-3 text-sm font-bold tracking-tight text-[var(--color-foreground)]">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>
      )}

      <div className="mt-10 space-y-8">
        {article.sections.map((section, index) => (
          <motion.section
            key={section.heading}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 * (index + 1), ease }}
          >
            <h3 className="flex items-center gap-3 text-lg font-bold tracking-tight text-[var(--color-foreground)]">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-[10px] font-bold text-black">
                {index + 1}
              </span>
              {section.heading}
            </h3>
            <p className="aw-body mt-3 max-w-2xl leading-relaxed">
              {renderInline(section.body)}
            </p>
          </motion.section>
        ))}
      </div>

      <div className="knowledge-takeaway mt-10">
        <p className="aw-label mb-2 text-[var(--color-text-dim)]">
          {takeawayLabel}
        </p>
        <p className="text-base font-medium leading-relaxed text-[var(--color-foreground)]">
          {renderInline(article.takeaway)}
        </p>
      </div>
    </motion.article>
  );
}
