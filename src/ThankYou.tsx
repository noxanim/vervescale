import { useEffect, useRef } from "react";
import logoUrl from "./assets/thank_you_logo.webp";

const META_PIXEL_ID = "1873021890505457";

const PLAN_DEFAULT_AMOUNTS: Record<string, number> = {
  "setup only": 20000,
  "audit": 45000,
  "launch": 75000,
  "build": 150000,
  "full funnel": 250000,
  "essential": 110000,
  "growth": 165000,
  "scale": 290000
};

function parsePositiveAmount(raw: string | null): number | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.startsWith("-")) return null;
  const cleaned = trimmed.replace(/[₦$,\s]/g, "");
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  const parsed = Number(cleaned);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return Math.round(parsed * 100) / 100;
}

function normalizeCurrency(raw: string | null): string {
  if (!raw) return "NGN";
  const cleaned = raw.trim().toUpperCase();
  return /^[A-Z]{3}$/.test(cleaned) ? cleaned : "NGN";
}

function resolvePurchaseDetails() {
  const defaultPlanName = "VerveScale Media Buying Plan";
  let value = 75000;
  let currency = "NGN";
  let planName = defaultPlanName;
  let txRef: string | null = null;

  if (typeof window !== "undefined") {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const paramPlan = urlParams.get("plan")?.trim();
      if (paramPlan) {
        planName = paramPlan;
      }

      const rawAmount =
        urlParams.get("amount") ??
        urlParams.get("value") ??
        urlParams.get("charged_amount");
      const parsedAmount = parsePositiveAmount(rawAmount);

      if (parsedAmount !== null) {
        value = parsedAmount;
      } else if (paramPlan) {
        const basePlan = paramPlan.split("—")[0].trim().toLowerCase();
        if (PLAN_DEFAULT_AMOUNTS[basePlan]) {
          value = PLAN_DEFAULT_AMOUNTS[basePlan];
        }
      }

      currency = normalizeCurrency(urlParams.get("currency"));
      txRef =
        urlParams.get("tx_ref")?.trim() ||
        urlParams.get("transaction_id")?.trim() ||
        null;
    } catch {
      // Keep safe defaults
    }
  }

  const slug = planName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return {
    value,
    currency,
    planName,
    contentId: slug ? `vervescale-${slug}` : "vervescale-media-buying",
    txRef
  };
}

function getCookieValue(name: string): string | undefined {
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

function getFbcValue(): string | undefined {
  const existing = getCookieValue("_fbc");
  if (existing) return existing;
  if (typeof window === "undefined") return undefined;
  try {
    const fbclid = new URLSearchParams(window.location.search).get("fbclid")?.trim();
    if (fbclid) {
      return `fb.1.${Date.now()}.${fbclid}`;
    }
  } catch {}
  return undefined;
}

function consumeStoredPurchaseUser() {
  if (typeof window === "undefined") return undefined;
  try {
    const raw = sessionStorage.getItem("vs_last_purchase_user");
    if (!raw) return undefined;
    sessionStorage.removeItem("vs_last_purchase_user");
    const parsed = JSON.parse(raw) as {
      email?: string;
      phone?: string;
      name?: string;
      txRef?: string;
    };
    return {
      email: parsed.email,
      phone: parsed.phone,
      name: parsed.name,
      external_id: parsed.txRef
    };
  } catch {
    return undefined;
  }
}

function ensureMetaPixel(pixelId: string) {
  if (typeof window === "undefined") return;
  const w = window as any;
  if (typeof w.fbq === "function") return;

  (function (f: any, b: Document, e: string, v: string) {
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

const whatsappMessage =
  "Hi VerveScale Digital! I just completed my payment.\nQ: What is your name?\nA:\nQ: Which plan did you pay for?\nA:\nQ: What is your business / what are you selling?\nA:\nQ: What is your WhatsApp number?\nA:\nQ: What is your email?\nA:\nPlease confirm my payment. Thank you!";
const whatsappUrl =
  "https://wa.me/2348135831548?text=" + encodeURIComponent(whatsappMessage);

export default function ThankYou() {
  const hasTrackedRef = useRef(false);
  const { value: initialValue, currency: initialCurrency } = resolvePurchaseDetails();
  const fbNoscriptSrc = `https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=Purchase&cd[currency]=${encodeURIComponent(initialCurrency)}&cd[value]=${encodeURIComponent(String(initialValue))}&noscript=1`;

  useEffect(() => {
    if (typeof window !== "undefined" && !hasTrackedRef.current) {
      hasTrackedRef.current = true;
      const partnerId = "10140962";
      (window as any)._linkedin_partner_id = partnerId;
      (window as any)._linkedin_data_partner_ids =
        (window as any)._linkedin_data_partner_ids || [];
      if (!(window as any)._linkedin_data_partner_ids.includes(partnerId)) {
        (window as any)._linkedin_data_partner_ids.push(partnerId);
      }

      if (!(window as any).lintrk) {
        (window as any).lintrk = function (a: any, b: any) {
          (window as any).lintrk.q.push([a, b]);
        };
        (window as any).lintrk.q = [];
      }

      if (!document.querySelector('script[src*="snap.licdn.com/li.lms-analytics/insight.min.js"]')) {
        const s = document.getElementsByTagName("script")[0];
        const b = document.createElement("script");
        b.type = "text/javascript";
        b.async = true;
        b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
        if (s && s.parentNode) {
          s.parentNode.insertBefore(b, s);
        } else {
          document.head.appendChild(b);
        }
      }

      const {
        value: paymentValue,
        currency: paymentCurrency,
        planName,
        contentId,
        txRef
      } = resolvePurchaseDetails();

      if (typeof (window as any).lintrk === "function") {
        (window as any).lintrk("track");
      }

      const eventId =
        txRef || `vs_purchase_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

      ensureMetaPixel(META_PIXEL_ID);
      const fbPurchaseParams = {
        value: paymentValue,
        currency: paymentCurrency,
        content_type: "product",
        content_ids: [contentId],
        content_name: planName,
        contents: [
          {
            id: contentId,
            quantity: 1,
            item_price: paymentValue
          }
        ],
        num_items: 1
      };
      if (typeof (window as any).fbq === "function") {
        (window as any).fbq("track", "Purchase", fbPurchaseParams, { eventID: eventId });
      }

      const dedupeKey = txRef ? `vs_capi_sent_${txRef}` : null;
      let alreadySentCapi = false;
      try {
        if (dedupeKey && sessionStorage.getItem(dedupeKey)) {
          alreadySentCapi = true;
        }
      } catch {}

      if (!alreadySentCapi) {
        try {
          if (dedupeKey) sessionStorage.setItem(dedupeKey, "1");
        } catch {}

        const purchaseUser = consumeStoredPurchaseUser();
        const fbp = getCookieValue("_fbp");
        const fbc = getFbcValue();
        let testEventCode: string | undefined;
        try {
          testEventCode =
            new URLSearchParams(window.location.search).get("test_event_code")?.trim() ||
            undefined;
        } catch {}

        fetch("/api/meta-capi", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({
            event_name: "Purchase",
            event_id: eventId,
            event_source_url: window.location.href,
            value: paymentValue,
            currency: paymentCurrency,
            content_name: planName,
            content_type: "product",
            content_ids: [contentId],
            contents: [
              {
                id: contentId,
                quantity: 1,
                item_price: paymentValue
              }
            ],
            num_items: 1,
            fbp,
            fbc,
            user: purchaseUser,
            test_event_code: testEventCode
          })
        }).catch(() => {});
      }

      if (typeof (window as any).rdt === "function") {
        (window as any).rdt("track", "Purchase", {
          currency: paymentCurrency,
          transactionId: txRef || "VS_" + Date.now(),
          value: paymentValue
        });
      }

      // TikTok Pixel initialization & tracking
      if (!(window as any).ttq) {
        (function (w: any, d: any, t: any) {
          w.TiktokAnalyticsObject = t;
          var ttq = (w[t] = w[t] || []);
          ttq.methods = [
            "page",
            "track",
            "identify",
            "instances",
            "debug",
            "on",
            "off",
            "once",
            "ready",
            "alias",
            "group",
            "enableCookie",
            "disableCookie",
            "holdConsent",
            "revokeConsent",
            "grantConsent"
          ];
          ttq.setAndDefer = function (t: any, e: any) {
            t[e] = function () {
              t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
            };
          };
          for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
          ttq.instance = function (t: any) {
            for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++)
              ttq.setAndDefer(e, ttq.methods[n]);
            return e;
          };
          ttq.load = function (e: any, n: any) {
            var r = "https://analytics.tiktok.com/i18n/pixel/events.js",
              o = n && n.partner;
            (ttq._i = ttq._i || {}),
              (ttq._i[e] = []),
              (ttq._i[e]._u = r),
              (ttq._t = ttq._t || {}),
              (ttq._t[e] = +new Date()),
              (ttq._o = ttq._o || {}),
              (ttq._o[e] = n || {});
            n = d.createElement("script");
            (n.type = "text/javascript"),
              (n.async = !0),
              (n.src = r + "?sdkid=" + e + "&lib=" + t);
            e = d.getElementsByTagName("script")[0];
            e.parentNode.insertBefore(n, e);
          };

          ttq.load("DC6GE6JC77U703IGTBB0");
          ttq.page();
        })(window, document, "ttq");
      }

      if (typeof (window as any).ttq !== "undefined") {
        (window as any).ttq.page();
        const eventPayload = {
          content_type: "product",
          quantity: 1,
          content_id: contentId,
          content_name: planName,
          currency: paymentCurrency,
          value: paymentValue,
          contents: [
            {
              content_id: contentId,
              content_name: planName,
              quantity: 1,
              price: paymentValue
            }
          ]
        };
        (window as any).ttq.track("Purchase", eventPayload);
        (window as any).ttq.track("CompletePayment", eventPayload);
        (window as any).ttq.track("PlaceAnOrder", eventPayload);
      }

      if (typeof (window as any).dataLayer !== "undefined") {
        (window as any).dataLayer.push({
          event: "purchase",
          page_type: "thank_you",
          currency: paymentCurrency,
          value: paymentValue,
          transaction_id: txRef || undefined
        });
      }
      if (typeof (window as any).gtag === "function") {
        (window as any).gtag("event", "purchase", {
          event_category: "ecommerce",
          event_label: "Purchase Completed",
          currency: paymentCurrency,
          value: paymentValue,
          transaction_id: txRef || undefined
        });
        (window as any).gtag("event", "conversion", {
          send_to: "AW-18590974384",
          value: paymentValue,
          currency: paymentCurrency,
          transaction_id: txRef || undefined
        });
      }
    }
  }, []);

  return (
    <main
      data-safe-area-inset-root
      className="min-h-[100dvh] w-full overflow-x-clip bg-[var(--navy)] text-[var(--text)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src="https://px.ads.linkedin.com/collect/?pid=10140962&fmt=gif"
        />
      </noscript>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={fbNoscriptSrc}
        />
      </noscript>
      <style>{`
        @keyframes checkmark-pop {
          0% { transform: scale(0.5); opacity: 0; }
          60% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes checkmark-glow {
          0%, 100% { box-shadow: 0 0 0 10px rgba(34, 197, 94, 0.12), 0 0 0 0 rgba(34, 197, 94, 0); }
          50% { box-shadow: 0 0 0 10px rgba(34, 197, 94, 0.12), 0 0 28px 8px rgba(34, 197, 94, 0.35); }
        }
        @keyframes checkmark-draw {
          from { stroke-dashoffset: 30; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes checkmark-ripple-once {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(1.9); opacity: 0; }
        }
        @keyframes checkmark-ripple-continuous {
          0% { transform: scale(1); opacity: 0.45; }
          100% { transform: scale(1.35); opacity: 0; }
        }
        .checkmark-circle {
          animation:
            checkmark-pop 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) both,
            checkmark-glow 2s ease-in-out 0.6s infinite;
        }
        .checkmark-draw {
          stroke-dasharray: 30;
          stroke-dashoffset: 30;
          animation: checkmark-draw 0.6s ease-out 0.55s forwards;
        }
        .checkmark-ripple-once {
          animation: checkmark-ripple-once 1.2s ease-out 0.15s forwards;
        }
        .checkmark-ripple-continuous {
          opacity: 0;
          animation: checkmark-ripple-continuous 2s ease-out 1.4s infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .checkmark-circle, .checkmark-draw, .checkmark-ripple-once, .checkmark-ripple-continuous {
            animation: none;
          }
          .checkmark-circle { transform: scale(1); opacity: 1; box-shadow: 0 0 0 10px rgba(34, 197, 94, 0.12); }
          .checkmark-draw { stroke-dashoffset: 0; }
          .checkmark-ripple-once, .checkmark-ripple-continuous { opacity: 0; }
        }
      `}</style>
      <div className="mx-auto flex min-h-[calc(100dvh-var(--safe-area-inset-top))] w-full max-w-[560px] flex-col items-center justify-center px-5 py-12 text-center sm:px-8">
        <img
          src={logoUrl}
          alt="VerveScale Digital logo"
          className="h-auto w-[39px] max-w-[15vw] sm:w-[45px]"
        />

        <p className="mt-2 text-[clamp(1.25rem,5vw,1.65rem)] font-bold leading-tight tracking-tight text-[var(--orange)]">
          VerveScale Digital
        </p>
        <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.28em] text-white/70 sm:text-xs">
          Premium Media Buying
        </p>

        <div className="relative mt-4 h-[76px] w-[76px]" aria-hidden="true">
          <span className="checkmark-ripple-once absolute inset-0 rounded-full border-2 border-[var(--green)]" />
          <span className="checkmark-ripple-continuous absolute inset-0 rounded-full border-2 border-[var(--green)]" />
          <div className="checkmark-circle relative flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[var(--green)]">
            <svg
              className="h-10 w-10"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="checkmark-draw"
                d="M20 6 9 17l-5-5"
                pathLength={30}
                stroke="white"
                strokeWidth={3.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <h1 className="mt-6 text-[clamp(1.85rem,8vw,2.75rem)] font-extrabold leading-[1.08] tracking-tight [overflow-wrap:anywhere]">
          Thank You<br />Payment Received!
        </h1>

        <p className="mt-4 max-w-[430px] text-[15px] leading-6 text-[var(--muted)] sm:text-base">
          Your request is in. We reply within 24 hours on WhatsApp.
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener"
          className="mt-8 inline-flex min-h-[56px] w-full max-w-[430px] items-center justify-center rounded-full bg-gradient-to-r from-[#FF8A2A] to-[#FF5E00] px-6 py-4 text-base font-bold text-white shadow-[0_12px_30px_rgba(255,122,26,0.3)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#081426] sm:w-auto sm:min-w-[360px]"
        >
          Continue to WhatsApp <span className="ml-2" aria-hidden="true">→</span>
        </a>

        <p className="mt-4 max-w-[430px] text-[13px] leading-5 text-white/60 [overflow-wrap:anywhere]">
          Tap the button — just fill the answers and send.
        </p>

        <a
          href="https://www.vervescaledigital.com.ng/"
          target="_blank"
          rel="noopener"
          className="mt-7 text-sm font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
        >
          Back to VerveScale Digital
        </a>
      </div>
    </main>
  );
}
