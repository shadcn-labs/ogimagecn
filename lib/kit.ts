const KIT_API = "https://api.kit.com/v4";

export type KitSubscriberState =
  | "active"
  | "bounced"
  | "cancelled"
  | "complained"
  | "inactive";

interface KitErrorPayload {
  errors?: string[];
}

interface SubscribersResponse {
  subscribers?: { state: KitSubscriberState }[];
}

export type SubscribeResult =
  | { status: "active" }
  | { status: "inactive" }
  | { status: "subscribed" };

export class KitError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "KitError";
    this.status = status;
  }
}

/** Calls a Kit v4 endpoint with the server-only API key. */
const kit = async <T>(path: string, init: RequestInit = {}): Promise<T> => {
  const apiKey = process.env.KIT_API_KEY;

  if (!apiKey) {
    throw new KitError("KIT_API_KEY is not configured", 500);
  }

  const response = await fetch(`${KIT_API}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "X-Kit-Api-Key": apiKey,
    },
    signal: AbortSignal.timeout(10_000),
  });
  const text = await response.text();
  const data = (text ? JSON.parse(text) : {}) as T & KitErrorPayload;

  if (!response.ok) {
    throw new KitError(
      data.errors?.[0] ?? `Kit request failed (${response.status})`,
      response.status
    );
  }

  return data;
};

const getSubscriberState = async (email: string) => {
  const data = await kit<SubscribersResponse>(
    `/subscribers?email_address=${encodeURIComponent(email)}&status=all&slim=true`
  );

  return data.subscribers?.[0]?.state ?? null;
};

/** Creates the subscriber as inactive so Kit sends its double opt-in email. */
const createInactiveSubscriber = (email: string) =>
  kit("/subscribers", {
    body: JSON.stringify({ email_address: email, state: "inactive" }),
    method: "POST",
  });

/** Adds the subscriber to the ogimagecn form, recording the referrer. */
const addSubscriberToForm = (email: string, referrer: string) => {
  const formId = process.env.KIT_FORM_ID;

  if (!formId) {
    throw new KitError("KIT_FORM_ID is not configured", 500);
  }

  return kit(`/forms/${formId}/subscribers`, {
    body: JSON.stringify({ email_address: email, referrer }),
    method: "POST",
  });
};

/**
 * Subscribes an email to Shadcn Weekly through Kit. Existing subscribers are
 * reported back so the form can show the right message instead of resending
 * a confirmation email.
 */
export const subscribeToShadcnWeekly = async (
  email: string,
  referrer: string
): Promise<SubscribeResult> => {
  const state = await getSubscriberState(email);

  if (state === "active") {
    return { status: "active" };
  }

  if (state === "inactive") {
    // Re-add to the form in case a previous attempt created the subscriber but
    // failed before Kit sent the confirmation email. This is idempotent.
    await addSubscriberToForm(email, referrer);
    return { status: "inactive" };
  }

  await createInactiveSubscriber(email);
  await addSubscriberToForm(email, referrer);

  return { status: "subscribed" };
};
