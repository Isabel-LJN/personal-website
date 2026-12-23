type BrowserContact = {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
};

export const CONTACT_TO_EMAIL = "15171181332@163.com";

export function buildContactPlainText(data: BrowserContact): string {
  return [
    `收件人：${CONTACT_TO_EMAIL}`,
    `主题：[个人网站留言] ${data.subject.trim()}`,
    `姓名：${data.name.trim()}`,
    `邮箱：${data.email.trim()}`,
    `公司：${data.company.trim() || "—"}`,
    "",
    data.message.trim(),
  ].join("\n");
}

export function buildContactMailto(data: BrowserContact): string {
  const lines = [
    `姓名：${data.name.trim()}`,
    `邮箱：${data.email.trim()}`,
    `公司：${data.company.trim() || "—"}`,
    "",
    data.message.trim(),
  ];
  const params = new URLSearchParams({
    subject: `[个人网站留言] ${data.subject.trim()}`,
    body: lines.join("\n"),
  });
  return `mailto:${CONTACT_TO_EMAIL}?${params.toString().replace(/\+/g, "%20")}`;
}

export async function deliverContactFromBrowser(
  data: BrowserContact
): Promise<boolean> {
  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_TO_EMAIL)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          company: data.company.trim() || "—",
          subject: data.subject.trim(),
          message: data.message.trim(),
          _subject: `[个人网站留言] ${data.subject.trim()}`,
          _template: "table",
          _captcha: "false",
          _replyto: data.email.trim(),
        }),
      }
    );

    if (!response.ok) return false;

    const result = (await response.json()) as {
      success?: string | boolean;
    };
    return result.success === true || result.success === "true";
  } catch {
    return false;
  }
}