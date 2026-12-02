import { NextResponse } from "next/server";
import { validateContact } from "@/app/sections/contactValidation";

const TO = process.env.CONTACT_TO_EMAIL ?? "okulevycholha@gmail.com";

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("contact: RESEND_API_KEY is not set");
    return NextResponse.json({ error: "not-configured" }, { status: 500 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "bad-request" }, { status: 400 });
  }

  // Пастка для ботів: людина це поле не бачить і не заповнює.
  if (clean(payload.ref_code)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(payload.name);
  const email = clean(payload.email);
  const message = clean(payload.message);
  const errors = validateContact({ name, email, message });
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "invalid", errors }, { status: 400 });
  }

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to: [TO],
        reply_to: email,
        subject: `Message from ${name} via portfolio`,
        text: `${message}\n\n— ${name} (${email})`,
      }),
    });
  } catch (error) {
    console.error("contact: request to Resend failed", error);
    return NextResponse.json({ error: "send-failed" }, { status: 502 });
  }

  if (!response.ok) {
    console.error("contact: Resend responded", response.status, await response.text().catch(() => ""));
    return NextResponse.json({ error: "send-failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
