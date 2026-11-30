import React from "react";
import {
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Lock,
  CreditCard,
  Globe,
  Users,
  Zap,
  ChevronRight,
  Star,
  MessageCircle,
  HelpCircle,
  Clock,
  Sparkles,
  DollarSign,
  Share2,
} from "lucide-react";

import disabledAccountImg from "../assets/meta_ad_account_disabled.jpg";
import setupPackageImg from "../assets/vervescale_ad_setup_package.jpg";
import footerLogo from "../assets/verve_arrow.webp";

export default function ArticleMetaAds() {
  const FLUTTERWAVE_URL = "https://flutterwave.com/pay/mpfzyxnayygm";
  const WHATSAPP_URL =
    "https://wa.me/2348135831548?text=Hi%20VerveScale,%20I%20read%20your%20article%20on%20Meta%20Business%20Manager%20mistakes.%20I%20want%20to%20get%20the%20Ad%20Setup%20Package%20(₦20,000)%20for%20my%20business.";

  return (
    <div className="min-h-screen bg-[#050E1A] text-white selection:bg-[#FF8A2A] selection:text-white">
      {/* Top Banner Notice */}
      <aside aria-label="Announcement" className="border-b border-white/10 bg-[#FF8A2A]/10 px-4 py-2.5 text-center text-xs font-semibold text-[#FF8A2A]">
        <span>⚡ Warning for Nigerian Vendors: Don't spend another ₦1 on Meta Ads until you verify these 5 security checks.</span>
      </aside>

      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050E1A]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="/" className="flex items-center gap-3">
            <img
              src={footerLogo}
              alt="VerveScale Digital logo"
              className="h-10 w-auto object-contain"
            />
            <div className="leading-none">
              <span className="block text-lg font-extrabold tracking-tight">
                VerveScale <span className="text-[#FF8A2A]">Digital</span>
              </span>
              <span className="mt-0.5 block text-[8px] font-bold uppercase tracking-[.22em] text-[#8A9DB0]">
                Premium Media Buying
              </span>
            </div>
          </a>

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/2348135831548"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 text-xs font-semibold text-[#C7D6E3] transition hover:text-white sm:flex"
            >
              <MessageCircle size={15} className="text-[#25D366]" />
              <span>0813 583 1548</span>
            </a>
            <a
              href={FLUTTERWAVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF8A2A] to-[#FF5E00] px-4 py-2 text-xs font-bold text-white shadow-lg shadow-orange-600/20 transition hover:brightness-110 active:scale-95"
            >
              <span>Get Ad Setup (₦20,000)</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        {/* Article Breadcrumb / Category */}
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF8A2A]">
          <span>Media Buying Security</span>
          <ChevronRight size={12} className="text-[#8A9DB0]" />
          <span className="text-[#8A9DB0]">Cold Audience Guide</span>
          <ChevronRight size={12} className="text-[#8A9DB0]" />
          <span className="text-[#8A9DB0]">Meta Ads Protection</span>
        </div>

        {/* [ATTENTION] Agitational Headline */}
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
          5 Meta Business Manager Mistakes That Lock Nigerian Vendors Out of Their Ad Accounts
        </h1>

        <p className="mt-4 text-lg font-medium leading-relaxed text-[#C7D6E3] sm:text-xl">
          Why over 85% of Nigerian online stores and Instagram vendors wake up to the dreaded{" "}
          <span className="font-bold text-[#FF5E00]">"Account Restricted"</span> red banner right when sales are picking up—and the exact checklist VerveScale Digital deploys from Day One to make your setup bulletproof.
        </p>

        {/* Author / Metadata Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-3.5 text-xs text-[#8A9DB0]">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF8A2A]/20 font-bold text-[#FF8A2A]">
              VD
            </div>
            <div>
              <p className="font-bold text-white">VerveScale Digital Engineering Team</p>
              <p>Performance Media Buying &amp; Asset Protection Specialist</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Clock size={14} /> 6 Min Read
            </span>
            <span className="rounded bg-[#0F2F4D] px-2 py-0.5 text-[10px] font-bold text-[#FF8A2A]">
              PRACTICAL CHECKLIST
            </span>
          </div>
        </div>

        {/* [PICTORIAL 1: AGITATION & PAIN POINT] */}
        <figure className="my-8 overflow-hidden rounded-2xl border border-red-500/20 bg-[#0F2F4D]/40 shadow-2xl">
          <img
            src={disabledAccountImg}
            alt="Stressed Nigerian vendor looking at a restricted Meta Ad Account on laptop with empty WhatsApp inbox"
            className="w-full object-cover"
          />
          <figcaption className="bg-[#050E1A]/90 p-4 text-center text-xs leading-relaxed text-[#C7D6E3] border-t border-white/5">
            <strong className="text-red-400">The 6:00 AM Nightmare:</strong> A familiar sight for thousands of Nigerian vendors. You wake up ready to fulfil orders, only to find Meta’s automated bots have permanently disabled your advertising access without warning.
          </figcaption>
        </figure>

        {/* Section: The Agitated Reality */}
        <article className="prose prose-invert max-w-none space-y-6 text-[15px] leading-relaxed text-[#C7D6E3] sm:text-base">
          <p className="text-lg font-semibold text-white">
            It usually hits right at the worst possible moment.
          </p>
          <p>
            You just invested in fresh inventory. Maybe it’s female luxury bags, men’s shoes, skincare serums, or wig bundles. You launched your ads, got your first wave of comments and WhatsApp orders, and went to bed convinced that your store was finally finding its rhythm.
          </p>
          <p>
            Then you wake up, unlock your phone, and see it:
          </p>

          {/* Warning Banner Box */}
          <div className="my-6 rounded-xl border border-red-500/40 bg-red-950/20 p-5 text-red-200 shadow-inner">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-1 shrink-0 text-red-500" size={24} />
              <div>
                <h4 className="font-bold text-white text-base">
                  "Your Advertising Access is Restricted"
                </h4>
                <p className="mt-1 text-sm text-red-300">
                  You can no longer run ads or manage ad accounts. Your campaigns have been stopped and any assets shared with this account are restricted.
                </p>
                <div className="mt-3 inline-block rounded bg-red-900/40 px-3 py-1 text-xs font-semibold text-red-400">
                  Request Review: 0 Reviews Remaining
                </div>
              </div>
            </div>
          </div>

          <p>
            Your heart drops into your shoes. Your ads stop delivering. The steady stream of customer DMs dries up. Your money is locked in unsold stock sitting in boxes in your room or shop.
          </p>
          <p>
            You try appealing to Meta Support. You get automated, pre-written bot responses telling you that their decision is final. You wonder: <em>"Did my competitor report me? Was my picture bad? Did I say something wrong in my caption?"</em>
          </p>
          <p className="font-bold text-white">
            Here is the blunt truth: In 85% of cases in Nigeria, your ad content wasn’t the problem at all.
          </p>
          <p>
            Meta’s automated algorithms shut you down because of <strong>critical structural flaws in how your Business Manager was set up on Day One</strong>. 
          </p>
          <p>
            Let’s go through the 5 deadly mistakes locking Nigerian vendors out of their accounts—and what a clean, professional architecture looks like.
          </p>
        </article>

        {/* [INTEREST] The 5 Mistakes Breakdown */}
        <section className="my-12 space-y-10">
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF8A2A]">
              Self-Audit Checklist
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
              The 5 Structural Flaws Disabling Nigerian Meta Accounts
            </h2>
          </div>

          {/* MISTAKE 1 */}
          <div className="rounded-2xl border border-white/10 bg-[#0F2F4D]/40 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <Users size={24} />
              </div>
              <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-400">
                Fatal Mistake 01
              </span>
            </div>

            <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
              The "Sole Survivor" Trap: Relying on a Single Personal Facebook Profile
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#C7D6E3] sm:text-base">
              Most vendors create their ad account directly through their personal Facebook account. You are the only admin on your Business Manager, your Facebook Page, your WhatsApp catalog, and your pixel.
            </p>

            <div className="my-4 rounded-xl border border-red-500/20 bg-[#050E1A]/80 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-red-400">Why It Destroys You in Nigeria:</p>
              <p className="mt-1 text-xs leading-relaxed text-[#C7D6E3]">
                If your personal Facebook account gets flagged—whether due to a login from an unfamiliar phone, a delayed National Identity Number (NIN) document verification, or a casual argument in a comment section—<strong>Meta freezes your personal profile</strong>. Because there is no secondary verified admin, your entire business infrastructure is permanently trapped inside. Even Meta Support cannot rescue it.
              </p>
            </div>

            <div className="mt-4 border-t border-white/10 pt-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#FF8A2A]">
                The VerveScale Day-One Fix:
              </h4>
              <ul className="mt-2 space-y-2 text-xs text-[#C7D6E3] sm:text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                  <span>Configure a minimum of 2 separate verified Business Admins with full executive control.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                  <span>Connect an external System User / Agency Partner access layer as an emergency backdoor.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* MISTAKE 2 */}
          <div className="rounded-2xl border border-white/10 bg-[#0F2F4D]/40 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <CreditCard size={24} />
              </div>
              <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-400">
                Fatal Mistake 02
              </span>
            </div>

            <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
              The Payment Decline Death Spiral: Bank Gateway Mismatches
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#C7D6E3] sm:text-base">
              Because of Central Bank of Nigeria (CBN) restrictions on international spend on Naira debit cards, vendors frequently attempt to add local cards to a postpaid USD ad account. The card declines. You retry 3 times. You borrow another card. It declines again.
            </p>

            <div className="my-4 rounded-xl border border-red-500/20 bg-[#050E1A]/80 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-red-400">Why It Destroys You in Nigeria:</p>
              <p className="mt-1 text-xs leading-relaxed text-[#C7D6E3]">
                Meta’s automated fraud detection software considers 3 consecutive card declines from developing countries as <strong>stolen card / suspicious payment activity</strong>. The ad account is immediately slapped with a "Payment Activity Flag"—which has the lowest appeal success rate of any violation on Meta.
              </p>
            </div>

            <div className="mt-4 border-t border-white/10 pt-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#FF8A2A]">
                The VerveScale Day-One Fix:
              </h4>
              <ul className="mt-2 space-y-2 text-xs text-[#C7D6E3] sm:text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                  <span>Build the account with a pre-funded local Naira wallet structure (PayU/Naira debit), or a certified USD virtual billing card tailored for Meta.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                  <span>Never cycle through failing cards; establish a tested backup payment method from inception.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* MISTAKE 3 */}
          <div className="rounded-2xl border border-white/10 bg-[#0F2F4D]/40 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <Globe size={24} />
              </div>
              <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-400">
                Fatal Mistake 03
              </span>
            </div>

            <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
              The Unverified Domain &amp; Orphaned Pixel Blindspot
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#C7D6E3] sm:text-base">
              You setup a store on Shopify, Bumpa, Selar, or WooCommerce. You paste your Pixel code through a basic plugin, and you begin running purchase conversion ads without verifying your domain inside Meta Business Settings.
            </p>

            <div className="my-4 rounded-xl border border-red-500/20 bg-[#050E1A]/80 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-red-400">Why It Destroys You in Nigeria:</p>
              <p className="mt-1 text-xs leading-relaxed text-[#C7D6E3]">
                Since the iOS 14+ privacy rollout, Meta strictly enforces Domain Verification via DNS TXT records. Unverified domains cannot properly configure Aggregated Event Measurement. This means Meta is practically blind to your purchases, resulting in skyrocketing Cost Per Acquisition (CPA). Worse: any rogue user can register your unverified domain in their own Business Manager and block you from advertising your own website.
              </p>
            </div>

            <div className="mt-4 border-t border-white/10 pt-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#FF8A2A]">
                The VerveScale Day-One Fix:
              </h4>
              <ul className="mt-2 space-y-2 text-xs text-[#C7D6E3] sm:text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                  <span>Configure server-level DNS TXT verification on your domain host (Namecheap, Whogohost, Cloudflare).</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                  <span>Map the 8 standard conversion events (Purchase, AddToCart, ViewContent, Lead) in Events Manager.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* MISTAKE 4 */}
          <div className="rounded-2xl border border-white/10 bg-[#0F2F4D]/40 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <Zap size={24} />
              </div>
              <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-400">
                Fatal Mistake 04
              </span>
            </div>

            <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
              The "Boost Post" Habit: Running Ads Without a Business Portfolio
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#C7D6E3] sm:text-base">
              You post a reel or carousel on Instagram and click the convenient blue "Boost Post" button directly on your phone.
            </p>

            <div className="my-4 rounded-xl border border-red-500/20 bg-[#050E1A]/80 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-red-400">Why It Destroys You in Nigeria:</p>
              <p className="mt-1 text-xs leading-relaxed text-[#C7D6E3]">
                The Boost Post button generates an ad account tied to your personal mobile app session rather than a clean Meta Business Portfolio. These loose accounts don't support custom retargeting funnels, excluded audiences, or Conversions API. When an automated flag hits this personal ad account, it often damages your Instagram account's organic reach and blocks you from boosting anything ever again.
              </p>
            </div>

            <div className="mt-4 border-t border-white/10 pt-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#FF8A2A]">
                The VerveScale Day-One Fix:
              </h4>
              <ul className="mt-2 space-y-2 text-xs text-[#C7D6E3] sm:text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                  <span>House your Instagram page, WhatsApp Business API, and Ad Account under one verified Business Portfolio.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                  <span>Deploy ads only through Meta Ads Manager with full audience segmentation and exclusion parameters.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* MISTAKE 5 */}
          <div className="rounded-2xl border border-white/10 bg-[#0F2F4D]/40 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <Lock size={24} />
              </div>
              <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-400">
                Fatal Mistake 05
              </span>
            </div>

            <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
              Skipping Two-Factor Authentication (2FA) &amp; Business Security Protocols
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#C7D6E3] sm:text-base">
              You or your staff log in without authenticator app 2FA, or you leave Business Manager security settings set to "No One" because typing in 6-digit codes feels like a hassle.
            </p>

            <div className="my-4 rounded-xl border border-red-500/20 bg-[#050E1A]/80 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-red-400">Why It Destroys You in Nigeria:</p>
              <p className="mt-1 text-xs leading-relaxed text-[#C7D6E3]">
                Nigeria is categorized in Meta’s highest-risk fraud tier. The moment a login occurs without 2FA or from an unrecognized network address, the algorithm triggers an immediate preventative security freeze. If hackers infiltrate your account, they run thousands of dollars in illegal ads on your card, and Meta blacklists your name and IP address permanently.
              </p>
            </div>

            <div className="mt-4 border-t border-white/10 pt-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#FF8A2A]">
                The VerveScale Day-One Fix:
              </h4>
              <ul className="mt-2 space-y-2 text-xs text-[#C7D6E3] sm:text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                  <span>Enforce mandatory Two-Factor Authentication across all team members in Business Settings.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                  <span>Complete Business Info compliance (Legal business name, address, tax/CAC details) so Meta’s bots recognize you as an authentic commercial entity.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* [DESIRE] The Transformation & The Solution */}
        <section className="my-16 overflow-hidden rounded-3xl border border-[#FF8A2A]/40 bg-gradient-to-b from-[#0A2340] to-[#050E1A] p-6 shadow-2xl sm:p-10">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF8A2A]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF8A2A]">
              <Sparkles size={14} /> The Peace of Mind You Deserve
            </span>
            <h2 className="mt-4 text-2xl font-black text-white sm:text-4xl">
              Stop Gambling With Your Business. Get Your Meta Setup Done Right.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#C7D6E3] sm:text-base">
              You shouldn't have to stay awake at night worrying if your ad account will be disabled tomorrow. With the right foundation, you can scale your campaigns with complete confidence.
            </p>
          </div>

          {/* [PICTORIAL 2: THE SOLUTION & ASSET PACKAGE] */}
          <figure className="my-8 overflow-hidden rounded-2xl border border-[#FF8A2A]/30 bg-[#050E1A]/80 shadow-xl">
            <img
              src={setupPackageImg}
              alt="VerveScale Digital Ad Setup Package showcase with verified Meta Business Portfolio and green security shield"
              className="w-full object-cover"
            />
            <figcaption className="bg-[#050E1A] p-4 text-center text-xs leading-relaxed text-[#C7D6E3] border-t border-white/5">
              <strong className="text-[#FF8A2A]">The VerveScale Foundation:</strong> Green-shield security verification, verified domain, active Pixel tracking, dual-admin redundancy, and clean Naira billing architecture.
            </figcaption>
          </figure>

          {/* Offer Box Breakdown */}
          <div className="rounded-2xl border border-white/10 bg-[#0F2F4D]/50 p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#FF8A2A]">
                  Our Entry-Level Flagship Service
                </span>
                <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                  VerveScale Ad Setup Package
                </h3>
                <p className="mt-1 text-xs text-[#C7D6E3]">
                  Everything your business needs to run compliant, high-converting Meta Ads without fear of bans.
                </p>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-xs uppercase text-[#8A9DB0]">One-Time Fee</span>
                <div className="text-3xl font-black text-white sm:text-4xl">₦20,000</div>
                <span className="text-[11px] font-medium text-emerald-400">Zero recurring charges</span>
              </div>
            </div>

            {/* Inclusions Grid */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                {
                  t: "Meta Business Portfolio Architecture",
                  d: "Clean separation of your personal life from your business assets.",
                },
                {
                  t: "Redundant Dual-Admin Matrix",
                  d: "Never get locked out if one personal Facebook account has issues.",
                },
                {
                  t: "DNS Domain Verification",
                  d: "TXT record integration on your domain registrar for green-shield trust.",
                },
                {
                  t: "Meta Pixel & Event Tracking Check",
                  d: "Ensure purchase & lead events fire cleanly with zero double-counting.",
                },
                {
                  t: "Naira & USD Payment Gateway Setup",
                  d: "Tested billing configuration that prevents automated payment flags.",
                },
                {
                  t: "Asset Ownership & Handover Dossier",
                  d: "Step-by-step documentation. You own 100% of your assets—not us.",
                },
              ].map((item) => (
                <div key={item.t} className="flex items-start gap-3 rounded-xl bg-[#050E1A]/60 p-3.5">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#FF8A2A]" />
                  <div>
                    <h4 className="text-sm font-bold text-white">{item.t}</h4>
                    <p className="mt-0.5 text-xs text-[#C7D6E3]">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contrast: Cost of Ignorance vs Cost of Setup */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-red-500/20 bg-red-950/20 p-4">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-400">
                  <XCircle size={15} /> The Cost of Getting It Wrong
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs text-[#C7D6E3]">
                  <li>• ₦100,000+ in stalled inventory and lost weekly sales</li>
                  <li>• Weeks of frustrating chats with Meta bots</li>
                  <li>• Permanent loss of warm pixel audience data</li>
                  <li>• Blacklisted domain and blocked Instagram page</li>
                </ul>
              </div>

              <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-4">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  <CheckCircle2 size={15} /> The VerveScale Ad Setup Package
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs text-[#C7D6E3]">
                  <li>• ₦20,000 one-time flat investment</li>
                  <li>• Fully verified, compliant business foundation</li>
                  <li>• Zero downtime, zero guesswork</li>
                  <li>• Ready for profitable scaling from Day One</li>
                </ul>
              </div>
            </div>

            {/* [ACTION] High-Converting CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={FLUTTERWAVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF8A2A] to-[#FF5E00] px-6 py-4 text-center text-sm font-bold text-white shadow-xl shadow-orange-600/30 transition hover:brightness-110 active:scale-95"
              >
                <span>Get Your Ad Setup Package (₦20,000)</span>
                <ArrowRight size={18} />
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-[#0A2340] px-6 py-4 text-center text-sm font-bold text-white transition hover:bg-[#0F2F4D]"
              >
                <MessageCircle size={18} className="text-[#25D366]" />
                <span>Talk to Us on WhatsApp</span>
              </a>
            </div>

            <p className="mt-3 text-center text-xs text-[#8A9DB0]">
              🔒 Secure checkout via Flutterwave. Once payment is confirmed, our engineering team contacts you within 2 hours to begin setup.
            </p>
          </div>
        </section>

        {/* Social Proof / Reviews */}
        <section className="my-12">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF8A2A]">
              Real Feedback
            </span>
            <h3 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
              What Nigerian Vendors Say About Our Setup
            </h3>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#0F2F4D]/40 p-6">
              <div className="flex gap-1 text-[#FF8A2A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="#FF8A2A" />
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#C7D6E3] sm:text-sm">
                "I had lost two ad accounts in 2025 and was genuinely terrified of running ads again. VerveScale dismantled my setup, showed me where my domain was conflicting, and built a fresh, dual-admin Business Portfolio. We've been running uninterrupted ads for 4 months straight now without a single warning."
              </p>
              <div className="mt-4 border-t border-white/5 pt-3">
                <p className="text-xs font-bold text-white">Chidinma O.</p>
                <p className="text-[11px] text-[#8A9DB0]">Boutique Owner, Lekki Phase 1, Lagos</p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0F2F4D]/40 p-6">
              <div className="flex gap-1 text-[#FF8A2A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="#FF8A2A" />
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#C7D6E3] sm:text-sm">
                "Best ₦20,000 I've spent in my business. My cards were failing every single week, and I thought my bank was the issue. VerveScale set up the pre-funded Naira gateway, verified my Selar store domain, and handed over clear PDF instructions. Highly recommend them."
              </p>
              <div className="mt-4 border-t border-white/5 pt-3">
                <p className="text-xs font-bold text-white">Tunde A.</p>
                <p className="text-[11px] text-[#8A9DB0]">E-Commerce Brand Founder, Abuja</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="my-12">
          <div className="border-b border-white/10 pb-4">
            <h3 className="text-xl font-extrabold text-white sm:text-2xl">
              Frequently Asked Questions (Cold Audience FAQs)
            </h3>
          </div>

          <div className="mt-6 space-y-4">
            {[
              {
                q: "Is advertising budget (ad spend) included in the ₦20,000?",
                a: "No. Ad spend is paid directly by you to Meta. This ensures 100% transparency so you always see exactly what Meta charges versus our service fee. The ₦20,000 covers our complete technical configuration, domain verification, payment gateway integration, and security architecture.",
              },
              {
                q: "How fast is the setup completed?",
                a: "Once you complete your payment and provide the necessary business details, our team configures, tests, and hands over your verified setup within 24 to 48 hours.",
              },
              {
                q: "What if my existing personal Facebook account is already restricted?",
                a: "We assess your current profile state. If an existing asset is permanently locked by Meta, we guide you through deploying a clean, legally unlinked Business Portfolio with compliant identity credentials so you can start fresh without triggering algorithmic lineage bans.",
              },
              {
                q: "Do you keep access to my business afterwards?",
                a: "No. You receive full, exclusive executive ownership. We provide a detailed handover document showing you how to manage your permissions. If you choose to hire us later for full campaign management, you simply grant agency partner access.",
              },
            ].map((faq) => (
              <div key={faq.q} className="rounded-xl border border-white/10 bg-[#0F2F4D]/30 p-5">
                <h4 className="flex items-start gap-2.5 text-sm font-bold text-white sm:text-base">
                  <HelpCircle size={18} className="mt-0.5 shrink-0 text-[#FF8A2A]" />
                  <span>{faq.q}</span>
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#C7D6E3] sm:text-sm pl-7">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA Bar */}
        <section className="my-16 rounded-3xl border border-[#FF8A2A]/40 bg-[#0A2340] p-8 text-center sm:p-12">
          <h2 className="text-2xl font-black text-white sm:text-3xl">
            Don't Wait For The Red Banner To Hit Your Screen
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#C7D6E3]">
            Protect your business, prevent payment flags, and get your Meta advertising foundation set up cleanly today.
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={FLUTTERWAVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF8A2A] to-[#FF5E00] px-8 py-4 text-sm font-bold text-white shadow-xl shadow-orange-600/30 transition hover:brightness-110 sm:w-auto"
            >
              <span>Get the Ad Setup Package — ₦20,000</span>
              <ArrowRight size={16} />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-transparent px-6 py-4 text-sm font-bold text-white transition hover:bg-white/5 sm:w-auto"
            >
              <MessageCircle size={18} className="text-[#25D366]" />
              <span>Chat on WhatsApp (0813 583 1548)</span>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#030A13] text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-[#8A9DB0] sm:flex-row sm:px-6">
          <div className="flex items-center gap-3">
            <img src={footerLogo} alt="VerveScale Digital" className="h-8 w-auto object-contain" />
            <span>© 2026 VerveScale Digital. Premium Media Buying.</span>
          </div>
          <div className="flex gap-4">
            <a href="/" className="hover:text-white transition">Home</a>
            <a href="https://wa.me/2348135831548" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">WhatsApp</a>
            <a href="mailto:miraabel32@gmail.com" className="hover:text-white transition">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
