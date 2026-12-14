import { base44 } from "@/api/base44Client";

// Funnel analytics helper. Never sends personal data (no email, income or names).
// Every event automatically carries the page it fired on and the page the visitor came from.

let currentPath = typeof window !== "undefined" ? window.location.pathname : "";
let previousPath = "";
const firedOnce = new Set();

export function setCurrentPath(path) {
  if (path === currentPath) return;
  previousPath = currentPath;
  currentPath = path;
}

// A page's own mount effects run before the layout records the new path,
// so work out "from" relative to the URL actually showing right now.
function fromPage(here) {
  if (currentPath && currentPath !== here) return currentPath;
  return previousPath || null;
}

export function track(eventName, properties = {}) {
  try {
    const here = window.location.pathname;
    base44.analytics.track({
      eventName,
      properties: {
        page: here,
        from_page: fromPage(here),
        ...properties,
      },
    });
  } catch {
    // Analytics must never break the app.
  }
}

// Fires an event only once per page load for a given key (e.g. first interaction with a calculator).
export function trackOnce(key, eventName, properties = {}) {
  if (firedOnce.has(key)) return;
  firedOnce.add(key);
  track(eventName, properties);
}

export function amountBucket(amount) {
  const n = Number(amount) || 0;
  if (n < 1000) return "under_1k";
  if (n < 5000) return "1k_5k";
  if (n < 10000) return "5k_10k";
  if (n < 25000) return "10k_25k";
  return "25k_plus";
}
