import { NextResponse } from "next/server";
import { parseContactInput } from "@/lib/contact";
import { saveContact } from "@/lib/contact-store";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const body = (payload ?? {}) as {
    name?: unknown;
    email?: unknown;
    company?: unknown;
    subject?: unknown;
    message?: unknown;
    website?: unknown;
  };

  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true, saved: true });
  }

  const parsed = parseContactInput(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const saved = await saveContact(parsed.data);
    return NextResponse.json({ ok: true, saved: true, id: saved.id });
  } catch (error) {
    console.error("[contact] failed to save submission:", error);
    return NextResponse.json(
      { error: "Contact storage unavailable" },
      { status: 503 }
    );
  }
}
