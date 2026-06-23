"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { localizedPath } from "@/i18n/config";
import { useLocale } from "@/i18n/locale-context";
import type { KnowledgeCategoryMeta } from "@/i18n/knowledge-content";
import type { KnowledgeCategorySlug } from "@/lib/knowledge";
import { defaultKnowledgeArticle } from "@/lib/knowledge";

interface KnowledgeCategoryNavProps {
  categories: KnowledgeCategoryMeta[];
  filterLabel: string;
  pageLabel?: string;
  className?: string;
}

export function KnowledgeCategoryNav({
  categories,
  filterLabel,
  pageLabel,
  className,
}: KnowledgeCategoryNavProps) {
  const { locale } = useLocale();
  const searchParams = useSearchParams();
  const reduce = useReducedMotion();

  const active =
    (searchParams.get("category") as KnowledgeCategorySlug | null) ??
    categories[0]?.slug;

  return (
    <nav
      className={cn("knowledge-category-nav knowledge-category-panel", className)}
      aria-label={filterLabel}
    >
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
            const isActive = active === cat.slug;
            const firstArticle = defaultKnowledgeArticle(cat.slug);
            const href = `${localizedPath(locale, "/knowledge")}?category=${cat.slug}&article=${firstArticle}`;

            return (
              <Link
                key={cat.slug}
                href={href}
                scroll={false}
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
                    layoutId="knowledge-category-pill"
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
              </Link>
            );
          })}
          </div>
        </div>
      </div>
    </nav>
  );
}
