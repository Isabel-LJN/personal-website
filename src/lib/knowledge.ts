export const knowledgeCategorySlugs = ["product", "seo", "ai"] as const;

export type KnowledgeCategorySlug = (typeof knowledgeCategorySlugs)[number];

export const knowledgeArticlesByCategory: Record<
  KnowledgeCategorySlug,
  readonly string[]
> = {
  product: ["abc-sides", "saas", "prd"],
  seo: ["what-is-seo", "google-ranking", "why-seo", "seo-workflow"],
  ai: ["llm-and-agent", "rag"],
};

export type KnowledgeArticleSlug =
  | "abc-sides"
  | "saas"
  | "prd"
  | "what-is-seo"
  | "google-ranking"
  | "why-seo"
  | "seo-workflow"
  | "llm-and-agent"
  | "rag";

export function isKnowledgeCategorySlug(
  value: string | null | undefined
): value is KnowledgeCategorySlug {
  return (
    value != null &&
    (knowledgeCategorySlugs as readonly string[]).includes(value)
  );
}

export function isKnowledgeArticleSlug(
  category: KnowledgeCategorySlug,
  value: string | null | undefined
): value is KnowledgeArticleSlug {
  if (!value) return false;
  return (knowledgeArticlesByCategory[category] as readonly string[]).includes(
    value
  );
}

export function resolveKnowledgeCategorySlug(
  value: string | null | undefined
): KnowledgeCategorySlug | null {
  return isKnowledgeCategorySlug(value) ? value : null;
}

export function resolveKnowledgeArticleSlug(
  category: KnowledgeCategorySlug,
  value: string | null | undefined
): KnowledgeArticleSlug | null {
  return isKnowledgeArticleSlug(category, value) ? value : null;
}

export function defaultKnowledgeArticle(
  category: KnowledgeCategorySlug
): KnowledgeArticleSlug {
  return knowledgeArticlesByCategory[category][0] as KnowledgeArticleSlug;
}
