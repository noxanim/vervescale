export const META_PIXEL_ID = "1873021890505457";

export type MetaEventName =
  | "ViewContent"
  | "Lead"
  | "InitiateCheckout"
  | "Purchase"
  | "Contact";

export const PLAN_DEFAULT_AMOUNTS: Record<string, number> = {
  "setup only": 20000,
  "audit": 45000,
  "launch": 75000,
  "build": 150000,
  "full funnel": 250000,
  "essential": 110000,
  "growth": 165000,
  "scale": 290000
};

export interface MetaTrackingUser {
  email?: string;
  phone?: string;
  name?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
  external_id?: string;
}

const STORED_USER_KEY = "vs_meta_user";

export function getStoredMetaUser(): MetaTrackingUser | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const raw = localStorage.getItem(STORED_USER_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as MetaTrackingUser;
    const cleaned: MetaTrackingUser = {};
    if (parsed.email?.trim()) cleaned.email = parsed.email.trim();
    if (parsed.phone?.trim()) cleaned.phone = parsed.phone.trim();
    if (parsed.name?.trim()) cleaned.name = parsed.name.trim();
    if (parsed.city?.trim()) cleaned.city = parsed.city.trim();
    if (parsed.state?.trim()) cleaned.state = parsed.state.trim();
    if (parsed.zip?.trim()) cleaned.zip = parsed.zip.trim();
    if (parsed.country?.trim()) cleaned.country = parsed.country.trim();
    if (parsed.external_id?.trim()) cleaned.external_id = parsed.external_id.trim();
    return Object.keys(cleaned).length > 0 ? cleaned : undefined;
  } catch {
    return undefined;
  }
}

export function saveMetaUser(user: MetaTrackingUser | undefined): void {
  if (typeof window === "undefined" || !user) return;
  try {
    const existing = getStoredMetaUser() ?? {};
    const merged: MetaTrackingUser = { ...existing };
    if (user.email?.trim()) merged.email = user.email.trim();
    if (user.phone?.trim()) merged.phone = user.phone.trim();
    if (user.name?.trim()) merged.name = user.name.trim();
    if (user.city?.trim()) merged.city = user.city.trim();
    if (user.state?.trim()) merged.state = user.state.trim();
    if (user.zip?.trim()) merged.zip = user.zip.trim();
    if (user.country?.trim()) merged.country = user.country.trim();
    if (user.external_id?.trim()) merged.external_id = user.external_id.trim();
    if (Object.keys(merged).length > 0) {
      localStorage.setItem(STORED_USER_KEY, JSON.stringify(merged));
    }
  } catch {
    // Ignore storage errors (private browsing, quota, etc.)
  }
}

export interface TrackMetaEventOptions {
  eventName: MetaEventName;
  eventId?: string;
  value?: number;
  currency?: string;
  contentName?: string;
  contentId?: string;
  user?: MetaTrackingUser;
  skipBrowser?: boolean;
  skipServer?: boolean;
}

export function parsePositiveAmount(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.startsWith("-")) return null;
  const cleaned = trimmed.replace(/[₦$,\s]/g, "");
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  const parsed = Number(cleaned);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return Math.round(parsed * 100) / 100;
}

export function normalizeCurrency(raw: string | null | undefined): string {
  if (!raw) return "NGN";
  const cleaned = raw.trim().toUpperCase();
  return /^[A-Z]{3}$/.test(cleaned) ? cleaned : "NGN";
}

export function slugifyPlanId(planName: string): string {
  const slug = planName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug ? `vervescale-${slug}` : "vervescale-media-buying";
}

export function buildEventId(prefix: string, uniqueKey?: string | null): string {
  if (uniqueKey && uniqueKey.trim()) {
    return `${prefix}_${uniqueKey.trim()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function getCookieValue(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const prefix = `${name}=`;
  for (const part of document.cookie.split(";")) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      const raw = trimmed.slice(prefix.length);
      try {
        return decodeURIComponent(raw);
      } catch {
        return raw;
      }
    }
  }
  return undefined;
}

export function getFbcValue(): string | undefined {
  const existing = getCookieValue("_fbc");
  if (existing) return existing;
  if (typeof window === "undefined") return undefined;
  try {
    const fbclid = new URLSearchParams(window.location.search).get("fbclid")?.trim();
    if (fbclid) {
      return `fb.1.${Date.now()}.${fbclid}`;
    }
  } catch {
    // Ignore malformed query string
  }
  return undefined;
}

export function ensureMetaPixel(pixelId: string = META_PIXEL_ID): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as Record<string, any>;
  if (typeof w.fbq === "function") return;

  (function (f: Record<string, any>, b: Document, e: string, v: string) {
    if (f.fbq) return;
    const n: any = (f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    });
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    const t = b.createElement(e) as HTMLScriptElement;
    t.async = true;
    t.src = v;
    const s = b.getElementsByTagName(e)[0];
    if (s && s.parentNode) {
      s.parentNode.insertBefore(t, s);
    } else {
      b.head.appendChild(t);
    }
  })(w, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

  w.fbq("init", pixelId);
}

/**
 * Fires a Meta Pixel event in the browser and mirrors it to /api/meta-capi
 * with the same event_id so Meta deduplicates browser and server events.
 */
export function trackMetaEvent(options: TrackMetaEventOptions): string {
  const eventId = options.eventId || buildEventId(options.eventName.toLowerCase());
  if (typeof window === "undefined") return eventId;

  const currency = normalizeCurrency(options.currency);
  const validValue =
    typeof options.value === "number" && Number.isFinite(options.value) && options.value > 0
      ? Math.round(options.value * 100) / 100
      : undefined;

  const contentName = options.contentName?.trim() || "VerveScale Media Buying Plan";
  const contentId = options.contentId?.trim() || slugifyPlanId(contentName);

  const customData: Record<string, unknown> = {
    content_type: "product",
    content_ids: [contentId],
    content_name: contentName,
    num_items: 1
  };

  if (validValue !== undefined) {
    customData.value = validValue;
    customData.currency = currency;
    customData.contents = [
      {
        id: contentId,
        quantity: 1,
        item_price: validValue
      }
    ];
  }

  if (!options.skipBrowser) {
    ensureMetaPixel(META_PIXEL_ID);
    const w = window as unknown as { fbq?: (...args: unknown[]) => void };
    if (typeof w.fbq === "function") {
      w.fbq("track", options.eventName, customData, { eventID: eventId });
    }
  }

  if (options.user) {
    saveMetaUser(options.user);
  }
  const mergedUser = (() => {
    const stored = getStoredMetaUser();
    if (!stored && !options.user) return undefined;
    return { ...(stored ?? {}), ...(options.user ?? {}) };
  })();

  if (!options.skipServer) {
    let testEventCode: string | undefined;
    try {
      testEventCode =
        new URLSearchParams(window.location.search).get("test_event_code")?.trim() || undefined;
    } catch {
      // Ignore query string parsing error
    }

    const eventSourceUrl = window.location.href;
    const sendServerEvent = () => {
      fetch("/api/meta-capi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          event_name: options.eventName,
          event_id: eventId,
          event_source_url: eventSourceUrl,
          value: validValue,
          currency: validValue !== undefined ? currency : undefined,
          content_name: contentName,
          content_type: "product",
          content_ids: [contentId],
          contents: customData.contents,
          num_items: 1,
          fbp: getCookieValue("_fbp"),
          fbc: getFbcValue(),
          user: mergedUser,
          test_event_code: testEventCode
        })
      }).catch(() => {});
    };

    if (!getCookieValue("_fbp") && options.eventName === "ViewContent") {
      window.setTimeout(sendServerEvent, 300);
    } else {
      sendServerEvent();
    }
  }

  return eventId;
}
