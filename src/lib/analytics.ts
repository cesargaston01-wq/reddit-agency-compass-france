import { ANALYTICS } from "@/config/site";

declare global {
  interface Window {
    __lovableEvents?: {
      track?: (event: string, properties?: Record<string, unknown>) => string | null;
    };
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Relaie un événement vers la mesure d'audience tierce optionnelle (GA4), si un identifiant
 * est configuré. Le consentement est appliqué par Google Consent Mode (voir __root.tsx).
 */
export function sendToThirdPartyAnalytics(event: string, properties: Record<string, string>) {
  if (!ANALYTICS.ga4MeasurementId || typeof window === "undefined") return;
  window.gtag?.("event", event, properties);
}
