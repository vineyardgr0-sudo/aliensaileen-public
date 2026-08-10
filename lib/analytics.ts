"use client";

type EventValue = string | number | boolean;

export function trackEvent(
  name: string,
  properties: Record<string, EventValue> = {},
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, properties);
}

declare global {
  interface Window {
    gtag?: (
      command: "event",
      name: string,
      properties?: Record<string, EventValue>,
    ) => void;
  }
}

