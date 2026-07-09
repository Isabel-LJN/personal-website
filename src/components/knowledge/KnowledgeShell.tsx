"use client";

import { Suspense, useEffect, useMemo } from "react";
import { KnowledgeCategoryNav } from "./KnowledgeCategoryNav";
import { KnowledgeDocSidebar } from "./KnowledgeDocSidebar";
import { KnowledgeDocAside } from "./KnowledgeDocAside";
import { KnowledgeArticlePanel } from "./KnowledgeArticlePanel";
import type { Dictionary } from "@/i18n/types";
import type { KnowledgeContent } from "@/i18n/knowledge-content";
import { useLocale } from "@/i18n/locale-context";
import { useKnowledgeSelection } from "@/hooks/useKnowledgeSelection";
import { slugifyHeading } from "@/lib/slugify-heading";

interface KnowledgeShellProps {
  content: KnowledgeContent;
  dict: Dictionary;
}

function KnowledgeShellInner({ content, dict }: KnowledgeShellProps) {
  const { locale } = useLocale();
  const { selection, navigateCategory, navigateArticle } = useKnowledgeSelection(
    locale,
    content
  );

  const categoryMeta = content.categories.find(
    (c) => c.slug === selection.category
  );
  const articles = content.articles[selection.category] ?? [];
  const article = articles.find((a) => a.slug === selection.article) ?? articles[0];

  const sectionAnchors = useMemo(
    () =>
      article?.sections.map((section) => ({
        id: slugifyHeading(section.heading),
        heading: section.heading,
      })) ?? [],
    [article]
  );

  useEffect(() => {
    if (!article) return;
    document.title = `${article.title} · ${dict.knowledge.metaTitle}`;
  }, [article, dict.knowledge.metaTitle]);

  if (!article || !categoryMeta) {
    return (
      <p className="aw-body text-[var(--color-text-dim)]">
        {dict.knowledge.empty}
      </p>
    );
  }

  const categoryNavProps = {
    categories: content.categories,
    activeCategory: selection.category,
    filterLabel: dict.knowledge.topicsLabel,
    onSelectCategory: navigateCategory,
  };

  const docSidebarProps = {
    categories: content.categories,
    articlesByCategory: content.articles,
    activeCategory: selection.category,
    activeArticle: selection.article,
    navLabel: dict.knowledge.navLabel,
    onSelectArticle: navigateArticle,
  };

  return (
    <div className="knowledge-doc">
      <KnowledgeCategoryNav
        {...categoryNavProps}
        layout="horizontal"
        className="mb-4 lg:hidden"
      />

      <KnowledgeDocSidebar
        {...docSidebarProps}
        categories={[categoryMeta]}
        articlesByCategory={{ [selection.category]: articles }}
        className="knowledge-doc-sidebar knowledge-doc-sidebar--compact mb-6 lg:hidden"
      />

      <KnowledgeDocSidebar
        {...docSidebarProps}
        className="hidden lg:block"
      />

      <div className="knowledge-doc-main">
          <KnowledgeArticlePanel
            key={article.slug}
            article={article}
            readMinutesLabel={dict.knowledge.readMinutes}
            takeawayLabel={dict.knowledge.takeawayLabel}
            onArticleLink={navigateArticle}
          />
      </div>

      <KnowledgeDocAside
        sections={sectionAnchors}
        onThisPageLabel={dict.knowledge.onThisPageLabel}
        className="hidden xl:block"
      />
    </div>
  );
}

export function KnowledgeShell({ content, dict }: KnowledgeShellProps) {
  return (
    <Suspense fallback={null}>
      <KnowledgeShellInner content={content} dict={dict} />
    </Suspense>
  );
}
