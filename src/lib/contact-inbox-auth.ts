import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const INBOX_COOKIE = "contact_inbox";

function inboxPassword() {
  return process.env.CONTACT_INBOX_PASSWORD?.trim() ?? "";
}

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

export function inboxSessionValue() {
  const password = inboxPassword();
  if (!password) return "";
  return createHash("sha256").update(`contact-inbox:${password}`).digest("hex");
}

export function passwordMatches(input: string) {
  const password = inboxPassword();
  if (!password) return false;
  return timingSafeEqual(digest(input), digest(password));
}

export function inboxConfigured() {
  return Boolean(inboxPassword());
}

export async function isInboxAuthorized() {
  const expected = inboxSessionValue();
  if (!expected) return false;
  const jar = await cookies();
  const current = jar.get(INBOX_COOKIE)?.value ?? "";
  if (!current || current.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(current), Buffer.from(expected));
}
