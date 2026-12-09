// // FeaturesGlassMetrics.jsx
// "use client";
// import { useEffect, useRef, useState } from "react";
// import { motion, useInView } from "framer-motion";
// import { TrendingUp, Globe2, Clock } from "lucide-react";

// function Counter({ to, suffix = "" }) {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true });
//   const [val, setVal] = useState(0);
//   useEffect(() => {
//     if (!inView) return;
//     const start = performance.now();
//     const tick = (now) => {
//       const p = Math.min((now - start) / 1500, 1);
//       setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
//       if (p < 1) requestAnimationFrame(tick);
//     };
//     requestAnimationFrame(tick);
//   }, [inView, to]);
//   return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
// }

// export default function FeaturesGlassMetrics() {
//   return (
//     <section className="relative overflow-hidden py-28">
//       <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_60%)]" />
//       <div className="relative mx-auto max-w-6xl px-6">
//         <h2 className="mb-16 text-center text-4xl font-bold tracking-tight text-white md:text-5xl">
//           Numbers that <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">speak</span>
//         </h2>
//         <div className="grid gap-4 md:grid-cols-3">
//           {[
//             { icon: TrendingUp, value: 99, suffix: ".9%", label: "Uptime SLA", desc: "Enterprise-grade reliability", big: true },
//             { icon: Globe2, value: 35, suffix: "+", label: "Global Regions", desc: "Edge network worldwide" },
//             { icon: Clock, value: 48, suffix: "ms", label: "Avg Response", desc: "Sub-50ms globally" },
//           ].map((m, i) => (
//             <motion.div key={m.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.6 }} className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl transition-all hover:border-violet-500/40 ${m.big ? "md:col-span-2 md:row-span-1" : ""}`}>
//               <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl transition-all group-hover:bg-violet-500/20" />
//               <m.icon className="mb-6 h-8 w-8 text-violet-300" />
//               <p className="text-5xl font-bold tracking-tight text-white"><Counter to={m.value} suffix={m.suffix} /></p>
//               <p className="mt-2 font-medium text-zinc-300">{m.label}</p>
//               <p className="text-sm text-zinc-500">{m.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Bento Grid & Feature Sections Pack (Design 05: Glass Metrics)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Flush 2-row asymmetric Bento telemetry grid (2+1 & 1+2 locked rectangle)
 *   - Memory-safe animated counters (supports decimals, tabular-nums & rAF cleanup)
 *   - Interactive Traffic Load Scenario switcher (Standard / Peak / Enterprise)
 *   - Interactive 30-day SLA uptime heartbeat visualizer inside hero card
 *   - Next.js "use client" compatible, standardized on react-icons
 * ============================================================================
 */

"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  FiTrendingUp,
  FiGlobe,
  FiClock,
  FiActivity,
  FiShield,
  FiServer,
  FiZap,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize headings, load scenarios & SLA bars
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Proven Scale & Telemetry",
  headingPrimary: "Numbers that",
  headingAccent: "speak for themselves.",
  subtitle:
    "Battle-tested infrastructure engineered for zero-downtime launches. Toggle traffic scenarios below to inspect live production benchmarks.",
};

const LOAD_SCENARIOS = [
  {
    id: "standard",
    label: "Standard Production",
    badge: "Default Cluster",
    sla: { value: 99.99, decimals: 2, suffix: "%" },
    regions: { value: 35, decimals: 0, suffix: "+" },
    latency: { value: 18, decimals: 0, suffix: "ms" },
    requests: { value: 1.4, decimals: 1, suffix: "B+" },
    throughputPercent: 64,
  },
  {
    id: "peak",
    label: "Black Friday Spike",
    badge: "10x Burst Auto-Scale",
    sla: { value: 99.99, decimals: 2, suffix: "%" },
    regions: { value: 42, decimals: 0, suffix: "+" },
    latency: { value: 22, decimals: 0, suffix: "ms" },
    requests: { value: 8.6, decimals: 1, suffix: "B+" },
    throughputPercent: 92,
  },
  {
    id: "enterprise",
    label: "Dedicated Enterprise",
    badge: "Isolated Single-Tenant",
    sla: { value: 100, decimals: 2, suffix: "%" },
    regions: { value: 50, decimals: 0, suffix: "+" },
    latency: { value: 11, decimals: 0, suffix: "ms" },
    requests: { value: 14.2, decimals: 1, suffix: "B+" },
    throughputPercent: 85,
  },
];

// 30-day synthetic SLA uptime bars for hero card visualization
const UPTIME_DAYS = Array.from({ length: 30 }, (_, idx) => ({
  day: `Day ${idx + 1}`,
  uptime: idx === 18 ? "99.98%" : "100.0%",
  minorDip: idx === 18,
}));

// ============================================================================
// [2] MEMORY-SAFE ANIMATED COUNTER COMPONENT
// ============================================================================

function AnimatedMetricCounter({ target, decimals = 0, suffix = "" }) {
  const spanRef = useRef(null);
  const isInView = useInView(spanRef, { once: true, margin: "-40px" });
  const [displayValue, setDisplayValue] = useState(0);
  const previousTargetRef = useRef(0);

  useEffect(() => {
    if (!isInView) return;

    const startValue = previousTargetRef.current;
    const delta = target - startValue;
    const durationMs = 1100;
    const startTime = performance.now();
    let frameId;

    const animateFrame = (now) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      // Cubic ease-out curve
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + delta * eased;

      setDisplayValue(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(animateFrame);
      } else {
        previousTargetRef.current = target;
      }
    };

    frameId = requestAnimationFrame(animateFrame);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString();

  return (
    <span ref={spanRef} className="[font-variant-numeric:tabular-nums]">
      {formatted}
      {suffix}
    </span>
  );
}

// ============================================================================
// [3] MAIN COMPONENT LOGIC
// ============================================================================

export default function FeaturesGlassMetrics() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const activeScenario = LOAD_SCENARIOS[scenarioIdx];

  return (
    <section
      id="metrics"
      aria-labelledby="glass-metrics-heading"
      className="relative w-full bg-[#05060a] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-white overflow-hidden font-sans select-none border-t border-white/[0.06]">
      {/* Ambient Radial Stage Glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.14),transparent_60%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-[520px] h-[260px] bg-cyan-500/[0.08] blur-[140px] pointer-events-none rounded-full"
      />

      <div className="relative mx-auto max-w-6xl z-10">
        {/* ==================== 1. HEADER & SCENARIO SWITCHER ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-14 max-w-2xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-mono font-medium tracking-widest text-violet-300 uppercase">
            <FiActivity className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SECTION_CONFIG.eyebrow}</span>
          </span>

          <h2
            id="glass-metrics-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
            {SECTION_CONFIG.headingPrimary}{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-400 bg-clip-text text-transparent">
              {SECTION_CONFIG.headingAccent}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            {SECTION_CONFIG.subtitle}
          </p>

          {/* Interactive Traffic Scenario Tabs */}
          <div className="pt-3 flex justify-center">
            <div
              role="tablist"
              aria-label="Select traffic benchmark scenario"
              className="inline-flex flex-wrap justify-center gap-1 rounded-2xl bg-white/[0.04] border border-white/10 p-1.5 backdrop-blur-md">
              {LOAD_SCENARIOS.map((item, idx) => {
                const isSelected = scenarioIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setScenarioIdx(idx)}
                    className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                      isSelected
                        ? "text-zinc-950"
                        : "text-zinc-400 hover:text-white"
                    }`}>
                    {isSelected && (
                      <motion.div
                        layoutId="glass-metrics-scenario-pill"
                        className="absolute inset-0 bg-white rounded-xl shadow-xs -z-10"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* ==================== 2. FLUSH 2-ROW BENTO TELEMETRY GRID ==================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* CARD 1 (WIDE 2 COLS): Guaranteed Uptime SLA + 30-Day Heartbeat Bar */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.04 }}
            className="md:col-span-2 group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d14]/90 p-7 sm:p-8 backdrop-blur-xl transition-colors hover:border-violet-500/40 flex flex-col justify-between gap-8">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-violet-500/15 blur-3xl transition-opacity group-hover:opacity-100 opacity-60 pointer-events-none"
            />

            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/15 border border-violet-400/25 text-violet-300">
                  <FiTrendingUp className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white">
                  <AnimatedMetricCounter
                    target={activeScenario.sla.value}
                    decimals={activeScenario.sla.decimals}
                    suffix={activeScenario.sla.suffix}
                  />
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Guaranteed Uptime SLA
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                    Multi-region active-active failover with zero scheduled
                    maintenance windows.
                  </p>
                </div>
              </div>

              <span className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{activeScenario.badge}</span>
              </span>
            </div>

            {/* 30-Day Live SLA Heartbeat Visualizer */}
            <div className="pt-4 border-t border-white/[0.07] space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>30-Day Rolling Availability</span>
                <span className="text-emerald-400">
                  All Clusters Operational
                </span>
              </div>

              <div
                aria-label="30 day uptime bars"
                className="grid grid-cols-30 gap-1 h-7 items-end"
                style={{ gridTemplateColumns: "repeat(30, minmax(0, 1fr))" }}>
                {UPTIME_DAYS.map((d) => (
                  <div
                    key={d.day}
                    title={`${d.day}: ${d.uptime} uptime`}
                    className={`h-full rounded-xs transition-transform hover:scale-y-110 ${
                      d.minorDip
                        ? "bg-emerald-400/60"
                        : "bg-emerald-400/90 hover:bg-emerald-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* CARD 2 (1 COL): Global Edge Regions */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d14]/90 p-7 sm:p-8 backdrop-blur-xl transition-colors hover:border-cyan-500/40 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/15 border border-cyan-400/25 text-cyan-300">
                <FiGlobe className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="text-5xl font-extrabold tracking-tight text-white">
                <AnimatedMetricCounter
                  target={activeScenario.regions.value}
                  decimals={activeScenario.regions.decimals}
                  suffix={activeScenario.regions.suffix}
                />
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Global Edge Regions
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
                  Anycast PoP network across 6 continents for instant local
                  routing.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span>Anycast BGP Mesh</span>
              <span className="text-cyan-400 font-semibold">Active</span>
            </div>
          </motion.div>

          {/* CARD 3 (1 COL): Median Edge Response */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d14]/90 p-7 sm:p-8 backdrop-blur-xl transition-colors hover:border-fuchsia-500/40 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-fuchsia-500/15 border border-fuchsia-400/25 text-fuchsia-300">
                <FiClock className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="text-5xl font-extrabold tracking-tight text-white">
                <AnimatedMetricCounter
                  target={activeScenario.latency.value}
                  decimals={activeScenario.latency.decimals}
                  suffix={activeScenario.latency.suffix}
                />
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Median Edge Response
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
                  Sub-50ms P95 cold-boot execution across dynamic API routes.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span>V8 Isolate Engine</span>
              <span className="text-fuchsia-300 font-semibold">Sub-50ms</span>
            </div>
          </motion.div>

          {/* CARD 4 (WIDE 2 COLS): Daily API Requests & Throughput Capacity */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="md:col-span-2 group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d14]/90 p-7 sm:p-8 backdrop-blur-xl transition-colors hover:border-emerald-500/40 flex flex-col justify-between gap-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-400/25 text-emerald-300">
                  <FiServer className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white">
                  <AnimatedMetricCounter
                    target={activeScenario.requests.value}
                    decimals={activeScenario.requests.decimals}
                    suffix={activeScenario.requests.suffix}
                  />
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Daily Edge Invocations
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                    Elastic horizontal autoscaling handles viral traffic spikes
                    without rate-limit drops.
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300 text-[11px] font-mono self-start">
                <FiShield className="w-3.5 h-3.5 text-emerald-400" />
                <span>DDoS Mitigated</span>
              </div>
            </div>

            {/* Dynamic Cluster Headroom Meter */}
            <div className="pt-4 border-t border-white/[0.07] space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-zinc-400 flex items-center gap-1.5">
                  <FiZap className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Cluster Throughput Utilization</span>
                </span>
                <span className="text-cyan-300 font-semibold">
                  {activeScenario.throughputPercent}% Allocated • Auto-Scaling
                  Ready
                </span>
              </div>

              <div className="w-full h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{ width: `${activeScenario.throughputPercent}%` }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
