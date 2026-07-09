import { Suspense } from "react";
import { redirect } from "next/navigation";
import { KnowledgeShell } from "@/components/knowledge/KnowledgeShell";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  createMetadata,
  createBreadcrumbJsonLd,
  buildSiteConfig,
} from "@/lib/seo";
import { getDictionary } from "@/i18n/get-dictionary";
import { getKnowledgeContent } from "@/lib/knowledge-data";
import { localizedPath, type LocaleParams } from "@/i18n/config";
import { isValidLocale } from "@/i18n/config";
import {
  knowledgeCategorySlugs,
  resolveKnowledgeCategorySlug,
  resolveKnowledgeArticleSlug,
  defaultKnowledgeArticle,
} from "@/lib/knowledge";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<LocaleParams>;
  searchParams: Promise<{ category?: string; article?: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) return {};
  const { category, article } = await searchParams;
  const [dict, content] = await Promise.all([
    getDictionary(localeParam),
    getKnowledgeContent(localeParam),
  ]);

  const categorySlug =
    resolveKnowledgeCategorySlug(category) ?? knowledgeCategorySlugs[0];
  const articleSlug =
    resolveKnowledgeArticleSlug(categorySlug, article) ??
    defaultKnowledgeArticle(categorySlug);

  const activeArticle = content.articles[categorySlug].find(
    (a) => a.slug === articleSlug
  );

  return createMetadata({
    locale: localeParam,
    siteName: dict.meta.siteName,
    title: activeArticle
      ? `${activeArticle.title} · ${dict.knowledge.metaTitle}`
      : dict.knowledge.metaTitle,
    description: activeArticle?.excerpt ?? dict.knowledge.metaDescription,
    path: `/knowledge?category=${categorySlug}&article=${articleSlug}`,
  });
}

export default async function KnowledgePage({
  params,
  searchParams,
}: {
  params: Promise<LocaleParams>;
  searchParams: Promise<{ category?: string; article?: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) throw new Error("Invalid locale");

  const { category, article } = await searchParams;
  const categorySlug = resolveKnowledgeCategorySlug(category);
  const [dict, content] = await Promise.all([
    getDictionary(localeParam),
    getKnowledgeContent(localeParam),
  ]);
  const site = buildSiteConfig(dict.meta);

  if (!categorySlug) {
    const first = knowledgeCategorySlugs[0];
    const firstArticle = defaultKnowledgeArticle(first);
    redirect(
      `${localizedPath(localeParam, "/knowledge")}?category=${first}&article=${firstArticle}`
    );
  }

  if (!resolveKnowledgeArticleSlug(categorySlug, article)) {
    redirect(
      `${localizedPath(localeParam, "/knowledge")}?category=${categorySlug}&article=${defaultKnowledgeArticle(categorySlug)}`
    );
  }

  return (
    <>
      <JsonLd
        data={createBreadcrumbJsonLd([
          {
            name: dict.meta.siteName,
            url: `${site.url}${localizedPath(localeParam, "/")}`,
          },
          {
            name: dict.knowledge.subtitle,
            url: `${site.url}${localizedPath(localeParam, "/knowledge")}`,
          },
        ])}
      />

      <section className="knowledge-page pt-4 pb-24 sm:pt-6 lg:pb-32">
        <div className="editorial-container">
          <Suspense fallback={<div className="h-[28rem] animate-pulse rounded-2xl bg-[var(--color-surface)]/50" />}>
            <KnowledgeShell content={content} dict={dict} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
