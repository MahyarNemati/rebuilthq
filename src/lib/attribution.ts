// Remembers which ad or link brought someone here, for this visit only (session storage, no cookie).
const KEY = "rebuilth_source";
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "msclkid", "fbclid"];

export function captureAttribution() {
  try {
    const q = new URLSearchParams(location.search);
    const found = Object.fromEntries(PARAMS.flatMap((k) => (q.get(k) ? [[k, q.get(k)!.slice(0, 250)]] : [])));
    if (sessionStorage.getItem(KEY) && !Object.keys(found).length) return;
    const referrer = document.referrer && !document.referrer.startsWith(location.origin) ? { referrer: document.referrer.slice(0, 250) } : {};
    sessionStorage.setItem(KEY, JSON.stringify({ ...found, landing: location.pathname, ...referrer }));
  } catch { /* storage is blocked: the form still works without it */ }
}

export function readAttribution(): Record<string, string> {
  try { return JSON.parse(sessionStorage.getItem(KEY) ?? "{}"); } catch { return {}; }
}

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } }

const TAG = process.env.NEXT_PUBLIC_GTAG_ID;

// Sets up the queue Google's tag reads from. Events sent before the tag has loaded wait in it.
export function googleTag() {
  if (!TAG) return undefined;
  if (!window.gtag) {
    const queue = (window.dataLayer = window.dataLayer ?? []);
    // eslint-disable-next-line prefer-rest-params -- the tag only understands the arguments object
    window.gtag = function () { queue.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", TAG);
  }
  return window.gtag;
}

export function trackConversion() {
  const target = process.env.NEXT_PUBLIC_GTAG_CONVERSION;
  if (target) googleTag()?.("event", "conversion", { send_to: target });
}
