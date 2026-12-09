/**
 * ============================================================================
 * Syncxel Studio — High-Converting Hero Sections Pack (Design 03: AI Studio)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Warm Editorial Alabaster & Obsidian AI Prompt-to-UI Workbench Hero
 *   - Working interactive prompt bar with quick-select chips & custom text input
 *   - Simulated AI generation synthesis state + live interactive component output
 *   - Built-in "Live Preview" vs. "React JSX" tab switcher with one-click copy
 *   - Zero external image dependencies, WAI-ARIA accessible & top-level config
 * ============================================================================
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowRight,
  FiCheck,
  FiCopy,
  FiCode,
  FiEye,
  FiZap,
  FiRefreshCw,
  FiShield,
  FiTrendingUp,
  FiCommand,
} from "react-icons/fi";
import { RiSparklingFill } from "react-icons/ri";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize headlines, prompt presets & generated UI
// ============================================================================

const HERO_CONFIG = {
  eyebrow: "AI-Native UI Engine • v3.2",
  headlinePrimary: "Describe your interface.",
  headlineAccent: "Ship production React.",
  subtitle:
    "Transform natural-language prompts into accessible, Framer Motion-animated Tailwind components in milliseconds—ready to copy straight into your codebase.",
  defaultPrompt: "Create a SaaS Pro pricing card with annual discount badge",
};

const PROMPT_PRESETS = [
  {
    id: "pricing",
    chipLabel: "SaaS Pro Pricing Card",
    promptText: "Create a SaaS Pro pricing card with annual discount badge",
    componentName: "ProPricingCard.jsx",
    tokensUsed: "412 tokens • 0.38s",
    jsxCode: `<div className="rounded-2xl bg-zinc-900 p-6 border border-violet-500/40">\n  <span className="text-xs font-mono text-violet-300">PRO PLAN • SAVE 20%</span>\n  <h3 className="text-3xl font-extrabold text-white mt-2">$29/mo</h3>\n  <button className="mt-4 w-full py-2.5 rounded-xl bg-violet-500 text-white font-semibold">\n    Start 14-Day Trial\n  </button>\n</div>`,
  },
  {
    id: "telemetry",
    chipLabel: "Realtime KPI Metric",
    promptText: "Build a live edge latency and uptime telemetry card",
    componentName: "EdgeTelemetryCard.jsx",
    tokensUsed: "368 tokens • 0.31s",
    jsxCode: `<div className="rounded-2xl bg-zinc-900 p-6 border border-emerald-500/30">\n  <span className="text-xs font-mono text-emerald-400">● ALL CLUSTERS HEALTHY</span>\n  <div className="text-3xl font-extrabold text-white mt-2">14.2 ms</div>\n  <p className="text-xs text-zinc-400 mt-1">99.99% Uptime SLA across 35 PoPs</p>\n</div>`,
  },
  {
    id: "security",
    chipLabel: "Passkey Auth Gate",
    promptText: "Design a biometric passkey authentication prompt card",
    componentName: "PasskeyGate.jsx",
    tokensUsed: "390 tokens • 0.35s",
    jsxCode: `<div className="rounded-2xl bg-zinc-900 p-6 border border-amber-400/35">\n  <span className="text-xs font-mono text-amber-300">WEBAUTHN FIDO2</span>\n  <h3 className="text-xl font-bold text-white mt-2">Verify Biometric Key</h3>\n  <button className="mt-4 w-full py-2.5 rounded-xl bg-amber-400 text-zinc-950 font-bold">\n    Authenticate Session\n  </button>\n</div>`,
  },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function HeroAiPromptStudio() {
  const [promptInput, setPromptInput] = useState(HERO_CONFIG.defaultPrompt);
  const [activePresetId, setActivePresetId] = useState("pricing");
  const [workbenchTab, setWorkbenchTab] = useState("preview"); // "preview" | "code"
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [demoActionDone, setDemoActionDone] = useState(false);

  const activePreset =
    PROMPT_PRESETS.find((p) => p.id === activePresetId) || PROMPT_PRESETS[0];

  // [HANDLER]: Select a prompt chip and trigger synthesis animation
  const handleSelectChip = (preset) => {
    setPromptInput(preset.promptText);
    setDemoActionDone(false);
    setIsSynthesizing(true);
    setTimeout(() => {
      setActivePresetId(preset.id);
      setIsSynthesizing(false);
    }, 360);
  };

  // [HANDLER]: Custom prompt form submit
  const handleGenerateSubmit = (e) => {
    e.preventDefault();
    if (!promptInput.trim() || isSynthesizing) return;
    setDemoActionDone(false);
    setIsSynthesizing(true);

    // Match keyword or cycle to next preset for visual feedback
    const lower = promptInput.toLowerCase();
    let targetId = activePresetId;
    if (
      lower.includes("metric") ||
      lower.includes("latency") ||
      lower.includes("chart")
    ) {
      targetId = "telemetry";
    } else if (
      lower.includes("auth") ||
      lower.includes("passkey") ||
      lower.includes("login")
    ) {
      targetId = "security";
    } else if (
      lower.includes("price") ||
      lower.includes("pricing") ||
      lower.includes("plan")
    ) {
      targetId = "pricing";
    } else {
      const nextIdx =
        (PROMPT_PRESETS.findIndex((p) => p.id === activePresetId) + 1) %
        PROMPT_PRESETS.length;
      targetId = PROMPT_PRESETS[nextIdx].id;
    }

    setTimeout(() => {
      setActivePresetId(targetId);
      setIsSynthesizing(false);
    }, 450);
  };

  // [HANDLER]: Copy active JSX snippet
  const handleCopyJsx = () => {
    navigator.clipboard?.writeText(activePreset.jsxCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <section
      id="ai-studio-hero"
      aria-labelledby="ai-workbench-heading"
      className="relative w-full bg-[#FAF9F6] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-stone-950 overflow-hidden font-sans select-none border-b border-stone-200/90">
      {/* Subtle Architectural Dot Matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#d6d3d1_1px,transparent_1px)] [background-size:24px_24px] opacity-55 pointer-events-none"
      />

      <div className="relative mx-auto max-w-5xl z-10">
        {/* ==================== 1. EDITORIAL CENTERED HEADLINE ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-1.5 text-xs font-mono font-semibold text-stone-800 shadow-2xs">
            <RiSparklingFill className="w-3.5 h-3.5 text-violet-600" />
            <span>{HERO_CONFIG.eyebrow}</span>
          </span>

          <h1
            id="ai-workbench-heading"
            className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-tight text-stone-950 leading-[1.06]">
            {HERO_CONFIG.headlinePrimary}{" "}
            <span className="block bg-gradient-to-r from-violet-600 via-indigo-600 to-stone-900 bg-clip-text text-transparent">
              {HERO_CONFIG.headlineAccent}
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm sm:text-lg text-stone-600 leading-relaxed">
            {HERO_CONFIG.subtitle}
          </p>
        </motion.div>

        {/* ==================== 2. INTERACTIVE AI PROMPT-TO-UI WORKBENCH ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14 }}
          className="mt-12 rounded-[2rem] bg-[#0D0D11] text-white p-5 sm:p-8 shadow-[0_30px_80px_rgba(28,25,23,0.18)] border border-stone-800 space-y-6">
          {/* Prompt Input Bar */}
          <form onSubmit={handleGenerateSubmit} className="space-y-3">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-2 rounded-2xl bg-white/[0.04] border border-white/12 focus-within:border-violet-400/60 transition-colors">
              <div className="flex items-center gap-2.5 pl-3 flex-1 min-w-0">
                <FiCommand className="w-4 h-4 text-violet-400 shrink-0" />
                <label htmlFor="ai-hero-prompt-input" className="sr-only">
                  Describe a UI component to generate
                </label>
                <input
                  id="ai-hero-prompt-input"
                  type="text"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder="Describe any React + Tailwind component..."
                  className="w-full bg-transparent py-2 text-xs sm:text-sm font-mono text-white placeholder:text-zinc-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSynthesizing}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 hover:brightness-110 disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0 shadow-lg shadow-violet-600/25">
                {isSynthesizing ? (
                  <>
                    <FiRefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Synthesizing...</span>
                  </>
                ) : (
                  <>
                    <RiSparklingFill className="w-3.5 h-3.5" />
                    <span>Generate UI</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Prompt Preset Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-mono text-zinc-500">
                Try prompt:
              </span>
              {PROMPT_PRESETS.map((preset) => {
                const isSelected = activePresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectChip(preset)}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-violet-500/20 border-violet-400/50 text-violet-200"
                        : "bg-white/[0.03] hover:bg-white/[0.08] border-white/10 text-zinc-400 hover:text-white"
                    }`}>
                    {preset.chipLabel}
                  </button>
                );
              })}
            </div>
          </form>

          {/* Output Stage: Preview vs. React JSX Switcher */}
          <div className="rounded-2xl bg-[#14141A] border border-white/10 overflow-hidden">
            {/* Stage Toolbar */}
            <div className="px-4 sm:px-5 py-3 bg-white/[0.02] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-mono text-zinc-300">
                  {activePreset.componentName}
                </span>
                <span className="hidden sm:inline text-[11px] font-mono text-zinc-500">
                  ({activePreset.tokensUsed})
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Preview / Code Toggle */}
                <div className="flex bg-black/60 p-1 rounded-lg border border-white/10">
                  <button
                    type="button"
                    onClick={() => setWorkbenchTab("preview")}
                    className={`px-3 py-1 rounded-md text-[11px] font-mono inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      workbenchTab === "preview"
                        ? "bg-white text-zinc-950 font-bold"
                        : "text-zinc-400 hover:text-white"
                    }`}>
                    <FiEye className="w-3 h-3" />
                    <span>Preview</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setWorkbenchTab("code")}
                    className={`px-3 py-1 rounded-md text-[11px] font-mono inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      workbenchTab === "code"
                        ? "bg-white text-zinc-950 font-bold"
                        : "text-zinc-400 hover:text-white"
                    }`}>
                    <FiCode className="w-3 h-3" />
                    <span>JSX</span>
                  </button>
                </div>

                {/* Copy JSX Button */}
                <button
                  type="button"
                  onClick={handleCopyJsx}
                  aria-label="Copy generated JSX"
                  className="px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[11px] font-mono text-zinc-300 inline-flex items-center gap-1.5 transition-colors cursor-pointer">
                  {copiedCode ? (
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
            </div>

            {/* Stage Canvas Body */}
            <div className="p-6 sm:p-10 min-h-[240px] flex items-center justify-center bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:18px_18px]">
              <AnimatePresence mode="wait">
                {workbenchTab === "code" ? (
                  <motion.pre
                    key={`code-${activePreset.id}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="w-full max-w-xl rounded-xl bg-black/80 border border-white/10 p-4 font-mono text-xs text-violet-200 overflow-x-auto leading-relaxed">
                    <code>{activePreset.jsxCode}</code>
                  </motion.pre>
                ) : (
                  <motion.div
                    key={`preview-${activePreset.id}`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                    className="w-full max-w-sm">
                    {activePreset.id === "pricing" && (
                      <div className="rounded-2xl bg-zinc-900/95 border border-violet-500/40 p-6 shadow-2xl space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-violet-300 uppercase">
                            Pro Workspace
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                            SAVE 20%
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-4xl font-extrabold text-white">
                            $29
                          </span>
                          <span className="text-xs text-zinc-400">/month</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDemoActionDone(true)}
                          className="w-full py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
                          <span>
                            {demoActionDone
                              ? "Trial Activated ✓"
                              : "Start 14-Day Trial"}
                          </span>
                          {!demoActionDone && (
                            <FiArrowRight className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    )}

                    {activePreset.id === "telemetry" && (
                      <div className="rounded-2xl bg-zinc-900/95 border border-emerald-500/35 p-6 shadow-2xl space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-emerald-400 flex items-center gap-1.5">
                            <FiTrendingUp className="w-3.5 h-3.5" />
                            <span>Edge Runtime</span>
                          </span>
                          <span className="text-zinc-400">35 PoPs</span>
                        </div>
                        <div className="text-4xl font-extrabold text-white font-mono">
                          14.2 ms
                        </div>
                        <p className="text-xs text-zinc-400">
                          99.99% Uptime SLA with zero cold-start isolates.
                        </p>
                      </div>
                    )}

                    {activePreset.id === "security" && (
                      <div className="rounded-2xl bg-zinc-900/95 border border-amber-400/35 p-6 shadow-2xl space-y-4">
                        <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
                          <FiShield className="w-4 h-4" />
                          <span>WEBAUTHN PASSKEY</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white">
                            Biometric Verification
                          </h3>
                          <p className="text-xs text-zinc-400 mt-0.5">
                            Hardware-backed zero-trust authentication.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDemoActionDone(true)}
                          className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs font-bold transition-colors cursor-pointer">
                          {demoActionDone
                            ? "Identity Verified ✓"
                            : "Authenticate Passkey"}
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
