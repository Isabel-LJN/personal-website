const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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