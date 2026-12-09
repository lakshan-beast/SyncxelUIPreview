// // FeaturesSpotlightBento.jsx
// "use client";
// import { useRef } from "react";
// import { motion } from "framer-motion";
// import { Zap, Shield, Globe, Layers, Sparkles } from "lucide-react";

// const features = [
//   {
//     icon: Zap,
//     title: "Lightning Fast",
//     desc: "Edge-rendered experiences with sub-50ms interactions.",
//     span: "md:col-span-2 md:row-span-2",
//   },
//   {
//     icon: Shield,
//     title: "Secure by Default",
//     desc: "SOC2-ready infrastructure and end-to-end encryption.",
//     span: "",
//   },
//   {
//     icon: Globe,
//     title: "Global Edge",
//     desc: "Deployed across 35+ regions worldwide.",
//     span: "",
//   },
//   {
//     icon: Layers,
//     title: "Composable",
//     desc: "Mix and match blocks without lock-in.",
//     span: "md:col-span-2",
//   },
//   {
//     icon: Sparkles,
//     title: "AI Native",
//     desc: "Built-in copilots for every workflow.",
//     span: "",
//   },
// ];

// function SpotlightCard({ f, i }) {
//   const ref = useRef(null);
//   const onMove = (e) => {
//     const r = ref.current.getBoundingClientRect();
//     ref.current.style.setProperty("--x", `${e.clientX - r.left}px`);
//     ref.current.style.setProperty("--y", `${e.clientY - r.top}px`);
//   };
//   return (
//     <motion.div
//       ref={ref}
//       onPointerMove={onMove}
//       initial={{ opacity: 0, y: 24 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: "-80px" }}
//       transition={{
//         duration: 0.6,
//         delay: i * 0.08,
//         ease: [0.21, 0.47, 0.32, 0.98],
//       }}
//       className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl ${f.span}`}>
//       <div
//         className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
//         style={{
//           background:
//             "radial-gradient(400px circle at var(--x) var(--y), rgba(139,92,246,0.15), transparent 70%)",
//         }}
//       />
//       <div className="relative">
//         <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10 ring-1 ring-white/10">
//           <f.icon className="h-6 w-6 text-violet-300" />
//         </div>
//         <h3 className="mb-2 text-xl font-semibold tracking-tight text-white">
//           {f.title}
//         </h3>
//         <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
//           {f.desc}
//         </p>
//       </div>
//     </motion.div>
//   );
// }

// export default function FeaturesSpotlightBento() {
//   return (
//     <section className="relative mx-auto max-w-7xl px-6 py-28">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         className="mx-auto mb-16 max-w-2xl text-center">
//         <span className="mb-4 inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-violet-300 uppercase">
//           Features
//         </span>
//         <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
//           Everything you need to{" "}
//           <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
//             ship faster
//           </span>
//         </h2>
//       </motion.div>
//       <div className="grid auto-rows-[220px] grid-cols-1 gap-4 md:grid-cols-4">
//         {features.map((f, i) => (
//           <SpotlightCard key={f.title} f={f} i={i} />
//         ))}
//       </div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Bento Grid & Feature Sections Pack (Design 01: Spotlight)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Cursor-tracking radial spotlight glow across asymmetric Bento cards
 *   - Interactive Edge Latency Benchmark widget (US / EU / APAC region switcher)
 *   - Interactive Multi-Framework SDK Code Snippet card with one-click copy
 *   - Security compliance badges, AI workflow tags & Next.js "use client" ready
 *   - Standardized on react-icons with isolated top-level configuration
 * ============================================================================
 */

"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiZap,
  FiShield,
  FiGlobe,
  FiLayers,
  FiCpu,
  FiCheck,
  FiCopy,
  FiActivity,
  FiLock,
  FiTerminal,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize section headings, benchmarks & snippets
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Core Architecture",
  headingPrimary: "Everything you need to",
  headingAccent: "ship faster.",
  subtitle:
    "Engineered from the ground up with sub-50ms edge execution, zero-trust security, and composable primitives built for modern teams.",
};

const EDGE_REGIONS = [
  {
    id: "us-east",
    label: "US-East",
    city: "Virginia, USA",
    latencyMs: 14,
    barPercent: 94,
    status: "Optimal",
  },
  {
    id: "eu-central",
    label: "EU-Central",
    city: "Frankfurt, DE",
    latencyMs: 21,
    barPercent: 88,
    status: "Optimal",
  },
  {
    id: "ap-northeast",
    label: "AP-Tokyo",
    city: "Tokyo, JP",
    latencyMs: 29,
    barPercent: 82,
    status: "Optimal",
  },
];

const SDK_SNIPPETS = {
  React: `import { createEdgeClient } from '@syncxel/sdk';\n\nconst edge = createEdgeClient({ region: 'auto' });\nconst data = await edge.query('/v1/telemetry');`,
  "Next.js": `export const runtime = 'edge';\n\nexport async function GET() {\n  return Response.json({ latency: '14ms', ok: true });\n}`,
  Node: `import { Gateway } from '@syncxel/node';\n\nconst gw = new Gateway(process.env.API_KEY);\nawait gw.dispatch({ event: 'deploy.ready' });`,
};

const SECURITY_PILLS = [
  "SOC2 Type II",
  "AES-256-GCM",
  "SAML 2.0 SSO",
  "GDPR Ready",
];

const GLOBAL_NODES = [
  { region: "North America", count: "14 PoPs" },
  { region: "Europe & UK", count: "11 PoPs" },
  { region: "Asia-Pacific", count: "10 PoPs" },
];

// ============================================================================
// [2] REUSABLE CURSOR-TRACKING SPOTLIGHT SHELL
// ============================================================================

function SpotlightCard({ children, className = "", delay = 0 }) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b10]/90 p-6 sm:p-8 backdrop-blur-xl transition-colors duration-300 hover:border-violet-400/35 ${className}`}>
      {/* Dynamic Cursor Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(139, 92, 246, 0.16), transparent 70%)",
        }}
      />

      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
}

// ============================================================================
// [3] MAIN COMPONENT LOGIC
// ============================================================================

export default function FeaturesSpotlightBento() {
  const [activeRegionIdx, setActiveRegionIdx] = useState(0);
  const [activeSdkTab, setActiveSdkTab] = useState("React");
  const [copiedCode, setCopiedCode] = useState(false);

  const currentRegion = EDGE_REGIONS[activeRegionIdx];

  // [HANDLER]: Copy active SDK snippet to clipboard
  const handleCopySnippet = () => {
    navigator.clipboard?.writeText(SDK_SNIPPETS[activeSdkTab]);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <section
      id="features"
      aria-labelledby="spotlight-bento-heading"
      className="relative w-full bg-[#050508] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-white overflow-hidden font-sans select-none border-t border-white/[0.06]">
      {/* Ambient Radial Stage Glow */}
      <div
        aria-hidden="true"
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[740px] h-[320px] bg-gradient-to-r from-violet-600/15 via-fuchsia-500/10 to-indigo-500/15 blur-[140px] pointer-events-none rounded-full"
      />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* ==================== 1. SECTION HEADER ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-14 sm:mb-16 max-w-2xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-mono font-medium tracking-widest text-violet-300 uppercase">
            <FiZap className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SECTION_CONFIG.eyebrow}</span>
          </span>

          <h2
            id="spotlight-bento-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
            {SECTION_CONFIG.headingPrimary}{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-300 bg-clip-text text-transparent">
              {SECTION_CONFIG.headingAccent}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            {SECTION_CONFIG.subtitle}
          </p>
        </motion.div>

        {/* ==================== 2. ASYMMETRIC INTERACTIVE BENTO GRID ==================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* TILE 1 (HERO 2x2): Sub-50ms Edge Runtime + Interactive Latency Widget */}
          <SpotlightCard
            delay={0.04}
            className="md:col-span-2 lg:row-span-2 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-fuchsia-500/10 border border-violet-400/25 text-violet-300">
                  <FiZap className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-mono">
                  <FiActivity className="w-3 h-3" />
                  <span>Sub-50ms SLA</span>
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Lightning-Fast Edge Runtime
              </h3>
              <p className="mt-2 max-w-md text-xs sm:text-sm leading-relaxed text-zinc-400">
                Zero cold starts with globally distributed V8 isolates. Test
                live round-trip response times across our primary compute
                clusters below.
              </p>
            </div>

            {/* Interactive Latency Benchmark Widget */}
            <div className="rounded-2xl bg-black/55 border border-white/[0.08] p-4 sm:p-5 space-y-4">
              {/* Region Selector Pills */}
              <div
                role="tablist"
                aria-label="Select edge benchmark region"
                className="flex flex-wrap items-center gap-1.5 bg-white/[0.03] p-1 rounded-xl border border-white/[0.06]">
                {EDGE_REGIONS.map((reg, idx) => {
                  const isSelected = idx === activeRegionIdx;
                  return (
                    <button
                      key={reg.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveRegionIdx(idx)}
                      className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                        isSelected
                          ? "bg-violet-500 text-white font-bold shadow-xs"
                          : "text-zinc-400 hover:text-white"
                      }`}>
                      {reg.label}
                    </button>
                  );
                })}
              </div>

              {/* Animated Latency Bar & Readout */}
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-zinc-400">
                    {currentRegion.city}
                  </span>
                  <span className="font-mono font-bold text-emerald-400 [font-variant-numeric:tabular-nums]">
                    {currentRegion.latencyMs}ms ({currentRegion.status})
                  </span>
                </div>

                <div className="w-full h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <motion.div
                    key={currentRegion.id}
                    initial={{ width: "20%" }}
                    animate={{ width: `${currentRegion.barPercent}%` }}
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-emerald-400"
                  />
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* TILE 2 (1x1): Zero-Trust Security */}
          <SpotlightCard delay={0.1}>
            <div>
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-400/25 text-emerald-300">
                <FiShield className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold tracking-tight text-white">
                Secure by Default
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-zinc-400">
                End-to-end encrypted payloads with automated key rotation and
                audit trails.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
              {SECURITY_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-zinc-300">
                  <FiLock className="w-2.5 h-2.5 text-emerald-400" />
                  {pill}
                </span>
              ))}
            </div>
          </SpotlightCard>

          {/* TILE 3 (1x1): Global Edge Mesh */}
          <SpotlightCard delay={0.15}>
            <div>
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border border-cyan-400/25 text-cyan-300">
                <FiGlobe className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold tracking-tight text-white">
                35+ Global Regions
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-zinc-400">
                Automatic Anycast routing serves users from the nearest edge
                node.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.06] space-y-1.5">
              {GLOBAL_NODES.map((node) => (
                <div
                  key={node.region}
                  className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    {node.region}
                  </span>
                  <span className="text-zinc-200 font-semibold">
                    {node.count}
                  </span>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* TILE 4 (WIDE 2x1): Composable SDK + Interactive Code Switcher */}
          <SpotlightCard delay={0.2} className="md:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/10 border border-indigo-400/25 text-indigo-300 shrink-0">
                  <FiLayers className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Composable Type-Safe SDK
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Drop into React, Next.js, or Node with full autocomplete.
                  </p>
                </div>
              </div>

              {/* Framework Tabs + Copy Button */}
              <div className="flex items-center gap-1.5 self-start sm:self-auto">
                <div className="flex bg-black/60 p-1 rounded-lg border border-white/10">
                  {Object.keys(SDK_SNIPPETS).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveSdkTab(tab)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                        activeSdkTab === tab
                          ? "bg-white/15 text-white font-semibold"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}>
                      {tab}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleCopySnippet}
                  aria-label="Copy code snippet"
                  className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer">
                  {copiedCode ? (
                    <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <FiCopy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Code Preview Block */}
            <div className="rounded-2xl bg-black/70 border border-white/[0.07] p-4 font-mono text-xs text-zinc-300 overflow-x-auto">
              <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 mb-2">
                <FiTerminal className="w-3 h-3 text-violet-400" />
                <span>index.{activeSdkTab === "Node" ? "mjs" : "tsx"}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.pre
                  key={activeSdkTab}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="leading-relaxed text-violet-200/90">
                  <code>{SDK_SNIPPETS[activeSdkTab]}</code>
                </motion.pre>
              </AnimatePresence>
            </div>
          </SpotlightCard>

          {/* TILE 5 (WIDE 2x1): AI-Native Workflow Engine */}
          <SpotlightCard delay={0.25} className="md:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 h-full">
              <div className="space-y-2 max-w-md">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-pink-500/10 border border-fuchsia-400/25 text-fuchsia-300 mb-1">
                  <FiCpu className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  AI-Native Agent Workflows
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  Built-in streaming responses, automatic retries, and
                  structured JSON schema enforcement out of the box.
                </p>
              </div>

              {/* Pipeline Status Visualization */}
              <div className="flex flex-col gap-2 shrink-0 min-w-[190px]">
                {[
                  {
                    step: "01. Context Retrieval",
                    ms: "6ms",
                    color: "bg-violet-400",
                  },
                  {
                    step: "02. Model Inference",
                    ms: "19ms",
                    color: "bg-fuchsia-400",
                  },
                  {
                    step: "03. Schema Guard",
                    ms: "2ms",
                    color: "bg-emerald-400",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-xl bg-black/55 border border-white/[0.07] text-[11px] font-mono">
                    <span className="flex items-center gap-2 text-zinc-300">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${item.color}`}
                      />
                      {item.step}
                    </span>
                    <span className="text-zinc-500">{item.ms}</span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
