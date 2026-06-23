"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { KnowledgeCategoryNav } from "./KnowledgeCategoryNav";
import { KnowledgeSidebar } from "./KnowledgeSidebar";
import { KnowledgeArticlePanel } from "./KnowledgeArticlePanel";
import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/config";
import { getKnowledgeContent } from "@/i18n/knowledge-content";
import {
  knowledgeCategorySlugs,
  resolveKnowledgeCategorySlug,
  resolveKnowledgeArticleSlug,
  defaultKnowledgeArticle,
} from "@/lib/knowledge";

interface KnowledgeShellProps {
  locale: Locale;
  dict: Dictionary;
}

function KnowledgeShellInner({ locale, dict }: KnowledgeShellProps) {
  const searchParams = useSearchParams();
  const content = getKnowledgeContent(locale);

  const categorySlug =
    resolveKnowledgeCategorySlug(searchParams.get("category")) ??
    knowledgeCategorySlugs[0];

  const articleSlug =
    resolveKnowledgeArticleSlug(categorySlug, searchParams.get("article")) ??
    defaultKnowledgeArticle(categorySlug);

  const categoryMeta =
    content.categories.find((c) => c.slug === categorySlug) ??
    content.categories[0];

  const articles = content.articles[categorySlug] ?? [];
  const article =
    articles.find((a) => a.slug === articleSlug) ?? articles[0];

  if (!article || !categoryMeta) {
    return (
      <p className="aw-body text-[var(--color-text-dim)]">
        {dict.knowledge.empty}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <div className="knowledge-category-sticky knowledge-category-sticky--page-top">
        <KnowledgeCategoryNav
          categories={content.categories}
          filterLabel={dict.knowledge.topicsLabel}
          pageLabel={dict.knowledge.subtitle}
        />
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[minmax(0,320px)_minmax(0,1fr)] xl:gap-12">
        <KnowledgeSidebar
          category={categoryMeta}
          articles={articles}
          navLabel={dict.knowledge.navLabel}
          indexLabel={dict.knowledge.indexLabel}
          className="lg:sticky lg:top-[5.75rem] lg:max-h-[calc(100vh-7rem)] lg:self-start"
        />

        <KnowledgeArticlePanel
          article={article}
          readMinutesLabel={dict.knowledge.readMinutes}
          takeawayLabel={dict.knowledge.takeawayLabel}
        />
      </div>
    </div>
  );
}

export function KnowledgeShell({ locale, dict }: KnowledgeShellProps) {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col gap-6">
          <div className="h-14 animate-pulse rounded-2xl bg-[var(--color-surface)]/60" />
          <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
            <div className="h-96 animate-pulse rounded-2xl bg-[var(--color-surface)]/60" />
            <div className="h-[32rem] animate-pulse rounded-2xl bg-[var(--color-surface)]/60" />
          </div>
        </div>
      }
    >
      <KnowledgeShellInner locale={locale} dict={dict} />
    </Suspense>
  );
}
