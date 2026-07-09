import type { PrismaClient } from "@prisma/client";
import { fallbackKnowledgeByLocale } from "../src/i18n/knowledge-content";
import type { Locale } from "../src/i18n/config";

const locales: Locale[] = ["zh", "en"];

export async function seedKnowledge(prisma: PrismaClient) {
  console.log("📚 Seeding knowledge base...");

  await prisma.knowledgeArticleCalloutI18n.deleteMany();
  await prisma.knowledgeArticleCallout.deleteMany();
  await prisma.knowledgeArticleSectionI18n.deleteMany();
  await prisma.knowledgeArticleSection.deleteMany();
  await prisma.knowledgeArticleI18n.deleteMany();
  await prisma.knowledgeArticle.deleteMany();
  await prisma.knowledgeCategoryI18n.deleteMany();
  await prisma.knowledgeCategory.deleteMany();

  const zhContent = fallbackKnowledgeByLocale.zh;

  for (let categoryIndex = 0; categoryIndex < zhContent.categories.length; categoryIndex++) {
    const categoryMeta = zhContent.categories[categoryIndex];
    const articles = zhContent.articles[categoryMeta.slug];

    const category = await prisma.knowledgeCategory.create({
      data: {
        slug: categoryMeta.slug,
        accent: categoryMeta.accent,
        sortOrder: categoryIndex,
        published: true,
        i18n: {
          create: locales.map((locale) => {
            const meta = fallbackKnowledgeByLocale[locale].categories.find(
              (c) => c.slug === categoryMeta.slug
            )!;
            return {
              locale,
              label: meta.label,
              description: meta.description,
            };
          }),
        },
      },
    });

    for (let articleIndex = 0; articleIndex < articles.length; articleIndex++) {
      const articleMeta = articles[articleIndex];

      const article = await prisma.knowledgeArticle.create({
        data: {
          categoryId: category.id,
          slug: articleMeta.slug,
          readMinutes: articleMeta.readMinutes,
          sortOrder: articleIndex,
          published: true,
          i18n: {
            create: locales.map((locale) => {
              const localized = fallbackKnowledgeByLocale[locale].articles[
                categoryMeta.slug
              ].find((a) => a.slug === articleMeta.slug)!;
              return {
                locale,
                title: localized.title,
                excerpt: localized.excerpt,
                intro: localized.intro,
                takeaway: localized.takeaway,
              };
            }),
          },
        },
      });

      for (
        let sectionIndex = 0;
        sectionIndex < articleMeta.sections.length;
        sectionIndex++
      ) {
        const sectionMeta = articleMeta.sections[sectionIndex];

        await prisma.knowledgeArticleSection.create({
          data: {
            articleId: article.id,
            sortOrder: sectionIndex,
            i18n: {
              create: locales.map((locale) => {
                const localized = fallbackKnowledgeByLocale[locale].articles[
                  categoryMeta.slug
                ].find((a) => a.slug === articleMeta.slug)!;
                const section = localized.sections[sectionIndex];
                return {
                  locale,
                  heading: section.heading,
                  body: section.body,
                };
              }),
            },
          },
        });
      }

      if (articleMeta.callouts?.length) {
        for (
          let calloutIndex = 0;
          calloutIndex < articleMeta.callouts.length;
          calloutIndex++
        ) {
          const calloutMeta = articleMeta.callouts[calloutIndex];

          await prisma.knowledgeArticleCallout.create({
            data: {
              articleId: article.id,
              calloutKey: calloutMeta.id,
              accent: calloutMeta.accent,
              sortOrder: calloutIndex,
              i18n: {
                create: locales.map((locale) => {
                  const localized = fallbackKnowledgeByLocale[locale].articles[
                    categoryMeta.slug
                  ].find((a) => a.slug === articleMeta.slug)!;
                  const callout = localized.callouts?.find(
                    (c) => c.id === calloutMeta.id
                  )!;
                  return {
                    locale,
                    badge: callout.badge,
                    title: callout.title,
                    body: callout.body,
                  };
                }),
              },
            },
          });
        }
      }
    }
  }

  console.log("✅ Knowledge base seeded");
}
