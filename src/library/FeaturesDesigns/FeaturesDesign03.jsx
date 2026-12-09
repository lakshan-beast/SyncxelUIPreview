// // FeaturesMarqueeCards.jsx
// "use client";
// import { motion } from "framer-motion";
// import {
//   Code2,
//   Database,
//   Cpu,
//   Cloud,
//   Lock,
//   Gauge,
//   GitBranch,
//   Terminal,
// } from "lucide-react";

// const row1 = [
//   { icon: Code2, title: "Type-Safe APIs", desc: "End-to-end type safety" },
//   { icon: Database, title: "Instant DB", desc: "Serverless Postgres" },
//   { icon: Cpu, title: "Edge Functions", desc: "Run at the edge" },
//   { icon: Cloud, title: "Zero Config", desc: "Deploy in one click" },
// ];
// const row2 = [
//   { icon: Lock, title: "Auth Built-in", desc: "OAuth, magic links, MFA" },
//   { icon: Gauge, title: "99.99% Uptime", desc: "Enterprise SLA" },
//   { icon: GitBranch, title: "Preview Deploys", desc: "Every PR gets a URL" },
//   { icon: Terminal, title: "CLI First", desc: "Ship from your terminal" },
// ];

// function Card({ f }) {
//   return (
//     <div className="group mx-3 flex w-72 shrink-0 items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition-colors hover:border-violet-500/40 hover:bg-violet-500/[0.06]">
//       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10 ring-1 ring-white/10">
//         <f.icon className="h-5 w-5 text-violet-300" />
//       </div>
//       <div>
//         <h3 className="font-semibold text-white">{f.title}</h3>
//         <p className="text-sm text-zinc-400">{f.desc}</p>
//       </div>
//     </div>
//   );
// }

// export default function FeaturesMarqueeCards() {
//   return (
//     <section className="overflow-hidden py-28">
//       <h2 className="mb-14 px-6 text-center text-4xl font-bold tracking-tight text-white md:text-5xl">
//         Built for{" "}
//         <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
//           modern teams
//         </span>
//       </h2>
//       <motion.div
//         animate={{ x: ["0%", "-50%"] }}
//         transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
//         className="flex w-max">
//         {[...row1, ...row1].map((f, i) => (
//           <Card key={i} f={f} />
//         ))}
//       </motion.div>
//       <motion.div
//         animate={{ x: ["-50%", "0%"] }}
//         transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
//         className="mt-4 flex w-max">
//         {[...row2, ...row2].map((f, i) => (
//           <Card key={i} f={f} />
//         ))}
//       </motion.div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Bento Grid & Feature Sections Pack (Design 03: Marquee Stream)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - GPU-accelerated dual-row infinite marquee with smooth edge fade masks
 *   - True pixel-accurate Pause-on-Hover + manual Play/Pause stream toggle
 *   - Interactive Capability Inspector: click any scrolling card to inspect
 *     live architectural specs and copy-ready code snippets
 *   - Next.js "use client" compatible, standardized on react-icons
 * ============================================================================
 */

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCode,
  FiDatabase,
  FiCpu,
  FiCloud,
  FiLock,
  FiActivity,
  FiGitBranch,
  FiTerminal,
  FiPause,
  FiPlay,
  FiCheck,
  FiCopy,
  FiLayers,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize headings, marquee rows & inspector specs
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Developer Infrastructure",
  headingPrimary: "Built for",
  headingAccent: "modern engineering teams.",
  subtitle:
    "Hover to pause the stream or click any capability card below to inspect live benchmarks and configuration snippets.",
};

const MARQUEE_ROW_ONE = [
  {
    id: "type-safe-apis",
    icon: FiCode,
    title: "Type-Safe APIs",
    desc: "End-to-end schema inference with zero codegen overhead.",
    metric: "100% TS Strict",
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
    snippet: `const user = await api.users.byId.query({ id: "usr_01" });`,
    detail:
      "Automatic request and response type inference across client and server boundaries with built-in Zod validation.",
  },
  {
    id: "instant-db",
    icon: FiDatabase,
    title: "Serverless Postgres",
    desc: "Auto-scaling connection pooling with instant database branching.",
    metric: "< 8ms Read",
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
    snippet: `npx syncxel db branch create --name preview-pr-42`,
    detail:
      "Spin up isolated copy-on-write database branches for every pull request in under 1.2 seconds.",
  },
  {
    id: "edge-functions",
    icon: FiCpu,
    title: "Global Edge Runtime",
    desc: "Execute isolates across 35+ regions with zero cold starts.",
    metric: "0ms Cold Start",
    accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/25",
    snippet: `export const config = { runtime: "edge", regions: ["auto"] };`,
    detail:
      "Lightweight V8 isolates boot in microseconds and automatically route traffic to the closest global PoP.",
  },
  {
    id: "zero-config",
    icon: FiCloud,
    title: "One-Click Deploys",
    desc: "Push to Git and ship immutable builds with instant rollbacks.",
    metric: "1.4s Build",
    accent: "text-sky-400 bg-sky-500/10 border-sky-500/25",
    snippet: `git push origin main  # Triggers atomic edge rollout`,
    detail:
      "Every deployment is immutable and globally cached, allowing zero-downtime rollbacks in a single click.",
  },
];

const MARQUEE_ROW_TWO = [
  {
    id: "auth-builtin",
    icon: FiLock,
    title: "Zero-Trust Auth",
    desc: "Passkeys, OAuth 2.0, magic links & MFA out of the box.",
    metric: "SOC2 Type II",
    accent: "text-amber-400 bg-amber-500/10 border-amber-500/25",
    snippet: `await auth.signIn.passkey({ userVerification: "required" });`,
    detail:
      "Drop-in session management with hardware WebAuthn passkeys, RBAC permissions, and encrypted JWT rotation.",
  },
  {
    id: "uptime-sla",
    icon: FiActivity,
    title: "99.99% Uptime SLA",
    desc: "Multi-region automatic failover and real-time health checks.",
    metric: "Multi-Region",
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
    snippet: `status: "operational" | failover: "automatic" | sla: "99.99%"`,
    detail:
      "Continuous synthetic health probes reroute traffic away from degraded zones in under 250 milliseconds.",
  },
  {
    id: "preview-deploys",
    icon: FiGitBranch,
    title: "Live PR Previews",
    desc: "Every pull request gets an isolated shareable staging URL.",
    metric: "Auto-Synced",
    accent: "text-violet-400 bg-violet-500/10 border-violet-500/25",
    snippet: `Preview ready → https://pr-109.staging.syncxel.app`,
    detail:
      "Collaborate with designers and stakeholders on real production-parity environments before merging code.",
  },
  {
    id: "cli-first",
    icon: FiTerminal,
    title: "CLI-First Workflow",
    desc: "Tail logs, manage secrets, and deploy straight from terminal.",
    metric: "v3.4 CLI",
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
    snippet: `npx syncxel logs --tail --filter "status>=500"`,
    detail:
      "Stream structured JSON logs, sync encrypted environment variables, and run local edge emulators effortlessly.",
  },
];

// ============================================================================
// [2] MARQUEE CARD ITEM
// ============================================================================

function MarqueeCapabilityCard({ item, isSelected, onSelect }) {
  const IconComponent = item.icon;

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-pressed={isSelected}
      className={`mx-2.5 w-72 sm:w-80 shrink-0 text-left rounded-2xl border p-5 sm:p-6 backdrop-blur-xl transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
        isSelected
          ? "border-cyan-400/70 bg-cyan-500/[0.09] shadow-[0_12px_32px_rgba(34,211,238,0.14)] -translate-y-0.5"
          : "border-white/10 bg-white/[0.03] hover:border-cyan-400/40 hover:bg-white/[0.06]"
      }`}>
      <div className="flex items-center justify-between gap-2 mb-4">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${item.accent}`}>
          <IconComponent className="h-5 w-5" aria-hidden="true" />
        </div>

        <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300">
          {item.metric}
        </span>
      </div>

      <h3 className="text-base font-bold text-white tracking-tight">
        {item.title}
      </h3>
      <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2">
        {item.desc}
      </p>
    </button>
  );
}

// ============================================================================
// [3] MAIN COMPONENT LOGIC
// ============================================================================

export default function FeaturesMarqueeCards() {
  const [isPaused, setIsPaused] = useState(false);
  const [selectedItem, setSelectedItem] = useState(MARQUEE_ROW_ONE[0]);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  // [HANDLER]: Copy selected capability snippet to clipboard
  const handleCopySnippet = () => {
    navigator.clipboard?.writeText(selectedItem.snippet);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 1800);
  };

  return (
    <section
      id="capabilities-stream"
      aria-labelledby="marquee-features-heading"
      className="relative w-full bg-[#04060b] py-20 sm:py-28 text-white overflow-hidden font-sans select-none border-t border-white/[0.06]">
      {/* Scoped GPU-Accelerated Marquee Keyframes + True Hover Pause */}
      <style>{`
        @keyframes syncxel-scroll-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes syncxel-scroll-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .syncxel-marquee-left {
          animation: syncxel-scroll-left 34s linear infinite;
        }
        .syncxel-marquee-right {
          animation: syncxel-scroll-right 38s linear infinite;
        }
        .syncxel-marquee-wrapper:hover .syncxel-marquee-left,
        .syncxel-marquee-wrapper:hover .syncxel-marquee-right,
        .syncxel-marquee-paused {
          animation-play-state: paused !important;
        }
      `}</style>

      {/* Subtle Radial Ambient Glow & Dot Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[720px] h-[280px] bg-gradient-to-r from-cyan-500/15 via-indigo-500/10 to-emerald-500/15 blur-[140px] pointer-events-none rounded-full"
      />

      {/* ==================== 1. HEADER & STREAM CONTROL ==================== */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-medium tracking-widest text-cyan-300 uppercase">
              <FiLayers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{SECTION_CONFIG.eyebrow}</span>
            </span>

            <h2
              id="marquee-features-heading"
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
              {SECTION_CONFIG.headingPrimary}{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                {SECTION_CONFIG.headingAccent}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              {SECTION_CONFIG.subtitle}
            </p>
          </div>

          {/* Manual Pause / Resume Stream Button */}
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            className="self-start md:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
            {isPaused ? (
              <>
                <FiPlay className="w-3.5 h-3.5 text-emerald-400" />
                <span>Resume Stream</span>
              </>
            ) : (
              <>
                <FiPause className="w-3.5 h-3.5 text-cyan-400" />
                <span>Pause Stream</span>
              </>
            )}
          </button>
        </motion.div>
      </div>

      {/* ==================== 2. DUAL-ROW EDGE-FADED MARQUEE ==================== */}
      <div className="syncxel-marquee-wrapper relative z-10 space-y-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {/* Row 1 (Scrolls Left) */}
        <div className="flex w-max">
          <div
            className={`flex syncxel-marquee-left ${
              isPaused ? "syncxel-marquee-paused" : ""
            }`}>
            {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((item, idx) => (
              <MarqueeCapabilityCard
                key={`r1-${item.id}-${idx}`}
                item={item}
                isSelected={selectedItem.id === item.id}
                onSelect={setSelectedItem}
              />
            ))}
          </div>
        </div>

        {/* Row 2 (Scrolls Right) */}
        <div className="flex w-max">
          <div
            className={`flex syncxel-marquee-right ${
              isPaused ? "syncxel-marquee-paused" : ""
            }`}>
            {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((item, idx) => (
              <MarqueeCapabilityCard
                key={`r2-${item.id}-${idx}`}
                item={item}
                isSelected={selectedItem.id === item.id}
                onSelect={setSelectedItem}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ==================== 3. LIVE CAPABILITY INSPECTOR DOCK ==================== */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 mt-12 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedItem.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="rounded-3xl bg-[#090d16]/95 border border-cyan-500/25 p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              {/* Left Info */}
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400">
                    Inspecting Capability
                  </span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-[11px] font-mono font-semibold text-emerald-400">
                    {selectedItem.metric}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {selectedItem.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {selectedItem.detail}
                </p>
              </div>

              {/* Right Copyable Code Pill */}
              <div className="lg:w-[340px] shrink-0">
                <div className="rounded-2xl bg-black/75 border border-white/10 p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                    <span>QUICK EXAMPLE</span>
                    <button
                      type="button"
                      onClick={handleCopySnippet}
                      aria-label="Copy snippet"
                      className="inline-flex items-center gap-1 text-zinc-400 hover:text-cyan-300 transition-colors cursor-pointer">
                      {copiedSnippet ? (
                        <>
                          <FiCheck className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <FiCopy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="text-xs font-mono text-cyan-200 overflow-x-auto pb-1">
                    <code>{selectedItem.snippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
