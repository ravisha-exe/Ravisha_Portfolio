import { NextResponse } from "next/server";

type RateEntry = {
  count: number;
  resetAt: number;
};

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MIN_ELAPSED_MS = 1500;
const rateBuckets = new Map<string, RateEntry>();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const current = rateBuckets.get(key);

  if (!current || now > current.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (current.count >= RATE_LIMIT_MAX) {
    return true;
  }

  current.count += 1;
  return false;
}

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
  startedAt?: unknown;
};

function sanitizeLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      { error: "Too many messages sent recently. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request format. Please check your details and try again." },
      { status: 400 },
    );
  }

  // Honeypot spam protection
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { error: "Submission rejected by spam protection." },
      { status: 400 },
    );
  }

  // Timing-based bot check
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  if (startedAt > 0 && Date.now() - startedAt < MIN_ELAPSED_MS) {
    return NextResponse.json(
      { error: "Please take a moment before submitting the form." },
      { status: 400 },
    );
  }

  const name = typeof body.name === "string" ? sanitizeLine(body.name) : "";
  const email = typeof body.email === "string" ? sanitizeLine(body.email) : "";
  const subject = typeof body.subject === "string" ? sanitizeLine(body.subject) : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = "Please enter your name (2–100 characters).";
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 180) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (subject.length > 140) {
    fieldErrors.subject = "Subject must be 140 characters or fewer.";
  }
  if (message.length < 15 || message.length > 3000) {
    fieldErrors.message = "Please write a message between 15 and 3000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Please fix the highlighted fields.", fieldErrors },
      { status: 400 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.CONTACT_TO_EMAIL || "ravisha0610@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  // Honest handling: never pretend a message was delivered if no email provider is configured.
  if (!resendApiKey) {
    return NextResponse.json(
      {
        error:
          "Direct form delivery is not configured on this server yet. Please reach out directly via email, LinkedIn, or WhatsApp — none of your message was lost.",
        code: "EMAIL_PROVIDER_NOT_CONFIGURED",
      },
      { status: 503 },
    );
  }

  const emailSubject = subject
    ? `[Portfolio] ${subject}`
    : `[Portfolio] New inquiry from ${name}`;

  try {
    const providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        reply_to: email,
        subject: emailSubject,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "General inquiry"}\n\n${message}`,
      }),
    });

    if (!providerResponse.ok) {
      return NextResponse.json(
        {
          error:
            "The email service could not deliver your message right now. Please try email or WhatsApp instead.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you — your message has been sent to Ravisha.",
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "A network error occurred while sending your message. Please try again or use email/WhatsApp directly.",
      },
      { status: 502 },
    );
  }
}
