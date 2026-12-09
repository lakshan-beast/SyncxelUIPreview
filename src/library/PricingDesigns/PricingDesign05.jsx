// // PricingMinimalCTA.jsx
// import React from "react";
// import { FiCheck, FiArrowRight } from "react-icons/fi";
// import { motion } from "framer-motion";

// export default function PricingMinimalCTA() {
//   return (
//     <section className="relative overflow-hidden bg-neutral-950 py-28 px-6 text-white">
//       <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.15),transparent_65%)]" />
//       <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative mx-auto max-w-2xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-10 text-center backdrop-blur-2xl md:p-14">
//         <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-violet-300 uppercase">Lifetime Deal</span>
//         <h2 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">One payment. <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Forever access.</span></h2>
//         <p className="mx-auto mt-4 max-w-md text-zinc-400">Get every current and future UI pack, lifetime updates, and community access — no subscriptions.</p>
//         <p className="mt-8 text-6xl font-extrabold tracking-tight">$49</p>
//         <p className="mt-1 text-sm text-zinc-500">one-time · normally $99</p>
//         <a href="#buy" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 py-4 text-sm font-semibold shadow-lg shadow-violet-950/50 transition hover:opacity-90 md:w-auto md:px-10">
//           Get Lifetime Access <FiArrowRight />
//         </a>
//         <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-zinc-500">
//           {["30-day refund", "Instant download", "Lifetime updates"].map((t) => (
//             <span key={t} className="flex items-center gap-1.5"><FiCheck className="text-emerald-400" />{t}</span>
//           ))}
//         </div>
//       </motion.div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Dynamic Pricing Tables Pack (Design 05: Lifetime Pass)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Dribbble-grade asymmetric split-vault card with subtle conic border sheen
 *   - Interactive Solo vs. Team/Agency license switcher with spring layoutId pill
 *   - Working collapsible Promo Code drawer with instant discount recalculation
 *   - 2-column deliverable checklist, trust badges & tabular-nums price readout
 *   - Iframe-safe CTA handling, full ARIA accessibility & top-level config block
 * ============================================================================
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCheck,
  FiArrowRight,
  FiShield,
  FiDownload,
  FiRefreshCw,
  FiTag,
  FiLock,
  FiAward,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize offer copy, license tiers & promo code
// ============================================================================

const OFFER_CONFIG = {
  eyebrow: "All-Access Founder Pass",
  scarcityTag: "Limited Batch",
  headingPrimary: "One payment.",
  headingAccent: "Forever access.",
  subtitle:
    "Unlock every current and future UI pack, production-ready React codebase, and lifetime updates with a single one-time payment.",
  ctaText: "Get Instant Lifetime Access",
  ctaHref: "#buy-lifetime",
  billingNote: "One-time payment • Zero recurring subscriptions",
  securityNote: "256-bit SSL encrypted checkout • Instant ZIP & Git access",
};

const LICENSE_TIERS = [
  {
    id: "solo",
    label: "Solo Builder",
    seatSummary: "1 Developer • Unlimited personal & client sites",
    price: 49,
    originalPrice: 149,
    savingsBadge: "SAVE 67%",
  },
  {
    id: "team",
    label: "Team / Agency",
    seatSummary: "Up to 10 Developers • Shared studio repository",
    price: 99,
    originalPrice: 299,
    savingsBadge: "SAVE 67%",
  },
];

const PROMO_CONFIG = {
  sampleCode: "LAUNCH15",
  discountPercent: 15,
};

const DELIVERABLES_LIST = [
  "All 8 UI Packs (40+ Components)",
  "React 19 + Tailwind CSS v4 Ready",
  "Lifetime Future Pack Drops",
  "Unlimited Client Projects",
  "Framer Motion Physics Included",
  "Zero Attribution Required",
];

const GUARANTEE_BADGES = [
  { icon: FiRefreshCw, text: "30-day money-back guarantee" },
  { icon: FiDownload, text: "Instant source download" },
  { icon: FiShield, text: "Lifetime updates included" },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function PricingMinimalCTA() {
  const [selectedTierId, setSelectedTierId] = useState("solo");
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);
  const [checkoutTriggered, setCheckoutTriggered] = useState(false);

  const activeTier =
    LICENSE_TIERS.find((t) => t.id === selectedTierId) || LICENSE_TIERS[0];

  // Calculate final price if promo code is active
  const finalPrice = promoApplied
    ? Math.round(activeTier.price * (1 - PROMO_CONFIG.discountPercent / 100))
    : activeTier.price;

  // [HANDLER]: Apply promo code validation
  const handleApplyPromo = (e) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) return;

    if (cleaned === PROMO_CONFIG.sampleCode) {
      setPromoApplied(true);
      setPromoError(false);
    } else {
      setPromoError(true);
      setPromoApplied(false);
    }
  };

  // [HANDLER]: One-click apply sample promo pill
  const handleQuickApplySample = () => {
    setPromoInput(PROMO_CONFIG.sampleCode);
    setPromoApplied(true);
    setPromoError(false);
  };

  // [HANDLER]: Iframe-safe checkout action
  const handleCheckout = (e) => {
    if (OFFER_CONFIG.ctaHref.startsWith("#")) {
      e.preventDefault();
      setCheckoutTriggered(true);
      setTimeout(() => setCheckoutTriggered(false), 2600);

      const target = document.querySelector(OFFER_CONFIG.ctaHref);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="lifetime-deal"
      aria-labelledby="lifetime-vault-heading"
      className="relative overflow-hidden bg-[#040406] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-white font-sans select-none border-t border-white/[0.07]">
      {/* Ambient Radial Stage Glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.16),transparent_60%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[640px] h-[240px] bg-fuchsia-600/10 blur-[140px] pointer-events-none rounded-full"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-4xl">
        {/* Outer Subtle Gradient Rim Wrapper */}
        <div className="relative rounded-[2rem] p-[1px] bg-gradient-to-b from-violet-400/35 via-white/10 to-white/[0.04] shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
          {/* Main Vault Surface */}
          <div className="relative rounded-[calc(2rem-1px)] bg-[#0a0a0f]/95 backdrop-blur-2xl p-6 sm:p-10 lg:p-12 overflow-hidden">
            {/* Subtle Architectural Grid Texture */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* ==================== LEFT COLUMN: OFFER & DELIVERABLES (7 Cols) ==================== */}
              <div className="lg:col-span-7 space-y-6 text-left">
                {/* Eyebrow Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-mono text-violet-300">
                  <FiAward className="w-3.5 h-3.5 text-violet-400" />
                  <span className="uppercase tracking-wider font-semibold">
                    {OFFER_CONFIG.eyebrow}
                  </span>
                  <span className="text-violet-500">•</span>
                  <span className="text-fuchsia-300">
                    {OFFER_CONFIG.scarcityTag}
                  </span>
                </div>

                {/* Headline & Value Proposition */}
                <div className="space-y-3">
                  <h2
                    id="lifetime-vault-heading"
                    className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.06]">
                    {OFFER_CONFIG.headingPrimary}{" "}
                    <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-300 bg-clip-text text-transparent block sm:inline">
                      {OFFER_CONFIG.headingAccent}
                    </span>
                  </h2>

                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                    {OFFER_CONFIG.subtitle}
                  </p>
                </div>

                {/* Interactive License Tier Toggle */}
                <div className="space-y-2 pt-1">
                  <div
                    role="group"
                    aria-label="Select license type"
                    className="inline-flex items-center rounded-full bg-white/[0.04] border border-white/10 p-1 relative">
                    {LICENSE_TIERS.map((tier) => {
                      const isActive = selectedTierId === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setSelectedTierId(tier.id)}
                          className={`relative px-4 sm:px-5 py-2 rounded-full text-xs font-semibold transition-colors z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                            isActive
                              ? "text-zinc-950"
                              : "text-zinc-400 hover:text-white"
                          }`}>
                          {isActive && (
                            <motion.div
                              layoutId="lifetime-license-pill"
                              className="absolute inset-0 bg-white rounded-full shadow-xs -z-10"
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 32,
                              }}
                            />
                          )}
                          {tier.label}
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-xs font-mono text-zinc-400 pl-1">
                    {activeTier.seatSummary}
                  </p>
                </div>

                {/* 2-Column Deliverable Checklist */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 pt-4 border-t border-white/[0.08]">
                  {DELIVERABLES_LIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs sm:text-[13px] text-zinc-200">
                      <span className="w-4 h-4 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                        <FiCheck className="w-2.5 h-2.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ==================== RIGHT COLUMN: CHECKOUT TICKET CARD (5 Cols) ==================== */}
              <div className="lg:col-span-5 rounded-3xl bg-white/[0.035] border border-white/10 p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-inner">
                {/* Top Savings Badge */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                    {activeTier.label}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold">
                    {promoApplied
                      ? `EXTRA ${PROMO_CONFIG.discountPercent}% OFF`
                      : activeTier.savingsBadge}
                  </span>
                </div>

                {/* Price Readout */}
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xl font-semibold text-zinc-500 line-through [font-variant-numeric:tabular-nums]">
                      ${activeTier.originalPrice}
                    </span>

                    <div className="flex items-baseline">
                      <span className="text-2xl font-bold text-violet-300 mr-0.5">
                        $
                      </span>
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={finalPrice}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white [font-variant-numeric:tabular-nums]">
                          {finalPrice}
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    <span className="text-xs font-mono uppercase text-zinc-400">
                      USD
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-zinc-400">
                    {OFFER_CONFIG.billingNote}
                  </p>
                </div>

                {/* Collapsible Promo Code Drawer */}
                <div className="pt-2 border-t border-white/[0.08]">
                  {!promoOpen && !promoApplied ? (
                    <button
                      type="button"
                      onClick={() => setPromoOpen(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-violet-300 hover:text-violet-200 transition-colors cursor-pointer">
                      <FiTag className="w-3.5 h-3.5" />
                      <span>Have a promo code?</span>
                    </button>
                  ) : promoApplied ? (
                    <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono text-emerald-300">
                      <span>Code {PROMO_CONFIG.sampleCode} applied!</span>
                      <button
                        type="button"
                        onClick={() => {
                          setPromoApplied(false);
                          setPromoInput("");
                        }}
                        className="text-[10px] underline hover:text-white cursor-pointer">
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyPromo} className="space-y-2">
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => {
                            setPromoInput(e.target.value);
                            if (promoError) setPromoError(false);
                          }}
                          placeholder={`Try ${PROMO_CONFIG.sampleCode}`}
                          className="w-full min-w-0 px-3 py-2 rounded-xl bg-black/50 border border-white/15 focus:border-violet-400 text-xs font-mono uppercase text-white placeholder:text-zinc-500 outline-none"
                        />
                        <button
                          type="submit"
                          className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors shrink-0 cursor-pointer">
                          Apply
                        </button>
                      </div>

                      <div className="flex items-center justify-between text-[11px]">
                        {promoError ? (
                          <span className="text-rose-400 font-mono">
                            Invalid code
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={handleQuickApplySample}
                            className="text-violet-300 hover:underline font-mono cursor-pointer">
                            Click to apply {PROMO_CONFIG.sampleCode}
                          </button>
                        )}
                      </div>
                    </form>
                  )}
                </div>

                {/* Primary Checkout CTA Button */}
                <div className="space-y-3">
                  <a
                    href={OFFER_CONFIG.ctaHref}
                    onClick={handleCheckout}
                    className={`w-full py-4 px-6 rounded-2xl text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      checkoutTriggered
                        ? "bg-emerald-400 text-zinc-950"
                        : "bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 hover:brightness-110 text-white shadow-[0_12px_30px_rgba(139,92,246,0.35)]"
                    }`}>
                    <span>
                      {checkoutTriggered
                        ? `Checkout Ready ($${finalPrice}) ✓`
                        : OFFER_CONFIG.ctaText}
                    </span>
                    {!checkoutTriggered && (
                      <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                    )}
                  </a>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500 text-center">
                    <FiLock className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{OFFER_CONFIG.securityNote}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* ==================== BOTTOM GUARANTEE STRIP ==================== */}
            <div className="relative z-10 mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-center sm:justify-between gap-4 text-xs text-zinc-400">
              {GUARANTEE_BADGES.map((badge) => {
                const IconComponent = badge.icon;
                return (
                  <div key={badge.text} className="flex items-center gap-2">
                    <IconComponent
                      className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{badge.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
