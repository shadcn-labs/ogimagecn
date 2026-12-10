/**
 * All Shadcn Labs sites share one Kit form. The subscribe endpoint lives on
 * shadcnweekly.com so Kit credentials and form settings stay in one place.
 */
const SUBSCRIBE_API_URL =
  process.env.NEXT_PUBLIC_SUBSCRIBE_API_URL ??
  "https://shadcnweekly.com/api/subscribe.json";

export const SUBSCRIBE_SOURCE = "ogimagecn";

export interface SubscribeResult {
  message: string;
  ok: boolean;
}

interface SubscribeInput {
  email: string;
  page?: string;
  website?: string;
}

interface SubscribeResponse {
  message?: string;
}

/**
 * Subscribes an email through the central Shadcn Weekly API. The optional
 * `website` field is a honeypot; bots that fill it get a successful-looking
 * response without touching Kit.
 */
export const subscribeToShadcnWeekly = async ({
  email,
  page,
  website,
}: SubscribeInput): Promise<SubscribeResult> => {
  try {
    const response = await fetch(SUBSCRIBE_API_URL, {
      body: JSON.stringify({
        email,
        page,
        source: SUBSCRIBE_SOURCE,
        website,
      }),
      headers: { "Content-Type": "application/json" },
      method: "POST",
    });
    const result = (await response
      .json()
      .catch(() => null)) as SubscribeResponse | null;

    return {
      message: result?.message ?? "Something went wrong. Please try again.",
      ok: response.ok,
    };
  } catch {
    return { message: "Network error. Please try again.", ok: false };
  }
};
