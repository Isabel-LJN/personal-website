import { cache } from "react";
import { unstable_cache } from "next/cache";
import { getDictionary } from "@/i18n/get-dictionary";
import { getAllKnowledgeArticles } from "@/lib/knowledge-data";
import { localizedPath, type Locale } from "@/i18n/config";
import type { SearchIndexItem } from "@/lib/search";

function workHref(locale: Locale, slug: string): string {
  if (slug === "quickcopy") {
    return localizedPath(locale, `/works/${slug}`);
  }
  return localizedPath(locale, "/works");
}

export async function buildSearchIndex(locale: Locale): Promise<SearchIndexItem[]> {
  const dict = await getDictionary(locale);

  const workItems: SearchIndexItem[] = dict.home.projects.items.map(
    (project) => ({
      id: `work-${project.slug}`,
      kind: "work" as const,
      title: project.title,
      excerpt: project.description,
      href: workHref(locale, project.slug),
      tags: project.tags,
      categoryLabel: dict.common.work,
    })
  );

  const knowledgeItems: SearchIndexItem[] = (
    await getAllKnowledgeArticles(locale)
  ).map(({ category, article }) => ({
    id: `knowledge-${category.slug}-${article.slug}`,
    kind: "knowledge" as const,
    title: article.title,
    excerpt: article.excerpt,
    href: `${localizedPath(locale, "/knowledge")}?category=${category.slug}&article=${article.slug}`,
    tags: [category.label],
    categoryLabel: category.label,
  }));

  return [...workItems, ...knowledgeItems];
}

export const getSearchIndex = cache(async (locale: Locale) => {
  if (process.env.NODE_ENV === "development") {
    return buildSearchIndex(locale);
  }
  return unstable_cache(
    () => buildSearchIndex(locale),
    ["search-index", locale, "2025-07-09"],
    { revalidate: 300, tags: ["search", "knowledge", "2025-07-09"] }
  )();
});
