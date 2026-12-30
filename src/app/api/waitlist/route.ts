import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { addWaitlistEntry } from "@/lib/waitlist-store";

const waitlistSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(180),
  role: z.enum(["business", "developer", "agency"]).default("business"),
  businessType: z
    .enum(["cafe", "salon", "retail", "repair", "clinic", "other"])
    .optional(),
  stack: z
    .enum(["python", "csharp", "both", "operations"])
    .default("operations"),
  sourcePage: z.enum(["home", "log-platform"]).default("home"),
  note: z.string().trim().max(400).optional(),
  locale: z.enum(["tr", "en", "de"]).default("tr"),
  website: z.string().max(120).optional()
});

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 15;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const current = ipHits.get(ip);

  if (!current || current.resetAt <= now) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (current.count >= RATE_LIMIT_MAX) {
    return true;
  }

  current.count += 1;
  return false;
}

async function forwardWebhook(payload: Record<string, unknown>): Promise<void> {
  const webhookUrl = process.env.WAITLIST_WEBHOOK_URL;
  if (!webhookUrl) return;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);
  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
  } catch {
    // Non-blocking: local persistence succeeded even if webhook is unreachable.
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 }
    );
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation_error" },
      { status: 400 }
    );
  }

  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json(
      { ok: true, status: "created", alreadyRegistered: false },
      { status: 201 }
    );
  }

  try {
    const result = await addWaitlistEntry({
      email: parsed.data.email,
      role: parsed.data.role,
      businessType: parsed.data.businessType,
      stack: parsed.data.stack,
      sourcePage: parsed.data.sourcePage,
      note: parsed.data.note,
      locale: parsed.data.locale
    });

    if (!result.alreadyRegistered) {
      await forwardWebhook(result.record as unknown as Record<string, unknown>);
      return NextResponse.json(
        { ok: true, status: "created", alreadyRegistered: false },
        { status: 201 }
      );
    }

    return NextResponse.json(
      { ok: true, status: "exists", alreadyRegistered: true },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "storage_error" },
      { status: 500 }
    );
  }
}
