// // FeaturesTabShowcase.jsx
// "use client";
// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Palette, Zap, ShieldCheck } from "lucide-react";

// const tabs = [
//   {
//     id: "design",
//     icon: Palette,
//     label: "Design System",
//     title: "Tokens that scale",
//     desc: "One source of truth for colors, spacing and typography across every platform.",
//     points: ["Design tokens", "Dark mode", "Figma sync"],
//   },
//   {
//     id: "speed",
//     icon: Zap,
//     label: "Performance",
//     title: "Fast by default",
//     desc: "Edge caching, image optimization and streaming built into every route.",
//     points: ["Edge caching", "Image CDN", "Streaming SSR"],
//   },
//   {
//     id: "security",
//     icon: ShieldCheck,
//     label: "Security",
//     title: "Enterprise-grade",
//     desc: "SSO, audit logs and granular permissions out of the box.",
//     points: ["SSO / SAML", "Audit logs", "RBAC"],
//   },
// ];

// export default function FeaturesTabShowcase() {
//   const [active, setActive] = useState(tabs[0]);
//   return (
//     <section className="mx-auto max-w-5xl px-6 py-28">
//       <h2 className="mb-12 text-center text-4xl font-bold tracking-tight text-white md:text-5xl">
//         One platform,{" "}
//         <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
//           endless possibilities
//         </span>
//       </h2>
//       <div className="mx-auto mb-12 flex w-fit gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur">
//         {tabs.map((t) => (
//           <button
//             key={t.id}
//             onClick={() => setActive(t)}
//             className={`relative flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors ${active.id === t.id ? "text-white" : "text-zinc-400 hover:text-zinc-200"}`}>
//             {active.id === t.id && (
//               <motion.span
//                 layoutId="tab-pill"
//                 className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600"
//                 transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
//               />
//             )}
//             <t.icon className="relative h-4 w-4" />
//             <span className="relative">{t.label}</span>
//           </button>
//         ))}
//       </div>
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={active.id}
//           initial={{ opacity: 0, y: 16 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0, y: -16 }}
//           transition={{ duration: 0.35 }}
//           className="rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900/80 to-zinc-950 p-10 backdrop-blur">
//           <active.icon className="mb-6 h-10 w-10 text-violet-300" />
//           <h3 className="mb-3 text-3xl font-semibold text-white">
//             {active.title}
//           </h3>
//           <p className="mb-8 max-w-xl text-zinc-400">{active.desc}</p>
//           <div className="flex flex-wrap gap-3">
//             {active.points.map((p) => (
//               <span
//                 key={p}
//                 className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-zinc-300">
//                 {p}
//               </span>
//             ))}
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Bento Grid & Feature Sections Pack (Design 04: Light Tabs)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Crisp pure-white & slate architectural light-mode tabbed feature showcase
 *   - Shared-layout Framer Motion spring tab indicator with ArrowLeft/Right A11y
 *   - 3 Live Interactive Tab Canvases:
 *       1) Design Tokens Playground (live accent color & border-radius switcher)
 *       2) Edge Performance Benchmark (interactive latency & cache simulator)
 *       3) Zero-Trust Security RBAC Matrix (live role permission switcher)
 *   - Next.js "use client" compatible, standardized on react-icons
 * ============================================================================
 */

"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSliders,
  FiZap,
  FiShield,
  FiCheck,
  FiArrowRight,
  FiRefreshCw,
  FiLock,
  FiUnlock,
  FiLayers,
  FiActivity,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize section headings, tabs & feature copy
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Unified Platform",
  headingPrimary: "One platform,",
  headingAccent: "endless possibilities.",
  subtitle:
    "Switch between core pillars below to interact directly with live design tokens, edge benchmarks, and role-based access controls.",
};

const FEATURE_TABS = [
  {
    id: "design",
    icon: FiSliders,
    label: "Design System",
    eyebrow: "Multi-Brand Tokens",
    title: "Tokens that scale across every product",
    description:
      "Maintain a single source of truth for colors, border radii, and typographic hierarchy. Push token updates from Figma straight to production React components in seconds.",
    highlights: [
      "Semantic CSS & Tailwind v4 variables",
      "Instant multi-brand theme switching",
      "WCAG AAA contrast-verified palettes",
    ],
    ctaLabel: "Explore Token Specs",
    ctaHref: "#tokens",
  },
  {
    id: "speed",
    icon: FiZap,
    label: "Performance",
    eyebrow: "Sub-20ms Global Edge",
    title: "Fast by default, with zero tuning",
    description:
      "Automatic stale-while-revalidate caching, streaming server components, and smart asset compression built into every route without manual CDN configuration.",
    highlights: [
      "99.6% global edge cache hit ratio",
      "Zero-layout-shift font & image pipeline",
      "Streaming SSR with instant hydration",
    ],
    ctaLabel: "View Edge Benchmarks",
    ctaHref: "#benchmarks",
  },
  {
    id: "security",
    icon: FiShield,
    label: "Security & RBAC",
    eyebrow: "Enterprise Governance",
    title: "Granular permissions out of the box",
    description:
      "Enforce SAML 2.0 SSO, hardware passkeys, and role-based access policies across workspaces with immutable audit trails ready for SOC2 Type II reviews.",
    highlights: [
      "SAML 2.0 SSO & SCIM directory sync",
      "Fine-grained workspace role policies",
      "Real-time cryptographic audit logs",
    ],
    ctaLabel: "Inspect Security Whitepaper",
    ctaHref: "#security",
  },
];

// Interactive preview data for Tab 1 (Design System)
const TOKEN_SWATCHES = [
  {
    name: "Indigo",
    hex: "#4F46E5",
    bgClass: "bg-indigo-600",
    softClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    name: "Emerald",
    hex: "#059669",
    bgClass: "bg-emerald-600",
    softClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    name: "Rose",
    hex: "#E11D48",
    bgClass: "bg-rose-600",
    softClass: "bg-rose-50 text-rose-700 border-rose-200",
  },
];

const TOKEN_RADII = [
  { label: "Sharp", cardClass: "rounded-md", btnClass: "rounded-sm" },
  { label: "Soft", cardClass: "rounded-2xl", btnClass: "rounded-xl" },
  { label: "Pill", cardClass: "rounded-3xl", btnClass: "rounded-full" },
];

// Interactive preview data for Tab 3 (Security RBAC)
const RBAC_ROLES = {
  Owner: [
    { action: "Deploy to Production Edge", allowed: true },
    { action: "Rotate API & Webhook Secrets", allowed: true },
    { action: "Manage Billing & SAML SSO", allowed: true },
  ],
  Developer: [
    { action: "Deploy to Production Edge", allowed: true },
    { action: "Rotate API & Webhook Secrets", allowed: true },
    { action: "Manage Billing & SAML SSO", allowed: false },
  ],
  Viewer: [
    { action: "Deploy to Production Edge", allowed: false },
    { action: "Rotate API & Webhook Secrets", allowed: false },
    { action: "Manage Billing & SAML SSO", allowed: false },
  ],
};

// ============================================================================
// [2] INTERACTIVE TAB PREVIEW CANVASES
// ============================================================================

function DesignTokensPreview() {
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [radiusIdx, setRadiusIdx] = useState(1);

  const activeSwatch = TOKEN_SWATCHES[swatchIdx];
  const activeRadius = TOKEN_RADII[radiusIdx];

  return (
    <div className="w-full rounded-2xl bg-slate-50 border border-slate-200/90 p-5 space-y-5">
      {/* Token Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80">
        {/* Accent Color Swatches */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-500">Accent:</span>
          <div className="flex items-center gap-1.5">
            {TOKEN_SWATCHES.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                onClick={() => setSwatchIdx(idx)}
                aria-label={`Select ${s.name} token`}
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                  s.bgClass
                } ${
                  swatchIdx === idx
                    ? "scale-110 ring-2 ring-offset-2 ring-slate-900"
                    : "opacity-75 hover:opacity-100"
                }`}>
                {swatchIdx === idx && (
                  <FiCheck className="w-3 h-3 text-white" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Border Radius Selector */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200">
          {TOKEN_RADII.map((r, idx) => (
            <button
              key={r.label}
              type="button"
              onClick={() => setRadiusIdx(idx)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                radiusIdx === idx
                  ? "bg-slate-900 text-white font-semibold"
                  : "text-slate-500 hover:text-slate-900"
              }`}>
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Token-Reactive UI Component Preview */}
      <div
        className={`bg-white border border-slate-200/90 p-5 shadow-xs transition-all duration-300 ${activeRadius.cardClass}`}>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 border transition-colors ${activeSwatch.softClass} ${activeRadius.btnClass}`}>
            {activeSwatch.name} • {activeSwatch.hex}
          </span>
          <span className="text-[11px] font-mono text-slate-400">
            radius: {activeRadius.label.toLowerCase()}
          </span>
        </div>

        <h4 className="text-base font-bold text-slate-900">
          Live Component Preview
        </h4>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
          Every surface, badge, and primary action updates instantaneously from
          your centralized token config.
        </p>

        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <span className="text-[11px] font-mono text-slate-400">
            --accent-primary
          </span>
          <span
            className={`px-4 py-2 text-xs font-semibold text-white transition-all duration-300 ${activeSwatch.bgClass} ${activeRadius.btnClass}`}>
            Primary Action
          </span>
        </div>
      </div>
    </div>
  );
}

function PerformanceBenchmarkPreview() {
  const [testing, setTesting] = useState(false);
  const [latency, setLatency] = useState(14);
  const [cacheHit, setCacheHit] = useState("99.6%");

  const handleRunTest = () => {
    if (testing) return;
    setTesting(true);
    setTimeout(() => {
      const samples = [11, 13, 14, 16];
      const rates = ["99.6%", "99.8%", "99.7%"];
      setLatency(samples[Math.floor(Math.random() * samples.length)]);
      setCacheHit(rates[Math.floor(Math.random() * rates.length)]);
      setTesting(false);
    }, 750);
  };

  return (
    <div className="w-full rounded-2xl bg-slate-50 border border-slate-200/90 p-5 space-y-5">
      <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-slate-200/80">
        <div className="flex items-center gap-2">
          <FiActivity className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-bold text-slate-900">
            Edge Vitals Telemetry
          </span>
        </div>

        <button
          type="button"
          onClick={handleRunTest}
          disabled={testing}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-mono font-semibold text-slate-800 transition-colors cursor-pointer">
          <FiRefreshCw
            className={`w-3 h-3 ${testing ? "animate-spin text-indigo-600" : ""}`}
          />
          <span>{testing ? "Probing..." : "Re-run Probe"}</span>
        </button>
      </div>

      {/* 3 Core Vitals Cards */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 text-center">
          <span className="text-[10px] font-mono uppercase text-slate-400 block">
            Lighthouse
          </span>
          <span className="text-xl sm:text-2xl font-extrabold text-emerald-600 mt-0.5 block">
            100
          </span>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 text-center">
          <span className="text-[10px] font-mono uppercase text-slate-400 block">
            Edge TTFB
          </span>
          <span className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5 block [font-variant-numeric:tabular-nums]">
            {latency}ms
          </span>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 text-center">
          <span className="text-[10px] font-mono uppercase text-slate-400 block">
            Cache Hit
          </span>
          <span className="text-xl sm:text-2xl font-extrabold text-indigo-600 mt-0.5 block [font-variant-numeric:tabular-nums]">
            {cacheHit}
          </span>
        </div>
      </div>

      {/* Edge Route Progress Bars */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-3">
        {[
          { route: "GET /api/v2/workspace", width: "92%", ms: "11ms" },
          { route: "SSR /dashboard/analytics", width: "86%", ms: "18ms" },
        ].map((item) => (
          <div key={item.route} className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono">
              <span className="text-slate-600">{item.route}</span>
              <span className="text-emerald-600 font-semibold">{item.ms}</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: testing ? "35%" : item.width }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SecurityRbacPreview() {
  const [selectedRole, setSelectedRole] = useState("Developer");
  const permissions = RBAC_ROLES[selectedRole];

  return (
    <div className="w-full rounded-2xl bg-slate-50 border border-slate-200/90 p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-200/80">
        <span className="text-xs font-bold text-slate-900">
          Live RBAC Policy Simulator
        </span>

        <div className="flex bg-white p-1 rounded-lg border border-slate-200">
          {Object.keys(RBAC_ROLES).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setSelectedRole(role)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
                selectedRole === role
                  ? "bg-indigo-600 text-white"
                  : "text-slate-500 hover:text-slate-900"
              }`}>
              {role}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        {permissions.map((perm) => (
          <div
            key={perm.action}
            className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 text-xs">
            <span className="font-medium text-slate-800">{perm.action}</span>
            {perm.allowed ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[11px] font-semibold shrink-0">
                <FiUnlock className="w-3 h-3" />
                <span>Allowed</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-500 font-mono text-[11px] shrink-0">
                <FiLock className="w-3 h-3" />
                <span>Restricted</span>
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// [3] MAIN COMPONENT LOGIC
// ============================================================================

export default function FeaturesTabShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);

  const activeTab = FEATURE_TABS[activeIndex];
  const ActiveIcon = activeTab.icon;

  // [HANDLER]: Keyboard Left/Right arrow navigation across tabs (WAI-ARIA)
  const handleTabKeyDown = (e, idx) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % FEATURE_TABS.length;
      setActiveIndex(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + FEATURE_TABS.length) % FEATURE_TABS.length;
      setActiveIndex(prev);
      tabRefs.current[prev]?.focus();
    }
  };

  // [HANDLER]: Iframe-safe anchor link click
  const handleSafeAnchor = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const renderPreviewCanvas = () => {
    if (activeTab.id === "design") return <DesignTokensPreview />;
    if (activeTab.id === "speed") return <PerformanceBenchmarkPreview />;
    return <SecurityRbacPreview />;
  };

  return (
    <section
      id="platform-pillars"
      aria-labelledby="light-tabs-features-heading"
      className="w-full bg-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-slate-900 border-t border-slate-200/80 font-sans select-none">
      <div className="mx-auto max-w-6xl">
        {/* ==================== 1. SECTION HEADER ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-12 text-center max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-mono font-semibold text-indigo-600 uppercase tracking-wider">
            <FiLayers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SECTION_CONFIG.eyebrow}</span>
          </span>

          <h2
            id="light-tabs-features-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.08]">
            {SECTION_CONFIG.headingPrimary}{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              {SECTION_CONFIG.headingAccent}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {SECTION_CONFIG.subtitle}
          </p>
        </motion.div>

        {/* ==================== 2. SPRING SEGMENTED TAB BAR ==================== */}
        <div className="mb-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Platform capabilities"
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-slate-200/90 bg-slate-100/85 p-1.5 shadow-2xs">
            {FEATURE_TABS.map((tab, idx) => {
              const IconComponent = tab.icon;
              const isSelected = activeIndex === idx;

              return (
                <button
                  key={tab.id}
                  ref={(el) => (tabRefs.current[idx] = el)}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative flex items-center gap-2 rounded-xl px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    isSelected
                      ? "text-slate-950"
                      : "text-slate-500 hover:text-slate-900"
                  }`}>
                  {isSelected && (
                    <motion.span
                      layoutId="light-feature-tab-pill"
                      className="absolute inset-0 rounded-xl bg-white border border-slate-200/80 shadow-xs"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                    />
                  )}
                  <IconComponent
                    aria-hidden="true"
                    className={`relative z-10 h-4 w-4 ${
                      isSelected ? "text-indigo-600" : "text-slate-400"
                    }`}
                  />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ==================== 3. SPLIT FEATURE PANEL & LIVE PREVIEW ==================== */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            role="tabpanel"
            id={`panel-${activeTab.id}`}
            aria-labelledby={`tab-${activeTab.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[2rem] border border-slate-200/90 bg-white p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(15,23,42,0.05)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left 6 Columns: Narrative & Highlights */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200/80 text-indigo-600 flex items-center justify-center">
                    <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-600">
                    {activeTab.eyebrow}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 leading-tight">
                  {activeTab.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeTab.description}
                </p>

                <ul className="space-y-3 pt-2 border-t border-slate-100">
                  {activeTab.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                      <span className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                        <FiCheck className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <a
                    href={activeTab.ctaHref}
                    onClick={(e) => handleSafeAnchor(e, activeTab.ctaHref)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors group">
                    <span>{activeTab.ctaLabel}</span>
                    <FiArrowRight
                      aria-hidden="true"
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </div>

              {/* Right 6 Columns: Live Interactive Sandbox */}
              <div className="lg:col-span-6">{renderPreviewCanvas()}</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
