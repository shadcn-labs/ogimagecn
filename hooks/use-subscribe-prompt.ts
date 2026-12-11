"use client";

import { useCallback, useEffect, useState } from "react";

import {
  readDismissedAt,
  rememberDismissal,
  SUBSCRIBE_PROMPT_DELAY_MS,
  SUBSCRIBE_PROMPT_DISMISSED_KEY,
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

    // Recheck at open time: another tab may have dismissed the prompt while
    // this tab's timer was pending.
    const timer = window.setTimeout(() => {
      if (!wasRecentlyDismissed(readDismissedAt())) {
        setOpen(true);
      }
    }, SUBSCRIBE_PROMPT_DELAY_MS);

    const onStorage = (event: StorageEvent) => {
      if (
        event.key === SUBSCRIBE_PROMPT_DISMISSED_KEY &&
        wasRecentlyDismissed(readDismissedAt())
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("storage", onStorage);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const dismiss = useCallback(() => {
    rememberDismissal();
    setOpen(false);
  }, []);

  return { dismiss, open };
};
