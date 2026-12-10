import { z } from "zod";

import { SITE } from "@/constants/site";
import { KitError, subscribeToShadcnWeekly } from "@/lib/kit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* In-memory rate limiter (per-function-instance). Enough to stop casual
   abuse on a newsletter form; state is not shared across Vercel instances. */
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;

const hits = new Map<string, { count: number; resetAt: number }>();

setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of hits) {
    if (now > entry.resetAt) {
      hits.delete(key);
    }
  }
}, 5 * 60_000);

const rateLimit = (ip: string) => {
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { ok: true as const };
  }

  entry.count += 1;

  if (entry.count > RATE_LIMIT_MAX) {
    return {
      ok: false as const,
      retryAfter: Math.ceil((entry.resetAt - now) / 1000),
    };
  }

  return { ok: true as const };
};

const subscribeSchema = z.object({
  email: z.email("Enter a valid email address").max(254),
  page: z.string().max(300).optional(),
  website: z.string().max(200).optional(),
});

const reply = (status: number, message: string) =>
  Response.json({ message }, { status });

/** Builds the attribution URL Kit records for the new subscriber. */
const buildReferrer = (page: string | undefined) => {
  const referrer = new URL(SITE.URL);

  if (page?.startsWith("/") && !page.startsWith("//")) {
    const [pathname] = page.split("?");
    if (pathname) {
      referrer.pathname = pathname;
    }
  }

  referrer.searchParams.set("utm_source", "ogimagecn");
  referrer.searchParams.set("utm_medium", "subscribe_prompt");
  referrer.searchParams.set("utm_campaign", "shadcn_weekly");

  return referrer.toString();
};

export const POST = async (request: Request) => {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const limit = rateLimit(ip);

  if (!limit.ok) {
    return Response.json(
      { message: "Too many attempts. Please try again in a minute." },
      {
        headers: { "Retry-After": String(limit.retryAfter) },
        status: 429,
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return reply(400, "Send a JSON body with an email address.");
  }

  const parsed = subscribeSchema.safeParse(body);
  if (!parsed.success) {
    return reply(
      400,
      parsed.error.issues[0]?.message ?? "Enter a valid email address."
    );
  }

  const { email, page, website } = parsed.data;

  // Honeypot: pretend it worked so bots do not learn to skip the field.
  if (website) {
    return reply(200, "Thanks! Check your inbox to confirm your subscription.");
  }

  try {
    const result = await subscribeToShadcnWeekly(
      email.trim(),
      buildReferrer(page)
    );

    switch (result.status) {
      case "active": {
        return reply(409, "You're already subscribed. See you on Monday!");
      }
      case "inactive": {
        return reply(
          409,
          "You're already signed up. Check your inbox (and spam) to confirm."
        );
      }
      default: {
        return reply(
          200,
          "We sent you a confirmation link. It may take a minute to arrive."
        );
      }
    }
  } catch (error) {
    if (error instanceof KitError) {
      if (error.status >= 500) {
        console.error(`[subscribe] ${error.message}`);
        return reply(
          500,
          "Subscriptions are temporarily unavailable. Please try again later."
        );
      }
      return reply(400, error.message);
    }

    console.error("[subscribe] Unexpected error", error);
    return reply(500, "Something went wrong. Please try again.");
  }
};
