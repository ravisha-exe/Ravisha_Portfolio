import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const DEFAULT_MESSAGE =
  "Hi Ravisha, I visited your portfolio and would love to connect.";

function resolveWhatsAppDigits(): string | null {
  // Prefer server-side environment variable so personal contact details stay out of client bundles.
  const configured = process.env.WHATSAPP_NUMBER;
  if (configured) {
    const cleaned = configured.replace(/\D/g, "");
    if (cleaned.length >= 10 && cleaned.length <= 15) {
      return cleaned;
    }
  }

  // Fallback kept strictly server-side (never exposed in client HTML/JS).
  const encodedFallback = "OTE4ODU3MDgxNzUy";
  const decoded = Buffer.from(encodedFallback, "base64").toString("utf8").replace(/\D/g, "");
  return decoded.length >= 10 && decoded.length <= 15 ? decoded : null;
}

export function GET() {
  const digits = resolveWhatsAppDigits();
  if (!digits) {
    return NextResponse.json(
      { error: "WhatsApp contact is currently unavailable." },
      { status: 503 },
    );
  }

  const target = new URL(`https://wa.me/${digits}`);
  target.searchParams.set("text", DEFAULT_MESSAGE);

  const response = NextResponse.redirect(target.toString(), { status: 302 });
  response.headers.set("Cache-Control", "no-store, max-age=0");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
