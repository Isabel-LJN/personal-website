import { cache } from "react";
import { unstable_cache } from "next/cache";
import prisma from "@/lib/prisma";
import { isDbAvailable } from "@/lib/db-availability";
import type { Locale } from "@/i18n/config";
import {
  fallbackKnowledgeByLocale,
  type KnowledgeArticle,
  type KnowledgeCategoryMeta,
  type KnowledgeContent,
} from "@/i18n/knowledge-content";
import {
  knowledgeCategorySlugs,
  type KnowledgeCategorySlug,
} from "@/lib/knowledge";

type DbCategory = Awaited<
  ReturnType<typeof fetchKnowledgeCategoriesFromDb>
>[number];

async function fetchKnowledgeCategoriesFromDb() {
  return prisma.knowledgeCategory.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
    include: {
      i18n: true,
      articles: {
        where: { published: true },
        orderBy: { sortOrder: "asc" },
        include: {
          i18n: true,
          sections: {
            orderBy: { sortOrder: "asc" },
            include: { i18n: true },
          },
          callouts: {
            orderBy: { sortOrder: "asc" },
            include: { i18n: true },
          },
        },
      },
    },
  });
}

function pickLocaleText<T extends { locale: string }>(
  rows: T[],
  locale: Locale
): T | undefined {
  return rows.find((row) => row.locale === locale) ?? rows[0];
}

function mapCategory(
  category: DbCategory,
  locale: Locale
): KnowledgeCategoryMeta | null {
  const i18n = pickLocaleText(category.i18n, locale);
  if (!i18n) return null;

  const slug = category.slug as KnowledgeCategorySlug;
  if (!(knowledgeCategorySlugs as readonly string[]).includes(slug)) {
    return null;
  }

  return {
    slug,
    label: i18n.label,
    description: i18n.description,
    accent: category.accent,
  };
}

function mapArticle(
  article: DbCategory["articles"][number],
  locale: Locale
): KnowledgeArticle | null {
  const i18n = pickLocaleText(article.i18n, locale);
  if (!i18n) return null;

  const sections = article.sections
    .map((section) => {
      const sectionI18n = pickLocaleText(section.i18n, locale);
      if (!sectionI18n) return null;
      return {
        heading: sectionI18n.heading,
        body: sectionI18n.body,
      };
    })
    .filter((section): section is NonNullable<typeof section> => section != null);

  const callouts = article.callouts
    .map((callout) => {
      const calloutI18n = pickLocaleText(callout.i18n, locale);
      if (!calloutI18n) return null;
      return {
        id: callout.calloutKey,
        badge: calloutI18n.badge,
        title: calloutI18n.title,
        body: calloutI18n.body,
        accent: callout.accent,
      };
    })
    .filter((callout): callout is NonNullable<typeof callout> => callout != null);

  return {
    slug: article.slug,
    title: i18n.title,
    excerpt: i18n.excerpt,
    readMinutes: article.readMinutes,
    intro: i18n.intro,
    sections,
    callouts: callouts.length > 0 ? callouts : undefined,
    takeaway: i18n.takeaway,
  };
}

function mapDbToContent(
  rows: DbCategory[],
  locale: Locale
): KnowledgeContent | null {
  const categories = rows
    .map((row) => mapCategory(row, locale))
    .filter((cat): cat is KnowledgeCategoryMeta => cat != null)
    .sort(
      (a, b) =>
        knowledgeCategorySlugs.indexOf(a.slug) -
        knowledgeCategorySlugs.indexOf(b.slug)
    );

  if (categories.length === 0) return null;

  const articles = {} as Record<KnowledgeCategorySlug, KnowledgeArticle[]>;

  for (const slug of knowledgeCategorySlugs) {
    articles[slug] = [];
  }

  for (const row of rows) {
    const slug = row.slug as KnowledgeCategorySlug;
    if (!(knowledgeCategorySlugs as readonly string[]).includes(slug)) continue;

    articles[slug] = row.articles
      .map((article) => mapArticle(article, locale))
      .filter((article): article is KnowledgeArticle => article != null);
  }

  // Incomplete DB (e.g. old product/seo seeds) → caller falls back to static content.
  if (categories.length !== knowledgeCategorySlugs.length) {
    return null;
  }
  for (const slug of knowledgeCategorySlugs) {
    if (articles[slug].length === 0) return null;
  }

  return { categories, articles };
}

function getFallbackKnowledgeContent(locale: Locale): KnowledgeContent {
  return fallbackKnowledgeByLocale[locale];
}

async function loadKnowledgeFromDb(locale: Locale): Promise<KnowledgeContent> {
  const rows = await fetchKnowledgeCategoriesFromDb();
  const mapped = mapDbToContent(rows, locale);
  if (!mapped || mapped.categories.length === 0) {
    throw new Error("knowledge-empty");
  }
  return mapped;
}

/** Bump when knowledge schema/content changes to bust stale ISR cache. */
const KNOWLEDGE_CACHE_VERSION = "2026-03-12-explore-app-flow-split";

const getKnowledgeFromDbCached = unstable_cache(
  async (locale: Locale) => loadKnowledgeFromDb(locale),
  ["knowledge-content", KNOWLEDGE_CACHE_VERSION],
  { revalidate: 300, tags: ["knowledge", KNOWLEDGE_CACHE_VERSION] }
);

async function fetchKnowledgeContentFromDb(
  locale: Locale
): Promise<KnowledgeContent> {
  // Dev: always read fresh from DB — avoids stale unstable_cache during content edits.
  if (process.env.NODE_ENV === "development") {
    return loadKnowledgeFromDb(locale);
  }
  return getKnowledgeFromDbCached(locale);
}

async function resolveKnowledgeContent(locale: Locale): Promise<KnowledgeContent> {
  if (!(await isDbAvailable())) {
    return getFallbackKnowledgeContent(locale);
  }

  try {
    return await fetchKnowledgeContentFromDb(locale);
  } catch (error) {
    console.error("[knowledge] DB fetch failed, using fallback:", error);
    return getFallbackKnowledgeContent(locale);
  }
}

/** Server-side: PostgreSQL first, static fallback if DB unavailable. Cached per request + 5 min. */
export const getKnowledgeContent = cache(resolveKnowledgeContent);

export async function getKnowledgeArticle(
  locale: Locale,
  category: KnowledgeCategorySlug,
  articleSlug: string
): Promise<KnowledgeArticle | null> {
  const content = await getKnowledgeContent(locale);
  return content.articles[category].find((a) => a.slug === articleSlug) ?? null;
}

export async function getAllKnowledgeArticles(locale: Locale): Promise<
  {
    category: KnowledgeCategoryMeta;
    article: KnowledgeArticle;
  }[]
> {
  const content = await getKnowledgeContent(locale);
  return content.categories.flatMap((category) =>
    content.articles[category.slug].map((article) => ({
      category,
      article,
    }))
  );
}
