import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Payload = { name?: unknown; email?: unknown; message?: unknown; website?: unknown };

/**
 * Contact endpoint used when NEXT_PUBLIC_CONTACT_MODE=api.
 * Forwards the message to CONTACT_WEBHOOK_URL (e.g. a Zapier/Make/Formspree/Resend
 * endpoint) when set. Without it, the message is logged server-side only.
 */
export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot filled: pretend success so bots don't learn to adapt.
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ error: "Please provide a valid name." }, { status: 422 });
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 422 });
  }
  if (message.length < 10 || message.length > 2000) {
    return NextResponse.json({ error: "Message must be between 10 and 2000 characters." }, { status: 422 });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    console.info("[contact] CONTACT_WEBHOOK_URL not set; message not forwarded.", { name, email });
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        message,
        source: "portfolio",
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded with ${res.status}`);
    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[contact] forwarding failed", err);
    return NextResponse.json(
      { error: "Couldn't send your message right now. Please email me directly." },
      { status: 502 },
    );
  }
}
