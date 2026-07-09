import { NextRequest, NextResponse } from "next/server";
import { getSearchIndex } from "@/lib/build-search-index";
import { defaultLocale, isValidLocale } from "@/i18n/config";

export async function GET(request: NextRequest) {
  const localeParam = request.nextUrl.searchParams.get("locale") ?? defaultLocale;
  const locale = isValidLocale(localeParam) ? localeParam : defaultLocale;

  try {
    const items = await getSearchIndex(locale);
    return NextResponse.json(
      { items },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch {
    return NextResponse.json({ items: [] }, { status: 500 });
  }
}
