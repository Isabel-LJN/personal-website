"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { KnowledgeCategoryMeta } from "@/i18n/knowledge-content";
import type { KnowledgeCategorySlug } from "@/lib/knowledge";

interface KnowledgeCategoryNavProps {
  categories: KnowledgeCategoryMeta[];
  activeCategory: KnowledgeCategorySlug;
  filterLabel: string;
  pageLabel?: string;
  layout?: "horizontal" | "vertical" | "rail";
  embedded?: boolean;
  className?: string;
  onSelectCategory: (category: KnowledgeCategorySlug) => void;
}

export function KnowledgeCategoryNav({
  categories,
  activeCategory,
  filterLabel,
  pageLabel,
  layout = "horizontal",
  embedded = false,
  className,
  onSelectCategory,
}: KnowledgeCategoryNavProps) {
  const reduce = useReducedMotion();
  const isVertical = layout === "vertical";
  const isRail = layout === "rail";

  return (
    <nav
      className={cn(
        "knowledge-category-nav",
        !embedded && !isRail && "knowledge-category-panel",
        isRail && "knowledge-category-rail",
        isVertical && "knowledge-category-nav--vertical",
        embedded && "knowledge-category-nav--embedded",
        className
      )}
      aria-label={filterLabel}
    >
      {isRail ? (
        <ul className="flex h-full flex-col items-stretch justify-center gap-1 py-3">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.slug;
            return (
              <li key={cat.slug} className="flex flex-1 items-center justify-center">
                <button
                  type="button"
                  onClick={() => onSelectCategory(cat.slug)}
                  aria-current={isActive ? "page" : undefined}
                  aria-label={cat.label}
                  title={cat.label}
                  className={cn(
                    "knowledge-rail-btn relative flex h-full min-h-[3.25rem] w-full items-center justify-center rounded-2xl px-1 py-2 text-[11px] font-bold tracking-wide transition-colors duration-200",
                    isActive
                      ? "text-[var(--color-foreground)]"
                      : "text-[var(--color-text-dim)] hover:text-[var(--color-text-secondary)]"
                  )}
                >
                  {isActive && !reduce && (
                    <motion.span
                      layoutId="knowledge-category-pill-rail"
                      className="absolute inset-1 -z-10 rounded-xl bg-[var(--color-accent)]/90"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}
                  {isActive && reduce && (
                    <span className="absolute inset-1 -z-10 rounded-xl bg-[var(--color-accent)]/90" />
                  )}
                  <span
                    className="knowledge-rail-label"
                    style={isActive ? { color: "inherit" } : undefined}
                  >
                    {cat.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : isVertical ? (
        <div className={cn("flex flex-col", embedded ? "gap-3" : "gap-4")}>
          {pageLabel && (
            <p className="page-header-label page-header-label--violet shrink-0">
              <span
                className="page-header-dot--violet h-1.5 w-1.5 shrink-0 rounded-full"
                aria-hidden
              />
              {pageLabel}
            </p>
          )}
          <div>
            <p className="aw-label text-[var(--color-text-dim)]">{filterLabel}</p>
            <ul className="mt-3 flex flex-col gap-1">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.slug;
                return (
                  <li key={cat.slug}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(cat.slug)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "relative w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors duration-200",
                        isActive
                          ? "text-[var(--color-foreground)]"
                          : "text-[var(--color-text-dim)] hover:bg-[var(--color-surface)]/60 hover:text-[var(--color-text-secondary)]"
                      )}
                    >
                      {isActive && !reduce && (
                        <motion.span
                          layoutId="knowledge-category-pill-vertical"
                          className="absolute inset-0 -z-10 rounded-xl bg-[var(--color-accent)]"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                        />
                      )}
                      {isActive && reduce && (
                        <span className="absolute inset-0 -z-10 rounded-xl bg-[var(--color-accent)]" />
                      )}
                      {isActive && (
                        <span
                          className="absolute bottom-2 left-0 top-2 w-0.5 rounded-full"
                          style={{ backgroundColor: cat.accent }}
                          aria-hidden
                        />
                      )}
                      {cat.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          {pageLabel && (
            <p className="page-header-label page-header-label--violet shrink-0">
              <span
                className="page-header-dot--violet h-1.5 w-1.5 shrink-0 rounded-full"
                aria-hidden
              />
              {pageLabel}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="aw-label shrink-0 text-[var(--color-text-dim)]">
              {filterLabel}
            </span>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.slug;

                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => onSelectCategory(cat.slug)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200",
                      isActive
                        ? "text-[var(--color-foreground)]"
                        : "text-[var(--color-text-dim)] hover:text-[var(--color-text-secondary)]"
                    )}
                  >
                    {isActive && !reduce && (
                      <motion.span
                        layoutId="knowledge-category-pill-horizontal"
                        className="absolute inset-0 -z-10 rounded-full bg-[var(--color-accent)]"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    )}
                    {isActive && reduce && (
                      <span className="absolute inset-0 -z-10 rounded-full bg-[var(--color-accent)]" />
                    )}
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
