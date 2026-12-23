import { NextResponse } from "next/server";
import { listContacts } from "@/lib/contact-store";
import {
  INBOX_COOKIE,
  inboxConfigured,
  inboxSessionValue,
  isInboxAuthorized,
  passwordMatches,
} from "@/lib/contact-inbox-auth";

export const runtime = "nodejs";

export async function GET() {
  if (!(await isInboxAuthorized())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const messages = await listContacts();
    return NextResponse.json({ ok: true, messages });
  } catch (error) {
    console.error("[contact] failed to list submissions:", error);
    return NextResponse.json(
      { error: "Contact storage unavailable" },
      { status: 503 }
    );
  }
}

export async function POST(request: Request) {
  if (!inboxConfigured()) {
    return NextResponse.json({ error: "Inbox is not configured" }, { status: 503 });
  }

  let password = "";
  try {
    const body = (await request.json()) as { password?: unknown };
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!passwordMatches(password)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(INBOX_COOKIE, inboxSessionValue(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(INBOX_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
