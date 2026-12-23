import { ContactInbox } from "@/components/contact/ContactInbox";
import { isValidLocale, type LocaleParams } from "@/i18n/config";

export const metadata = {
  title: "Inbox",
  robots: { index: false, follow: false },
};

export default async function InboxPage({
  params,
}: {
  params: Promise<LocaleParams>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) return null;
  return <ContactInbox locale={locale === "en" ? "en" : "zh"} />;
}
