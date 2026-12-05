declare const process: {
  env: Record<string, string | undefined>;
};

const DEFAULT_PIXEL_ID = "1873021890505457";
const GRAPH_API_VERSION = "v21.0";
const ALLOWED_EVENTS = new Set([
  "Purchase",
  "InitiateCheckout",
  "Lead",
  "ViewContent",
  "Contact",
  "PageView"
]);

interface CapiRequestBody {
  event_name?: string;
  event_id?: string;
  event_source_url?: string;
  value?: number;
  currency?: string;
  content_name?: string;
  content_ids?: string[];
  content_type?: string;
  contents?: Array<{ id: string; quantity: number; item_price: number }>;
  num_items?: number;
  fbp?: string;
  fbc?: string;
  user?: {
    email?: string;
    phone?: string;
    name?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
    external_id?: string;
  };
  test_event_code?: string;
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function parseCookies(cookieHeader: string | null): Record<string, string> {
  if (!cookieHeader) return {};
  const result: Record<string, string> = {};
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key && val) {
      try {
        result[key] = decodeURIComponent(val);
      } catch {
        result[key] = val;
      }
    }
  }
  return result;
}

function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  // Normalize Nigerian local numbers (e.g. 0803... -> 234803...) for higher Meta match quality.
  if (digits.length === 11 && digits.startsWith("0")) {
    return `234${digits.slice(1)}`;
  }
  return digits;
}

function normalizeCurrency(raw: unknown): string {
  if (typeof raw !== "string") return "NGN";
  const cleaned = raw.trim().toUpperCase();
  return /^[A-Z]{3}$/.test(cleaned) ? cleaned : "NGN";
}

function normalizePositiveValue(raw: unknown): number | null {
  if (typeof raw !== "number" || !Number.isFinite(raw) || raw <= 0) {
    return null;
  }
  return Math.round(raw * 100) / 100;
}

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: "", lastName: "" };
  if (parts.length === 1) return { firstName: parts[0], lastName: "" };
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(" ")
  };
}

function decodeHeaderValue(raw: string | null): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";
  try {
    return decodeURIComponent(trimmed);
  } catch {
    return trimmed;
  }
}

function normalizeGeoToken(raw: string): string {
  return raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

/**
 * Sends a server-side Meta Conversions API event with SHA-256 hashed user data
 * and matching event_id for deduplication against the browser Meta Pixel.
 */
export async function POST(request: Request): Promise<Response> {
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  if (!accessToken) {
    console.error("META_CAPI_ACCESS_TOKEN is not configured");
    return Response.json(
      { ok: false, error: "META_CAPI_ACCESS_TOKEN is not configured" },
      { status: 503 }
    );
  }

  let body: CapiRequestBody;
  try {
    body = (await request.json()) as CapiRequestBody;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
  }

  const eventName =
    typeof body.event_name === "string" && ALLOWED_EVENTS.has(body.event_name)
      ? body.event_name
      : "Purchase";

  const value = normalizePositiveValue(body.value);
  const currency = normalizeCurrency(body.currency);
  if (eventName === "Purchase" && value === null) {
    return Response.json(
      { ok: false, error: "Purchase events require a positive numeric value" },
      { status: 400 }
    );
  }

  const pixelId = process.env.META_PIXEL_ID?.trim() || DEFAULT_PIXEL_ID;
  const cookies = parseCookies(request.headers.get("cookie"));
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    undefined;
  const clientUserAgent = request.headers.get("user-agent")?.trim() || undefined;

  const userData: Record<string, unknown> = {};
  if (clientIp) userData.client_ip_address = clientIp;
  if (clientUserAgent) userData.client_user_agent = clientUserAgent;

  const fbp = body.fbp?.trim() || cookies._fbp;
  const fbc = body.fbc?.trim() || cookies._fbc;
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;

  if (body.user?.email) {
    const normalizedEmail = body.user.email.trim().toLowerCase();
    if (normalizedEmail) userData.em = [await sha256Hex(normalizedEmail)];
  }
  if (body.user?.phone) {
    const normalizedPhone = normalizePhone(body.user.phone);
    if (normalizedPhone) userData.ph = [await sha256Hex(normalizedPhone)];
  }
  if (body.user?.name) {
    const { firstName, lastName } = splitName(body.user.name);
    if (firstName) userData.fn = [await sha256Hex(firstName)];
    if (lastName) userData.ln = [await sha256Hex(lastName)];
  }
  if (body.user?.external_id) {
    const externalId = body.user.external_id.trim();
    if (externalId) userData.external_id = [await sha256Hex(externalId)];
  }

  const rawCity =
    body.user?.city ||
    decodeHeaderValue(request.headers.get("x-vercel-ip-city")) ||
    decodeHeaderValue(request.headers.get("cf-ipcity"));
  const normalizedCity = rawCity ? normalizeGeoToken(rawCity) : "";
  if (normalizedCity) userData.ct = [await sha256Hex(normalizedCity)];

  const rawState =
    body.user?.state ||
    decodeHeaderValue(request.headers.get("x-vercel-ip-country-region")) ||
    decodeHeaderValue(request.headers.get("cf-region-code"));
  const normalizedState = rawState ? normalizeGeoToken(rawState) : "";
  if (normalizedState) userData.st = [await sha256Hex(normalizedState)];

  const rawZip =
    body.user?.zip ||
    decodeHeaderValue(request.headers.get("x-vercel-ip-postal-code")) ||
    decodeHeaderValue(request.headers.get("cf-postal-code"));
  const normalizedZip = rawZip ? normalizeGeoToken(rawZip) : "";
  if (normalizedZip) userData.zp = [await sha256Hex(normalizedZip)];

  const rawCountry =
    body.user?.country ||
    decodeHeaderValue(request.headers.get("x-vercel-ip-country")) ||
    decodeHeaderValue(request.headers.get("cf-ipcountry"));
  const normalizedCountry = rawCountry ? normalizeGeoToken(rawCountry) : "";
  if (normalizedCountry) userData.country = [await sha256Hex(normalizedCountry)];

  const hasRequiredUserData = Boolean(
    userData.em ||
      userData.ph ||
      userData.ge ||
      userData.db ||
      userData.ln ||
      userData.fn ||
      userData.ct ||
      userData.st ||
      userData.zp
  );

  // Meta rejects CAPI events without at least one customer-information key (em, ph, fn, ln, ct, st, zp, etc.).
  // Skip ViewContent/PageView if edge geo headers and user fields are all absent (e.g. bots or local dev).
  if (!hasRequiredUserData && (eventName === "ViewContent" || eventName === "PageView")) {
    return Response.json({
      ok: true,
      skipped: "missing_required_user_data"
    });
  }

  const eventSourceUrl =
    typeof body.event_source_url === "string" && /^https?:\/\//i.test(body.event_source_url)
      ? body.event_source_url
      : request.headers.get("referer") || "https://www.vervescaledigital.com.ng/thank-you";

  const customData: Record<string, unknown> = {
    currency,
    ...(value !== null ? { value } : {})
  };
  if (typeof body.content_name === "string" && body.content_name.trim()) {
    customData.content_name = body.content_name.trim();
  }
  if (typeof body.content_type === "string" && body.content_type.trim()) {
    customData.content_type = body.content_type.trim();
  }
  if (Array.isArray(body.content_ids) && body.content_ids.length > 0) {
    customData.content_ids = body.content_ids;
  }
  if (Array.isArray(body.contents) && body.contents.length > 0) {
    customData.contents = body.contents;
  }
  if (typeof body.num_items === "number" && body.num_items > 0) {
    customData.num_items = body.num_items;
  }

  const eventId =
    typeof body.event_id === "string" && body.event_id.trim()
      ? body.event_id.trim()
      : `vs_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: eventName,
        event_time: Math.floor(Date.now() / 1000),
        action_source: "website",
        event_id: eventId,
        event_source_url: eventSourceUrl,
        user_data: userData,
        custom_data: customData
      }
    ],
    access_token: accessToken
  };

  const testEventCode = body.test_event_code?.trim() || process.env.META_TEST_EVENT_CODE?.trim();
  if (testEventCode) {
    payload.test_event_code = testEventCode;
  }

  try {
    const metaRes = await fetch(
      `https://graph.facebook.com/${GRAPH_API_VERSION}/${encodeURIComponent(pixelId)}/events`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    );

    const metaJson = (await metaRes.json().catch(() => ({}))) as Record<string, unknown>;
    if (!metaRes.ok) {
      console.error("Meta CAPI error response:", metaRes.status, metaJson);
      return Response.json(
        { ok: false, status: metaRes.status, error: metaJson },
        { status: 502 }
      );
    }

    return Response.json({
      ok: true,
      event_id: eventId,
      events_received: metaJson.events_received ?? 1
    });
  } catch (err) {
    console.error("Meta CAPI network failure:", err);
    return Response.json(
      { ok: false, error: "Failed to reach Meta Graph API" },
      { status: 502 }
    );
  }
}
