"use client";

import { cn } from "@/lib/utils";
import type { KnowledgeCategoryMeta, KnowledgeArticle } from "@/i18n/knowledge-content";
import type { KnowledgeCategorySlug } from "@/lib/knowledge";

interface KnowledgeSidebarProps {
  category: KnowledgeCategoryMeta;
  articles: KnowledgeArticle[];
  activeCategory: KnowledgeCategorySlug;
  activeArticle: string;
  navLabel: string;
  indexLabel: string;
  embedded?: boolean;
  className?: string;
  onSelectArticle: (category: KnowledgeCategorySlug, articleSlug: string) => void;
}

export function KnowledgeSidebar({
  category,
  articles,
  activeCategory,
  activeArticle,
  navLabel,
  indexLabel,
  embedded = false,
  className,
  onSelectArticle,
}: KnowledgeSidebarProps) {
  return (
    <aside
      className={cn(
        "knowledge-sidebar min-h-0",
        embedded ? "flex min-h-0 flex-1 flex-col" : "h-full",
        className
      )}
      aria-label={navLabel}
    >
      <div
        className={cn(
          "flex min-h-0 flex-col overflow-hidden",
          embedded
            ? "h-full flex-1 pt-4"
            : "knowledge-sidebar-panel h-full"
        )}
      >
        <div className={cn("shrink-0", embedded ? "pb-3" : "border-b border-[var(--color-border)]/80 pb-3")}>
          <p className="aw-label text-[var(--color-text-dim)]">{indexLabel}</p>
          <h2 className="mt-1.5 text-base font-bold tracking-tight text-[var(--color-foreground)]">
            {category.label}
          </h2>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--color-text-dim)]">
            {category.description}
          </p>
        </div>

        <nav
          className="knowledge-sidebar-scroll mt-4 flex min-h-0 flex-1 flex-col gap-1"
          aria-label={navLabel}
        >
          {articles.map((article, index) => {
            const isActive = activeArticle === article.slug;
            const num = String(index + 1).padStart(2, "0");

            return (
              <button
                key={article.slug}
                type="button"
                onClick={() => onSelectArticle(activeCategory, article.slug)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative flex w-full gap-2.5 rounded-lg px-2.5 py-2.5 text-left transition-colors duration-200",
                  isActive
                    ? "bg-[var(--color-accent)]/12"
                    : "hover:bg-[var(--color-surface)]/70"
                )}
              >
                {isActive && (
                  <span
                    className="absolute bottom-2 left-0 top-2 w-0.5 rounded-full"
                    style={{ backgroundColor: category.accent }}
                    aria-hidden
                  />
                )}

                <span
                  className={cn(
                    "relative shrink-0 pt-0.5 font-mono text-[11px] font-bold tabular-nums tracking-tight",
                    isActive
                      ? "text-[var(--color-foreground)]"
                      : "text-[var(--color-text-dim)] group-hover:text-[var(--color-text-secondary)]"
                  )}
                >
                  {num}
                </span>

                <span className="relative min-w-0 flex-1">
                  <span
                    className={cn(
                      "block text-sm font-semibold leading-snug",
                      isActive
                        ? "text-[var(--color-foreground)]"
                        : "text-[var(--color-text-secondary)] group-hover:text-[var(--color-foreground)]"
                    )}
                  >
                    {article.title}
                  </span>
                  <span className="mt-1 block line-clamp-2 text-xs leading-relaxed text-[var(--color-text-dim)]">
                    {article.excerpt}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
