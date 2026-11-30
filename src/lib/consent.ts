// Cookie consent for Google Analytics and Google Ads.
// Nothing from Google is requested and no tracking cookie is set until the visitor accepts.
// The choice is kept in localStorage (a functional preference, not a tracking cookie).

const STORAGE_KEY = "tc24-consent";
const GA_ID = "G-N5DQPGXYEX";
const ADS_ID = "AW-18120551333";

/** Dispatched on window to reopen the banner (the footer's "Cookie settings" button). */
export const CONSENT_OPEN_EVENT = "tc24:open-consent";

export type ConsentChoice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let analyticsLoaded = false;

export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

/** Loads gtag.js once. Call only after the visitor has accepted. */
export function loadAnalytics(): void {
  if (analyticsLoaded || typeof window === "undefined") return;
  analyticsLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js only understands the raw `arguments` object, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  window.gtag("config", ADS_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function clearTrackingCookies(): void {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

export function saveConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Storage blocked (private mode): the choice lasts for this page view only.
  }
  if (choice === "granted") {
    loadAnalytics();
    return;
  }
  if (analyticsLoaded) {
    // Consent withdrawn after tracking started: remove its cookies and restart without the tag.
    clearTrackingCookies();
    window.location.reload();
  }
}
