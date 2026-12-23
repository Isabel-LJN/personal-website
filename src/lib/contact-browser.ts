type BrowserContact = {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
};

const CONTACT_TO_EMAIL = "15171181332@163.com";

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