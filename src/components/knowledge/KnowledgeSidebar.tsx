"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { localizedPath } from "@/i18n/config";
import { useLocale } from "@/i18n/locale-context";
import type { KnowledgeCategoryMeta, KnowledgeArticle } from "@/i18n/knowledge-content";
import type { KnowledgeCategorySlug } from "@/lib/knowledge";

interface KnowledgeSidebarProps {
  category: KnowledgeCategoryMeta;
  articles: KnowledgeArticle[];
  navLabel: string;
  indexLabel: string;
  className?: string;
}

export function KnowledgeSidebar({
  category,
  articles,
  navLabel,
  indexLabel,
  className,
}: KnowledgeSidebarProps) {
  const { locale } = useLocale();
  const searchParams = useSearchParams();
  const reduce = useReducedMotion();

  const activeCategory =
    (searchParams.get("category") as KnowledgeCategorySlug | null) ??
    category.slug;
  const activeArticle =
    searchParams.get("article") ?? articles[0]?.slug ?? null;

  return (
    <aside className={cn("knowledge-sidebar", className)} aria-label={navLabel}>
      <div className="knowledge-sidebar-panel flex h-full flex-col">
        <div className="shrink-0 border-b border-[var(--color-border)] pb-4">
          <p className="aw-label text-[var(--color-text-dim)]">{indexLabel}</p>
          <h2
            className="mt-2 text-lg font-bold tracking-tight text-[var(--color-foreground)]"
            style={{ color: category.accent }}
          >
            {category.label}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-dim)]">
            {category.description}
          </p>
        </div>

        <nav
          className="knowledge-sidebar-scroll mt-4 flex min-h-0 flex-1 flex-col gap-1"
          aria-label={navLabel}
        >
          {articles.map((article, index) => {
            const isActive = activeArticle === article.slug;
            const href = `${localizedPath(locale, "/knowledge")}?category=${activeCategory}&article=${article.slug}`;
            const num = String(index + 1).padStart(2, "0");

            return (
              <Link
                key={article.slug}
                href={href}
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative flex gap-3 rounded-xl px-3 py-3 transition-all duration-200",
                  isActive
                    ? "bg-[var(--color-surface)] shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
                    : "hover:bg-[var(--color-surface)]/60"
                )}
              >
                {isActive && !reduce && (
                  <motion.span
                    layoutId="knowledge-article-pill"
                    className="absolute inset-0 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/95"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                {isActive && reduce && (
                  <span className="absolute inset-0 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/95" />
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

                {isActive && (
                  <span
                    className="relative my-1 w-0.5 shrink-0 self-stretch rounded-full"
                    style={{ backgroundColor: category.accent }}
                    aria-hidden
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
