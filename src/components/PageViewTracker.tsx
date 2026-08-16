"use client";

import { useEffect, useRef } from "react";
import { captureEvent } from "@/lib/analytics";

interface PageViewTrackerProps {
  page: string;
  properties?: Record<string, any>;
}

/**
 * Tracks page visits as `page_viewed` events.
 * Place at the top of any page component to log visits.
 * Captures once per mount (and re-captures if `page` changes).
 */
export default function PageViewTracker({ page, properties }: PageViewTrackerProps) {
  const capturedRef = useRef<string | null>(null);

  useEffect(() => {
    // Serialize properties so object identity doesn't re-trigger the effect.
    const key = JSON.stringify({ page, properties: properties ?? {} });
    if (capturedRef.current === key) return;
    capturedRef.current = key;

    captureEvent("page_viewed", { page, ...(properties ?? {}), timestamp: Date.now() });
  }, [page, properties]);

  return null;
}
