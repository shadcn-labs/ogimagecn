"use client";

import { useCallback, useEffect, useState } from "react";

import {
  readDismissedAt,
  rememberDismissal,
  SUBSCRIBE_PROMPT_DELAY_MS,
  wasRecentlyDismissed,
} from "@/lib/subscribe-prompt";

/**
 * Opens the Shadcn Weekly prompt after a short delay unless it was dismissed
 * in the last week. Dismissing (close, Escape, or following an action) hides
 * it again for a week.
 */
export const useSubscribePrompt = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (wasRecentlyDismissed(readDismissedAt())) {
      return;
    }

    const timer = window.setTimeout(
      () => setOpen(true),
      SUBSCRIBE_PROMPT_DELAY_MS
    );
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = useCallback(() => {
    rememberDismissal();
    setOpen(false);
  }, []);

  return { dismiss, open };
};
