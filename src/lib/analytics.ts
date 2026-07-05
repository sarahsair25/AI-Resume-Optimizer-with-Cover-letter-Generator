/**
 * Utility for capturing PostHog events safely.
 */
export const captureEvent = (eventName: string, properties?: Record<string, any>) => {
  if (typeof window !== "undefined" && (window as any).posthog) {
    (window as any).posthog.capture(eventName, properties);
  }
};
export const analytics = { capture: captureEvent };
