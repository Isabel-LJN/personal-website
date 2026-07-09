import { redirect } from "next/navigation";
import { localizedPath, type LocaleParams } from "@/i18n/config";
import { isValidLocale } from "@/i18n/config";
import { defaultKnowledgeArticle } from "@/lib/knowledge";

export default async function BlogRedirectPage({
  params,
}: {
  params: Promise<LocaleParams>;
}) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) throw new Error("Invalid locale");

  redirect(
    `${localizedPath(localeParam, "/knowledge")}?category=product&article=${defaultKnowledgeArticle("product")}`
  );
}
