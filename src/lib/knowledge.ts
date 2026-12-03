export const knowledgeCategorySlugs = ["app", "ai", "life"] as const;

export type KnowledgeCategorySlug = (typeof knowledgeCategorySlugs)[number];

export const knowledgeArticlesByCategory: Record<
  KnowledgeCategorySlug,
  readonly string[]
> = {
  app: ["app-making", "prototype-design", "ui-design", "web-frontend"],
  ai: ["ai-tools", "vibe-coding", "ai-workflow"],
  life: ["living", "thinking", "feelings"],
};

export type KnowledgeArticleSlug =
  | "app-making"
  | "prototype-design"
  | "ui-design"
  | "web-frontend"
  | "ai-tools"
  | "vibe-coding"
  | "ai-workflow"
  | "living"
  | "thinking"
  | "feelings";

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
