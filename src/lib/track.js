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
    let channel = null;
    try {
      channel = JSON.parse(sessionStorage.getItem(SOURCE_KEY) || "null")?.channel || null;
    } catch {}
    base44.analytics.track({
      eventName,
      properties: {
        page: here,
        from_page: fromPage(here),
        channel,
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

// Where this visit came from, captured once per browser session on the first page.
// Only the referring domain and campaign tags are kept, never full referrer URLs.
const SOURCE_KEY = "cadu_visit_source";

function classifyReferrer(host) {
  if (!host) return "direct";
  if (/google\./.test(host)) return "google";
  if (/bing\.|duckduckgo\.|yahoo\./.test(host)) return "other_search";
  if (/linkedin\.com|lnkd\.in/.test(host)) return "linkedin";
  if (/facebook\.com|instagram\.com|t\.co$|twitter\.com|x\.com|reddit\.com/.test(host)) return "social";
  if (/chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google/.test(host)) return "ai_assistant";
  return "referral";
}

export function getVisitSource() {
  try {
    const saved = sessionStorage.getItem(SOURCE_KEY);
    if (saved) return JSON.parse(saved);
    const params = new URLSearchParams(window.location.search);
    let refHost = "";
    try {
      // Share links (functions/blogMeta) forward the original referrer as ?src=
      const ref = params.get("src") || document.referrer;
      refHost = ref ? new URL(ref).hostname.replace(/^www\./, "") : "";
    } catch {}
    if (refHost === window.location.hostname.replace(/^www\./, "")) refHost = "";
    const source = {
      channel: params.get("utm_source") ? "campaign" : classifyReferrer(refHost),
      referrer_domain: refHost || null,
      utm_source: params.get("utm_source"),
      utm_medium: params.get("utm_medium"),
      utm_campaign: params.get("utm_campaign"),
      landing_page: window.location.pathname + (params.get("post") ? `?post=${params.get("post")}` : ""),
    };
    sessionStorage.setItem(SOURCE_KEY, JSON.stringify(source));
    return { ...source, is_landing: true };
  } catch {
    return {};
  }
}

export function amountBucket(amount) {
  const n = Number(amount) || 0;
  if (n < 1000) return "under_1k";
  if (n < 5000) return "1k_5k";
  if (n < 10000) return "5k_10k";
  if (n < 25000) return "10k_25k";
  return "25k_plus";
}
