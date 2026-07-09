"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { KnowledgeContent } from "@/i18n/knowledge-content";
import { localizedPath, type Locale } from "@/i18n/config";
import {
  knowledgeCategorySlugs,
  resolveKnowledgeCategorySlug,
  resolveKnowledgeArticleSlug,
  type KnowledgeCategorySlug,
} from "@/lib/knowledge";

export interface KnowledgeSelection {
  category: KnowledgeCategorySlug;
  article: string;
}

function readSelection(
  searchParams: URLSearchParams,
  content: KnowledgeContent
): KnowledgeSelection {
  const category =
    resolveKnowledgeCategorySlug(searchParams.get("category")) ??
    knowledgeCategorySlugs[0];

  const article =
    resolveKnowledgeArticleSlug(category, searchParams.get("article")) ??
    content.articles[category]?.[0]?.slug ??
    "";

  return { category, article };
}

function buildKnowledgeHref(
  locale: Locale,
  selection: KnowledgeSelection
): string {
  return `${localizedPath(locale, "/knowledge")}?category=${selection.category}&article=${selection.article}`;
}

export function useKnowledgeSelection(locale: Locale, content: KnowledgeContent) {
  const searchParams = useSearchParams();

  const [selection, setSelection] = useState<KnowledgeSelection>(() =>
    readSelection(searchParams, content)
  );

  useEffect(() => {
    const onPopState = () => {
      setSelection(
        readSelection(new URLSearchParams(window.location.search), content)
      );
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [content]);

  const navigate = useCallback(
    (next: KnowledgeSelection) => {
      setSelection(next);
      const href = buildKnowledgeHref(locale, next);
      window.history.replaceState(window.history.state, "", href);
    },
    [locale]
  );

  const navigateCategory = useCallback(
    (category: KnowledgeCategorySlug) => {
      const firstArticle = content.articles[category]?.[0]?.slug;
      if (!firstArticle) return;
      navigate({ category, article: firstArticle });
    },
    [content.articles, navigate]
  );

  const navigateArticle = useCallback(
    (category: KnowledgeCategorySlug, article: string) => {
      navigate({ category, article });
    },
    [navigate]
  );

  return { selection, navigateCategory, navigateArticle };
}
