"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type {
  KnowledgeCategoryMeta,
  KnowledgeArticle,
} from "@/i18n/knowledge-content";
import type { KnowledgeCategorySlug } from "@/lib/knowledge";

interface KnowledgeDocSidebarProps {
  categories: KnowledgeCategoryMeta[];
  articlesByCategory: Partial<
    Record<KnowledgeCategorySlug, KnowledgeArticle[]>
  >;
  activeCategory: KnowledgeCategorySlug;
  activeArticle: string;
  navLabel: string;
  className?: string;
  onSelectArticle: (category: KnowledgeCategorySlug, articleSlug: string) => void;
}

export function KnowledgeDocSidebar({
  categories,
  articlesByCategory,
  activeCategory,
  activeArticle,
  navLabel,
  className,
  onSelectArticle,
}: KnowledgeDocSidebarProps) {
  return (
    <aside className={cn("knowledge-doc-sidebar", className)} aria-label={navLabel}>
      <nav className="knowledge-doc-nav">
        {categories.map((category) => {
          const articles = articlesByCategory[category.slug] ?? [];
          const isGroupActive = activeCategory === category.slug;

          return (
            <div key={category.slug} className="knowledge-doc-group">
              <p
                className={cn(
                  "knowledge-doc-group-title",
                  isGroupActive && "knowledge-doc-group-title--active"
                )}
              >
                {category.label}
              </p>
              <ul className="knowledge-doc-links">
                {articles.map((article: KnowledgeArticle) => {
                  const isActive =
                    isGroupActive && activeArticle === article.slug;

                  return (
                    <li key={article.slug}>
                      <button
                        type="button"
                        onClick={() => onSelectArticle(category.slug, article.slug)}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "knowledge-doc-link",
                          isActive && "knowledge-doc-link--active"
                        )}
                        style={
                          isActive
                            ? ({ "--doc-accent": category.accent } as CSSProperties)
                            : undefined
                        }
                      >
                        {article.title}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
