/**
 * ============================================================================
 * Syncxel Studio — High-Converting Hero Sections Pack (Design 02: Light SaaS)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Crisp pure-white & slate split-screen SaaS / Fintech hero (Stripe / Attio style)
 *   - Interactive work-email demo capture bar with validation & confirmation state
 *   - Layered floating product card stack with 3 interactive metric views
 *     (Net Revenue, Global Payouts, Treasury Yield) & live payout simulator
 *   - Zero external image dependencies, tabular-nums & top-level config block
 * ============================================================================
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowRight,
  FiCheck,
  FiCheckCircle,
  FiTrendingUp,
  FiGlobe,
  FiShield,
  FiSend,
  FiDollarSign,
  FiActivity,
  FiLayers,
  FiZap,
  FiLock,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize badge, headline, form & live metrics
// ============================================================================

const HERO_CONFIG = {
  eyebrowBadge: "Series B • Now Processing $4.2B Annually",
  headlineLine1: "Financial infrastructure",
  headlineAccent: "built for modern scale.",
  subtitle:
    "Automate global revenue recognition, multi-currency payouts, and real-time treasury yield from a single unified API and executive dashboard.",
  emailPlaceholder: "founder@company.com",
  ctaButtonText: "Request Live Demo",
  trustHighlights: [
    "No credit card required",
    "SOC2 Type II & PCI-DSS Level 1",
    "15-minute developer setup",
  ],
};

const DASHBOARD_VIEWS = [
  {
    id: "revenue",
    label: "Net Revenue",
    metricTitle: "Monthly Recurring Revenue",
    mainValue: "$284,950.00",
    deltaBadge: "+32.4% MoM",
    subMetric1Label: "Net Dollar Retention",
    subMetric1Value: "138%",
    subMetric2Label: "Failed Payment Recovery",
    subMetric2Value: "$19,420",
    chartPath: "M0 76 Q 55 66, 110 54 T 220 36 T 330 18 T 400 8",
    recentEvents: [
      { entity: "Acme Enterprise Ltd", tag: "Annual Plan", amount: "+$14,400" },
      { entity: "Kinetix Robotics", tag: "Usage Tier 3", amount: "+$6,850" },
    ],
  },
  {
    id: "payouts",
    label: "Global Payouts",
    metricTitle: "24-Hour Settlement Volume",
    mainValue: "$1,420,800",
    deltaBadge: "135+ Currencies",
    subMetric1Label: "Avg FX Spread",
    subMetric1Value: "0.08%",
    subMetric2Label: "Instant Rails",
    subMetric2Value: "SEPA • FedNow",
    chartPath: "M0 82 Q 65 55, 130 60 T 250 30 T 340 20 T 400 10",
    recentEvents: [
      { entity: "Berlin Engineering Hub", tag: "EUR Wire", amount: "€42,000" },
      { entity: "Tokyo Cloud Partners", tag: "JPY Instant", amount: "¥3.2M" },
    ],
  },
  {
    id: "treasury",
    label: "Treasury Yield",
    metricTitle: "Idle Operating Liquidity",
    mainValue: "$3,850,000",
    deltaBadge: "5.12% APY",
    subMetric1Label: "Monthly Yield Earned",
    subMetric1Value: "+$16,426",
    subMetric2Label: "FDIC Sweep Coverage",
    subMetric2Value: "Up to $50M",
    chartPath: "M0 78 Q 80 70, 160 50 T 280 28 T 350 16 T 400 6",
    recentEvents: [
      {
        entity: "US Treasury T-Bill Sweep",
        tag: "Auto-Yield",
        amount: "+$8,210",
      },
      {
        entity: "Operating Reserve Vault",
        tag: "Same-Day ACH",
        amount: "$500,000",
      },
    ],
  },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function HeroLightFintechSplit() {
  const [email, setEmail] = useState("");
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [activeViewId, setActiveViewId] = useState("revenue");
  const [payoutSent, setPayoutSent] = useState(false);

  const currentView =
    DASHBOARD_VIEWS.find((v) => v.id === activeViewId) || DASHBOARD_VIEWS[0];

  // [HANDLER]: Work email capture form submit
  const handleDemoRequest = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDemoSubmitted(true);
  };

  // [HANDLER]: Interactive payout micro-action inside right card
  const handleTriggerPayout = () => {
    if (payoutSent) return;
    setPayoutSent(true);
    setTimeout(() => setPayoutSent(false), 2200);
  };

  return (
    <section
      id="light-fintech-hero"
      aria-labelledby="light-fintech-heading"
      className="relative w-full bg-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-slate-950 overflow-hidden font-sans select-none border-b border-slate-200/80">
      {/* Subtle Architectural Graph Paper & Soft Indigo Aura */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_80%_70%_at_65%_40%,#000_55%,transparent_100%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[620px] h-[480px] bg-gradient-to-bl from-indigo-100/80 via-sky-50/60 to-transparent blur-[110px] pointer-events-none rounded-full"
      />

      <div className="relative mx-auto max-w-7xl z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* ==================== LEFT 6 COLUMNS: EDITORIAL COPY & EMAIL CAPTURE ==================== */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 text-left">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-indigo-50/80 px-3.5 py-1.5 text-xs font-mono font-semibold text-indigo-700">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
              <span>{HERO_CONFIG.eyebrowBadge}</span>
            </div>

            {/* Monumental Crisp Headline */}
            <h1
              id="light-fintech-heading"
              className="text-4xl sm:text-6xl xl:text-[64px] font-extrabold tracking-tight text-slate-950 leading-[1.05]">
              {HERO_CONFIG.headlineLine1}{" "}
              <span className="block bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                {HERO_CONFIG.headlineAccent}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {HERO_CONFIG.subtitle}
            </p>

            {/* Interactive Email Capture Bar */}
            <div className="pt-2 max-w-lg">
              <AnimatePresence mode="wait">
                {!demoSubmitted ? (
                  <motion.form
                    key="email-capture-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleDemoRequest}
                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 rounded-2xl bg-white border border-slate-300/90 shadow-[0_12px_32px_rgba(15,23,42,0.06)] focus-within:border-indigo-600 transition-colors">
                    <label htmlFor="fintech-hero-email" className="sr-only">
                      Work email address
                    </label>
                    <input
                      id="fintech-hero-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={HERO_CONFIG.emailPlaceholder}
                      className="flex-1 bg-transparent px-4 py-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl bg-slate-950 hover:bg-indigo-600 text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 shadow-sm">
                      <span>{HERO_CONFIG.ctaButtonText}</span>
                      <FiArrowRight className="w-4 h-4" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="email-capture-success"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-xs sm:text-sm text-emerald-900">
                      <FiCheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>
                        Sandbox link sent to <strong>{email}</strong>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDemoSubmitted(false);
                        setEmail("");
                      }}
                      className="text-xs font-mono text-emerald-700 underline hover:text-emerald-950 cursor-pointer shrink-0">
                      Reset
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Trust Micro-Checks */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
              {HERO_CONFIG.trustHighlights.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <FiCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </motion.div>

          {/* ==================== RIGHT 6 COLUMNS: FLOATING INTERACTIVE PRODUCT STACK ==================== */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.65,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6 relative">
            {/* Decorative Backplate Card for Depth */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-3 rounded-[2.2rem] bg-gradient-to-tr from-indigo-500/10 via-sky-400/10 to-emerald-400/10 -rotate-1 pointer-events-none"
            />

            {/* Primary Elevated Product Card */}
            <div className="relative rounded-[2rem] bg-white border border-slate-200/90 p-5 sm:p-7 shadow-[0_28px_70px_rgba(15,23,42,0.09)] space-y-6">
              {/* Top Interactive Module Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div
                  role="tablist"
                  aria-label="Preview financial modules"
                  className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/80">
                  {DASHBOARD_VIEWS.map((view) => {
                    const isSelected = activeViewId === view.id;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveViewId(view.id)}
                        className={`relative px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors z-10 cursor-pointer ${
                          isSelected
                            ? "text-slate-950"
                            : "text-slate-500 hover:text-slate-900"
                        }`}>
                        {isSelected && (
                          <motion.div
                            layoutId="light-fintech-card-pill"
                            className="absolute inset-0 bg-white rounded-lg shadow-2xs -z-10"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                          />
                        )}
                        {view.label}
                      </button>
                    );
                  })}
                </div>

                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  <FiLock className="w-3 h-3" />
                  <span>Live Ledger</span>
                </span>
              </div>

              {/* Animated Module Metrics & SVG Sparkline */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentView.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-5">
                  {/* Primary Headline Metric */}
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <span className="text-xs font-mono text-slate-500 block">
                        {currentView.metricTitle}
                      </span>
                      <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 mt-1 block [font-variant-numeric:tabular-nums]">
                        {currentView.mainValue}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-mono font-bold">
                      <FiTrendingUp className="w-3.5 h-3.5" />
                      <span>{currentView.deltaBadge}</span>
                    </span>
                  </div>

                  {/* Smooth Vector Growth Area Chart */}
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
                    <svg
                      viewBox="0 0 400 90"
                      className="w-full h-24 overflow-visible">
                      <defs>
                        <linearGradient
                          id="light-fintech-grad"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1">
                          <stop
                            offset="0%"
                            stopColor="#4f46e5"
                            stopOpacity="0.22"
                          />
                          <stop
                            offset="100%"
                            stopColor="#4f46e5"
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>
                      <path
                        d={`${currentView.chartPath} L 400 90 L 0 90 Z`}
                        fill="url(#light-fintech-grad)"
                      />
                      <motion.path
                        initial={{ pathLength: 0.25 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.55, ease: "easeOut" }}
                        d={currentView.chartPath}
                        fill="none"
                        stroke="#4f46e5"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  {/* Secondary KPI Split Row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-[11px] font-mono text-slate-500 block">
                        {currentView.subMetric1Label}
                      </span>
                      <span className="text-base sm:text-lg font-extrabold text-slate-950 mt-0.5 block [font-variant-numeric:tabular-nums]">
                        {currentView.subMetric1Value}
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-[11px] font-mono text-slate-500 block">
                        {currentView.subMetric2Label}
                      </span>
                      <span className="text-base sm:text-lg font-extrabold text-slate-950 mt-0.5 block [font-variant-numeric:tabular-nums]">
                        {currentView.subMetric2Value}
                      </span>
                    </div>
                  </div>

                  {/* Recent Live Transactions List */}
                  <div className="space-y-2 pt-1">
                    {currentView.recentEvents.map((ev) => (
                      <div
                        key={ev.entity}
                        className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200/80 text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                          <span className="font-semibold text-slate-800 truncate">
                            {ev.entity}
                          </span>
                          <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-500">
                            {ev.tag}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-slate-950 shrink-0">
                          {ev.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Card Action Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[11px] font-mono text-slate-400">
                  API Latency: 14ms • Webhook Ready
                </span>
                <button
                  type="button"
                  onClick={handleTriggerPayout}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    payoutSent
                      ? "bg-emerald-600 text-white"
                      : "bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white"
                  }`}>
                  <FiSend className="w-3 h-3" />
                  <span>
                    {payoutSent ? "Batch Dispatched ✓" : "Simulate Payout"}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
