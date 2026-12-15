// One call reports an event to both trackers. Umami is always loaded
// (app/layout.tsx); GA4 exists only after the visitor accepts cookies
// (CookieConsent), so gtag may be undefined.

type EventParams = Record<string, string>;

declare global {
  interface Window {
    gtag?: (command: 'event', name: string, params?: EventParams) => void;
  }
}

/** Lead form sent. GA4 name is the recommended `generate_lead` event. */
export const trackLead = (params: EventParams) => {
  window.umami?.track('lead', params);
  window.gtag?.('event', 'generate_lead', params);
};

/** Click on a tel: link. */
export const trackPhoneClick = (params: EventParams) => {
  window.umami?.track('phone-click', params);
  window.gtag?.('event', 'phone_click', params);
};
