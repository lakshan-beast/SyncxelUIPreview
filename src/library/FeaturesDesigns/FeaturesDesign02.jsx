// // FeaturesScrollStory.jsx
// "use client";
// import { useRef } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { Rocket, BarChart3, Users } from "lucide-react";

// const steps = [
//   { icon: Rocket, title: "Launch in minutes", desc: "Connect your repo and deploy with zero config.", color: "from-violet-500 to-indigo-500" },
//   { icon: BarChart3, title: "Measure everything", desc: "Real-time analytics with custom dashboards.", color: "from-fuchsia-500 to-pink-500" },
//   { icon: Users, title: "Collaborate live", desc: "Multiplayer editing with presence and comments.", color: "from-cyan-500 to-blue-500" },
// ];

// export default function FeaturesScrollStory() {
//   const ref = useRef(null);
//   const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
//   const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

//   return (
//     <section ref={ref} className="relative mx-auto max-w-6xl px-6 py-28">
//       <h2 className="mb-20 text-center text-4xl font-bold tracking-tight text-white md:text-5xl">
//         How it <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">works</span>
//       </h2>
//       <div className="relative grid gap-16 md:grid-cols-2">
//         <div className="relative hidden md:block">
//           <div className="sticky top-32 flex h-[420px] items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-950">
//             <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.15),transparent_60%)]" />
//             <motion.div
//               key={Math.floor(scrollYProgress.get() * steps.length)}
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               className="relative text-center"
//             >
//               <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-2xl shadow-violet-500/30">
//                 <Rocket className="h-10 w-10 text-white" />
//               </div>
//               <p className="text-2xl font-semibold text-white">Build. Ship. Scale.</p>
//             </motion.div>
//           </div>
//         </div>
//         <div className="relative space-y-24 pl-8">
//           <div className="absolute top-0 left-0 h-full w-px bg-white/10">
//             <motion.div style={{ height }} className="w-px bg-gradient-to-b from-violet-500 to-cyan-400" />
//           </div>
//           {steps.map((s, i) => (
//             <motion.div key={s.title} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7, delay: i * 0.1 }} className="relative">
//               <div className={`absolute top-1 -left-[41px] flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br ${s.color} ring-4 ring-zinc-950`} />
//               <s.icon className="mb-4 h-8 w-8 text-violet-300" />
//               <h3 className="mb-2 text-2xl font-semibold text-white">{s.title}</h3>
//               <p className="text-zinc-400">{s.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Bento Grid & Feature Sections Pack (Design 02: Scroll Story)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Crisp light-mode split-screen scroll storytelling with sticky live UI stage
 *   - Dual-control sync: updates smoothly on viewport scroll OR direct step click
 *   - 3 self-contained interactive product mockups (Deploy Simulator, Live Chart, Multiplayer)
 *   - Responsive mobile tab switcher + desktop scroll-progress timeline bar
 *   - Next.js "use client" compatible, standardized on react-icons, zero external images
 * ============================================================================
 */

"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  FiZap,
  FiBarChart2,
  FiUsers,
  FiCheck,
  FiGitBranch,
  FiPlay,
  FiRefreshCw,
  FiArrowUpRight,
  FiCheckCircle,
  FiMessageSquare,
  FiLayers,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize section headings, steps & mockup metrics
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Product Workflow",
  headingPrimary: "From commit to scale,",
  headingAccent: "effortlessly.",
  subtitle:
    "Scroll through the workflow or click any stage to interact directly with live product previews.",
};

const WORKFLOW_STEPS = [
  {
    id: "deploy",
    stepNumber: "01",
    badge: "Zero-Config CI/CD",
    title: "Connect your repo and ship globally in seconds",
    description:
      "Push a commit and our edge orchestrator automatically builds, type-checks, and propagates your app across 35+ global regions with instant rollback protection.",
    highlights: [
      "Automatic preview URLs for every pull request",
      "Zero cold-start V8 edge isolates",
    ],
    icon: FiZap,
    accentClass: "text-indigo-600 bg-indigo-50 border-indigo-200",
    dotGradient: "from-indigo-600 to-violet-600",
  },
  {
    id: "telemetry",
    stepNumber: "02",
    badge: "Realtime Intelligence",
    title: "Measure conversion funnels and latency in real time",
    description:
      "Inspect user journeys, Web Vitals, and API throughput without sampling delays or complex SQL setup. Spot bottlenecks before customers ever notice.",
    highlights: [
      "Sub-second event ingestion with zero script bloat",
      "Instant 24h, 7d, and 30d cohort comparisons",
    ],
    icon: FiBarChart2,
    accentClass: "text-emerald-600 bg-emerald-50 border-emerald-200",
    dotGradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "collaborate",
    stepNumber: "03",
    badge: "Multiplayer Canvas",
    title: "Review, annotate, and approve releases together",
    description:
      "Bring designers, engineers, and stakeholders onto the same live preview branch with pinned spatial comments and one-click production sign-offs.",
    highlights: [
      "Live presence cursors & threaded visual feedback",
      "Synced Slack & Linear issue notifications",
    ],
    icon: FiUsers,
    accentClass: "text-amber-600 bg-amber-50 border-amber-200",
    dotGradient: "from-amber-500 to-orange-600",
  },
];

const TELEMETRY_RANGES = {
  "24H": {
    visitors: "48,920",
    delta: "+18.4%",
    conversion: "4.82%",
    p95: "19ms",
    path: "M0 78 Q 45 68, 90 56 T 180 42 T 270 26 T 360 14",
  },
  "7D": {
    visitors: "312,450",
    delta: "+24.1%",
    conversion: "5.14%",
    p95: "21ms",
    path: "M0 82 Q 55 52, 110 60 T 210 34 T 290 22 T 360 10",
  },
  "30D": {
    visitors: "1.28M",
    delta: "+36.9%",
    conversion: "5.49%",
    p95: "18ms",
    path: "M0 86 Q 60 72, 120 48 T 220 30 T 300 18 T 360 8",
  },
};

// ============================================================================
// [2] SELF-CONTAINED INTERACTIVE STAGE MOCKUPS
// ============================================================================

function DeployMockupCard() {
  const [deploying, setDeploying] = useState(false);
  const [buildCount, setBuildCount] = useState(142);

  const handleTriggerDeploy = () => {
    if (deploying) return;
    setDeploying(true);
    setTimeout(() => {
      setDeploying(false);
      setBuildCount((c) => c + 1);
    }, 1100);
  };

  return (
    <div className="w-full space-y-4">
      {/* Top Window Header */}
      <div className="flex items-center justify-between border-b border-zinc-100 pb-3.5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-xs font-mono text-zinc-500">
            prod-edge-cluster
          </span>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
          {deploying ? "Building..." : `Build #${buildCount} • Live`}
        </span>
      </div>

      {/* Git Commit Info Bar */}
      <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-zinc-50 border border-zinc-200/80 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <FiGitBranch className="w-4 h-4 text-indigo-600 shrink-0" />
          <span className="font-mono font-semibold text-zinc-800 truncate">
            main @ 8f4c29a
          </span>
        </div>
        <span className="font-mono text-[11px] text-zinc-500 shrink-0">
          1.4s total
        </span>
      </div>

      {/* Pipeline Stages */}
      <div className="space-y-2">
        {[
          { step: "TypeScript & ESLint Verification", time: "0.4s" },
          { step: "Vite Production Asset Bundle", time: "0.6s" },
          { step: "Global Anycast Edge Propagation (35 PoPs)", time: "0.4s" },
        ].map((item) => (
          <div
            key={item.step}
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white border border-zinc-200/80 text-xs">
            <span className="flex items-center gap-2 text-zinc-700 font-medium">
              {deploying ? (
                <FiRefreshCw className="w-3.5 h-3.5 text-indigo-600 animate-spin shrink-0" />
              ) : (
                <FiCheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              )}
              <span>{item.step}</span>
            </span>
            <span className="font-mono text-[11px] text-zinc-400">
              {item.time}
            </span>
          </div>
        ))}
      </div>

      {/* Interactive Action Footer */}
      <div className="pt-2 flex items-center justify-between gap-3">
        <span className="text-[11px] font-mono text-zinc-400 truncate">
          https://app.syncxel-edge.dev
        </span>
        <button
          type="button"
          onClick={handleTriggerDeploy}
          disabled={deploying}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-950 hover:bg-indigo-600 disabled:opacity-60 text-white text-xs font-semibold transition-colors cursor-pointer shrink-0">
          <FiPlay className="w-3 h-3" />
          <span>{deploying ? "Deploying..." : "Simulate Deploy"}</span>
        </button>
      </div>
    </div>
  );
}

function TelemetryMockupCard() {
  const [range, setRange] = useState("7D");
  const data = TELEMETRY_RANGES[range];

  return (
    <div className="w-full space-y-4">
      {/* Header + Time Range Switcher */}
      <div className="flex items-center justify-between border-b border-zinc-100 pb-3.5">
        <div>
          <span className="text-xs font-bold text-zinc-900 block">
            Realtime Funnel Telemetry
          </span>
          <span className="text-[11px] text-zinc-400">
            Zero-sampling edge stream
          </span>
        </div>

        <div className="flex bg-zinc-100 p-1 rounded-lg border border-zinc-200/80">
          {Object.keys(TELEMETRY_RANGES).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setRange(key)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
                range === key
                  ? "bg-white text-zinc-950 shadow-2xs"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}>
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Metrics Row */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200/80">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block">
            Active Sessions
          </span>
          <span className="text-base sm:text-lg font-extrabold text-zinc-950 [font-variant-numeric:tabular-nums]">
            {data.visitors}
          </span>
          <span className="text-[10px] font-mono text-emerald-600 font-semibold block">
            {data.delta}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200/80">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block">
            Conversion
          </span>
          <span className="text-base sm:text-lg font-extrabold text-zinc-950 [font-variant-numeric:tabular-nums]">
            {data.conversion}
          </span>
          <span className="text-[10px] font-mono text-emerald-600 font-semibold block">
            Above target
          </span>
        </div>

        <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200/80">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block">
            P95 Latency
          </span>
          <span className="text-base sm:text-lg font-extrabold text-zinc-950 [font-variant-numeric:tabular-nums]">
            {data.p95}
          </span>
          <span className="text-[10px] font-mono text-indigo-600 font-semibold block">
            Optimal
          </span>
        </div>
      </div>

      {/* Animated SVG Sparkline Chart */}
      <div className="p-4 rounded-2xl bg-zinc-950 text-white space-y-2">
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span>Throughput Velocity ({range})</span>
          <span className="text-emerald-400">● Live Stream</span>
        </div>
        <svg viewBox="0 0 360 95" className="w-full h-24 overflow-visible">
          <defs>
            <linearGradient id="story-chart-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            key={`area-${range}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            d={`${data.path} L 360 95 L 0 95 Z`}
            fill="url(#story-chart-grad)"
          />
          <motion.path
            key={`line-${range}`}
            initial={{ pathLength: 0.2, opacity: 0.5 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            d={data.path}
            fill="none"
            stroke="#34d399"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

function CollaborateMockupCard() {
  const [approved, setApproved] = useState(false);

  return (
    <div className="w-full space-y-4">
      {/* Header + Presence Avatars */}
      <div className="flex items-center justify-between border-b border-zinc-100 pb-3.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-zinc-900">
            PR #208 • Pricing Refresh
          </span>
        </div>

        <div className="flex items-center -space-x-2">
          <span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
            MK
          </span>
          <span className="w-7 h-7 rounded-full bg-amber-500 text-zinc-950 text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
            AL
          </span>
          <span className="w-7 h-7 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
            +3
          </span>
        </div>
      </div>

      {/* Simulated Visual Canvas with Live Cursor Badges */}
      <div className="relative rounded-2xl bg-zinc-50 border border-zinc-200/90 p-4 space-y-3 overflow-hidden">
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 mt-0.5">
            <FiMessageSquare className="w-3.5 h-3.5" />
          </div>
          <div className="bg-white border border-zinc-200/90 rounded-2xl rounded-tl-xs p-3 text-xs text-zinc-700 shadow-2xs flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-zinc-950">
                Maya (Design Lead)
              </span>
              <span className="text-[10px] font-mono text-zinc-400">
                2m ago
              </span>
            </div>
            <p className="leading-relaxed">
              Spring transitions on the billing toggle feel super crisp. Ready
              to merge into production!
            </p>
          </div>
        </div>

        {/* Floating Multiplayer Cursor Pill */}
        <motion.div
          animate={{ x: [0, 14, 0], y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500 text-zinc-950 text-[10px] font-mono font-bold shadow-sm ml-10">
          <span>▲ Alex reviewing</span>
        </motion.div>
      </div>

      {/* Interactive Sign-Off Bar */}
      <div className="pt-1 flex items-center justify-between gap-3">
        <span className="text-xs text-zinc-500">
          Status:{" "}
          <strong className={approved ? "text-emerald-600" : "text-amber-600"}>
            {approved ? "Approved for Release" : "Awaiting Sign-Off"}
          </strong>
        </span>

        <button
          type="button"
          onClick={() => setApproved((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            approved
              ? "bg-emerald-600 text-white"
              : "bg-zinc-950 hover:bg-indigo-600 text-white"
          }`}>
          <FiCheck className="w-3.5 h-3.5" />
          <span>{approved ? "Approved ✓" : "Approve Release"}</span>
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// [3] MAIN COMPONENT LOGIC
// ============================================================================

export default function FeaturesScrollStory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timelineRef = useRef(null);

  // Scroll-linked vertical timeline progress bar for desktop
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const renderActiveMockup = () => {
    if (activeIndex === 0) return <DeployMockupCard />;
    if (activeIndex === 1) return <TelemetryMockupCard />;
    return <CollaborateMockupCard />;
  };

  return (
    <section
      id="how-it-works"
      aria-labelledby="scroll-story-heading"
      className="relative w-full bg-[#FAFAFA] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-zinc-950 border-t border-zinc-200/80 font-sans select-none">
      <div className="mx-auto max-w-6xl">
        {/* ==================== 1. SECTION HEADER ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-14 sm:mb-20 max-w-2xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-indigo-50 px-3.5 py-1 text-xs font-mono font-semibold text-indigo-600 uppercase tracking-wider">
            <FiLayers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SECTION_CONFIG.eyebrow}</span>
          </span>

          <h2
            id="scroll-story-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 leading-[1.08]">
            {SECTION_CONFIG.headingPrimary}{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-600 bg-clip-text text-transparent">
              {SECTION_CONFIG.headingAccent}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            {SECTION_CONFIG.subtitle}
          </p>
        </motion.div>

        {/* ==================== 2. MOBILE & TABLET TABBED VIEW (< 1024px) ==================== */}
        <div className="lg:hidden space-y-6">
          {/* Interactive Step Selector Pills */}
          <div
            role="tablist"
            aria-label="Workflow stages"
            className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs">
            {WORKFLOW_STEPS.map((step, idx) => {
              const isSelected = activeIndex === idx;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-zinc-950 text-white shadow-xs"
                      : "text-zinc-500 hover:text-zinc-900"
                  }`}>
                  <span className="font-mono opacity-70 mr-1">
                    {step.stepNumber}.
                  </span>
                  <span className="capitalize">{step.id}</span>
                </button>
              );
            })}
          </div>

          {/* Active Step Narrative Card */}
          <div className="rounded-3xl bg-white border border-zinc-200/90 p-6 space-y-4 shadow-xs">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono font-semibold ${WORKFLOW_STEPS[activeIndex].accentClass}`}>
              {WORKFLOW_STEPS[activeIndex].badge}
            </span>
            <h3 className="text-xl font-bold text-zinc-950">
              {WORKFLOW_STEPS[activeIndex].title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              {WORKFLOW_STEPS[activeIndex].description}
            </p>
          </div>

          {/* Active Live Interactive UI Mockup */}
          <div className="rounded-3xl bg-white border border-zinc-200/90 p-5 sm:p-6 shadow-[0_18px_40px_rgba(0,0,0,0.06)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}>
                {renderActiveMockup()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ==================== 3. DESKTOP STICKY SPLIT SCROLL-STORY (≥ 1024px) ==================== */}
        <div
          ref={timelineRef}
          className="hidden lg:grid lg:grid-cols-12 gap-14 items-start">
          {/* Left Sticky Interactive Product Stage (6 Cols) */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="rounded-[2rem] bg-white border border-zinc-200/90 p-7 shadow-[0_24px_60px_rgba(0,0,0,0.06)] relative overflow-hidden">
              {/* Subtle Stage Top Indicator */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                  Interactive Stage • Step{" "}
                  {WORKFLOW_STEPS[activeIndex].stepNumber} / 03
                </span>

                <div className="flex items-center gap-1.5">
                  {WORKFLOW_STEPS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Jump to step ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        activeIndex === idx
                          ? "w-6 bg-indigo-600"
                          : "w-2 bg-zinc-200 hover:bg-zinc-400"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Animated Interactive Mockup Container */}
              <div className="min-h-[330px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -14, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full">
                    {renderActiveMockup()}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Scrolling Narrative Timeline (6 Cols) */}
          <div className="lg:col-span-6 relative pl-10 space-y-24 py-4">
            {/* Vertical Progress Track */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-3 w-[2px] bg-zinc-200 rounded-full overflow-hidden">
              <motion.div
                style={{ height: progressHeight }}
                className="w-full bg-gradient-to-b from-indigo-600 via-emerald-500 to-amber-500"
              />
            </div>

            {WORKFLOW_STEPS.map((step, idx) => {
              const IconComponent = step.icon;
              const isActive = activeIndex === idx;

              return (
                <motion.div
                  key={step.id}
                  onViewportEnter={() => setActiveIndex(idx)}
                  viewport={{ amount: 0.55 }}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative rounded-3xl p-7 border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-white border-zinc-300 shadow-[0_16px_40px_rgba(0,0,0,0.05)]"
                      : "bg-white/50 border-transparent hover:bg-white/80 hover:border-zinc-200 opacity-70 hover:opacity-100"
                  }`}>
                  {/* Timeline Node Dot */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-9 -left-[35px] w-4 h-4 rounded-full bg-gradient-to-br ${
                      step.dotGradient
                    } ring-4 ring-[#FAFAFA] transition-transform duration-300 ${
                      isActive ? "scale-125" : "scale-90 opacity-60"
                    }`}
                  />

                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono font-semibold ${step.accentClass}`}>
                      <IconComponent
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      />
                      <span>{step.badge}</span>
                    </span>

                    <span className="text-xs font-mono font-bold text-zinc-400">
                      STEP {step.stepNumber}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-zinc-950 tracking-tight leading-snug">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                    {step.description}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-zinc-100 space-y-2">
                    {step.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-zinc-700">
                        <FiCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                    <span>
                      {isActive
                        ? "Active in preview stage"
                        : "Click to preview"}
                    </span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
