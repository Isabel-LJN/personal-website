const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const DEFAULT_CONTACT_TO_EMAIL = "15171181332@163.com";

export type ContactInput = {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
};

export function parseContactInput(payload: {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  subject?: unknown;
  message?: unknown;
}): { ok: true; data: ContactInput } | { ok: false; error: string } {
  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const company =
    typeof payload.company === "string" ? payload.company.trim() : "";
  const subject =
    typeof payload.subject === "string" ? payload.subject.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";

  if (!name || !email || !subject || !message) {
    return { ok: false, error: "Missing required fields" };
  }

  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "Invalid email" };
  }

  if (
    name.length > 120 ||
    email.length > 200 ||
    company.length > 160 ||
    subject.length > 200 ||
    message.length > 5000
  ) {
    return { ok: false, error: "Field too long" };
  }

  return {
    ok: true,
    data: { name, email, company, subject, message },
  };
}

export function getContactRecipient(): string {
  const fromEnv = process.env.CONTACT_TO_EMAIL?.trim();
  return fromEnv || DEFAULT_CONTACT_TO_EMAIL;
}

// FormSubmit activates each Origin separately. This one has already been activated.
const ACTIVATED_FORMSUBMIT_ORIGIN = "http://localhost:3000";

async function postToFormSubmit(
  data: ContactInput,
  origin: string
): Promise<{ ok: boolean; needsActivation: boolean }> {
  const to = getContactRecipient();

  const response = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(to)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: origin,
        Referer: `${origin}/contact`,
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        company: data.company || "—",
        subject: data.subject,
        message: data.message,
        _subject: `[个人网站留言] ${data.subject}`,
        _template: "table",
        _captcha: "false",
        _replyto: data.email,
      }),
    }
  );

  if (!response.ok) return { ok: false, needsActivation: false };

  try {
    const result = (await response.json()) as {
      success?: string | boolean;
      message?: string;
    };
    if (result.success === true || result.success === "true") {
      return { ok: true, needsActivation: false };
    }
    if (result.message) {
      console.error(`[contact] formsubmit (${origin}):`, result.message);
    }
    return {
      ok: false,
      needsActivation: /activation/i.test(result.message ?? ""),
    };
  } catch {
    return { ok: false, needsActivation: false };
  }
}

export async function deliverContactEmail(
  data: ContactInput,
  requestOrigin?: string | null
): Promise<boolean> {
  const siteUrl =
    requestOrigin?.replace(/\/$/, "") ||
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    ACTIVATED_FORMSUBMIT_ORIGIN;

  const first = await postToFormSubmit(data, siteUrl);
  if (first.ok) return true;

  if (first.needsActivation && siteUrl !== ACTIVATED_FORMSUBMIT_ORIGIN) {
    const fallback = await postToFormSubmit(data, ACTIVATED_FORMSUBMIT_ORIGIN);
    return fallback.ok;
  }

  return false;
}
