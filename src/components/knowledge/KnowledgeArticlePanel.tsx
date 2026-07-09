"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";
import type { KnowledgeArticle } from "@/i18n/knowledge-content";
import { slugifyHeading } from "@/lib/slugify-heading";
import { KnowledgeBody } from "./render-knowledge-body";

import type { KnowledgeCategorySlug } from "@/lib/knowledge";

interface KnowledgeArticlePanelProps {
  article: KnowledgeArticle;
  readMinutesLabel: string;
  takeawayLabel: string;
  onArticleLink?: (category: KnowledgeCategorySlug, article: string) => void;
}

function renderTakeaway(text: string) {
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
  onArticleLink,
}: KnowledgeArticlePanelProps) {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <motion.article
      key={article.slug}
      className="knowledge-article-panel"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease }}
    >
      <header className="knowledge-doc-header">
        <p className="knowledge-doc-meta">
          {article.readMinutes} {readMinutesLabel}
        </p>
        <h1 className="knowledge-doc-title">{article.title}</h1>
        <div className="knowledge-doc-intro">
          <KnowledgeBody text={article.intro} onArticleLink={onArticleLink} />
        </div>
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

      <div className="knowledge-doc-sections">
        {article.sections.map((section, index) => {
          const sectionId = slugifyHeading(section.heading);

          return (
            <motion.section
              key={section.heading}
              id={sectionId}
              className="knowledge-doc-section scroll-mt-24"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.06 * (index + 1), ease }}
            >
              <h2 className="knowledge-doc-section-title">{section.heading}</h2>
              <div className="knowledge-doc-section-body">
                <KnowledgeBody text={section.body} onArticleLink={onArticleLink} />
              </div>
            </motion.section>
          );
        })}
      </div>

      <div className="knowledge-takeaway mt-12">
        <p className="aw-label mb-2 text-[var(--color-text-dim)]">
          {takeawayLabel}
        </p>
        <p className="text-base font-medium leading-relaxed text-[var(--color-foreground)]">
          {renderTakeaway(article.takeaway)}
        </p>
      </div>
    </motion.article>
  );
}
