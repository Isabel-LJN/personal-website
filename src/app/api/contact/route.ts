import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { isDbAvailable } from "@/lib/db-availability";
import { deliverContactEmail, parseContactInput } from "@/lib/contact";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = parseContactInput(
    (payload ?? {}) as {
      name?: unknown;
      email?: unknown;
      company?: unknown;
      subject?: unknown;
      message?: unknown;
    }
  );

  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const databaseUrl = process.env.DATABASE_URL ?? "";
  const skipLocalDbOnVercel =
    Boolean(process.env.VERCEL) && /localhost|127\.0\.0\.1/.test(databaseUrl);

  let saved = false;
  if (!skipLocalDbOnVercel && (await isDbAvailable())) {
    try {
      await prisma.contactSubmission.create({
        data: {
          name: parsed.data.name,
          email: parsed.data.email,
          company: parsed.data.company || null,
          subject: parsed.data.subject,
          message: parsed.data.message,
        },
      });
      saved = true;
    } catch (error) {
      console.error("[contact] failed to save submission:", error);
    }
  }

  let delivered = false;
  try {
    delivered = await deliverContactEmail(
      parsed.data,
      request.headers.get("origin")
    );
  } catch (error) {
    console.error("[contact] failed to deliver email:", error);
  }

  if (!saved && !delivered) {
    return NextResponse.json(
      { error: "Contact service unavailable" },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true, saved, delivered });
}
