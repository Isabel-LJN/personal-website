import { ContactHero } from "@/components/contact/ContactHero";
import { ContactAside } from "@/components/contact/ContactAside";
import { ContactForm } from "@/components/shared/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  createMetadata,
  createBreadcrumbJsonLd,
  buildSiteConfig,
} from "@/lib/seo";
import { getDictionary } from "@/i18n/get-dictionary";
import { localizedPath, type LocaleParams } from "@/i18n/config";
import { isValidLocale } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) return {};
  const dict = await getDictionary(localeParam);
  return createMetadata({
    locale: localeParam,
    siteName: dict.meta.siteName,
    title: dict.contact.metaTitle,
    description: dict.contact.metaDescription,
    path: "/contact",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<LocaleParams>;
}) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) throw new Error("Invalid locale");
  const dict = await getDictionary(localeParam);
  const site = buildSiteConfig(dict.meta);

  return (
    <>
      <JsonLd
        data={createBreadcrumbJsonLd([
          {
            name: dict.meta.siteName,
            url: `${site.url}${localizedPath(localeParam, "/")}`,
          },
          {
            name: dict.contact.subtitle,
            url: `${site.url}${localizedPath(localeParam, "/contact")}`,
          },
        ])}
      />

      <section className="pt-8 pb-24 sm:pt-10 lg:pb-32">
        <div className="editorial-container">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12 xl:gap-16">
            <div className="flex flex-col gap-8 lg:sticky lg:top-28">
              <ContactHero dict={dict} />
              <ContactAside dict={dict} />
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 shadow-[0_8px_32px_rgba(0,0,0,0.04)] backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-[var(--color-border)] px-6 py-4 sm:px-8 lg:px-10">
                <p className="text-base font-semibold tracking-tight text-black">
                  {dict.contact.aside.formTitle}
                </p>
                <span
                  className="size-2 rounded-full bg-[var(--color-accent)]"
                  aria-hidden
                />
              </div>
              <div className="p-6 sm:p-8 lg:p-10">
                <ContactForm labels={dict.contact.form} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
