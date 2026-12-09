// // PricingBentoGrid.jsx
// import React from "react";
// import {
//   FiCheck,
//   FiArrowRight,
//   FiZap,
//   FiUsers,
//   FiHeadphones,
// } from "react-icons/fi";
// import { motion } from "framer-motion";

// const addons = [
//   { icon: FiZap, title: "Priority Processing", desc: "2x faster renders" },
//   { icon: FiUsers, title: "Extra Seats", desc: "$5 per member" },
//   { icon: FiHeadphones, title: "Dedicated Support", desc: "1-on-1 onboarding" },
// ];

// export default function PricingBentoGrid() {
//   return (
//     <section className="bg-neutral-950 py-24 px-6 text-white">
//       <div className="mx-auto max-w-6xl">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mb-12 text-center text-4xl font-bold tracking-tight md:text-5xl">
//           Pick your{" "}
//           <span className="bg-gradient-to-r from-amber-400 to-rose-400 bg-clip-text text-transparent">
//             plan
//           </span>
//         </motion.h2>
//         <div className="grid gap-4 md:grid-cols-3">
//           {/* Main plan */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.96 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//             className="relative overflow-hidden rounded-3xl border border-amber-500/40 bg-gradient-to-br from-amber-950/30 via-neutral-950 to-neutral-950 p-10 md:col-span-2">
//             <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />
//             <span className="rounded-full bg-amber-500/15 px-3 py-1 text-[10px] font-bold tracking-widest text-amber-300 uppercase">
//               Best Value
//             </span>
//             <h3 className="mt-6 text-3xl font-bold">Studio Plan</h3>
//             <p className="mt-2 max-w-md text-sm text-zinc-400">
//               Everything a growing studio needs — unlimited projects, priority
//               rendering and team collaboration.
//             </p>
//             <p className="mt-8 text-5xl font-extrabold">
//               $49<span className="text-lg font-normal text-zinc-500">/mo</span>
//             </p>
//             <div className="mt-8 flex flex-wrap gap-3">
//               {[
//                 "Unlimited Projects",
//                 "Priority Rendering",
//                 "Team Collaboration",
//                 "API Access",
//               ].map((f) => (
//                 <span
//                   key={f}
//                   className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-zinc-300">
//                   <FiCheck className="text-amber-400" />
//                   {f}
//                 </span>
//               ))}
//             </div>
//             <a
//               href="#contact"
//               className="mt-10 inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-amber-400">
//               Start Free Trial <FiArrowRight />
//             </a>
//           </motion.div>
//           {/* Add-ons */}
//           {addons.map((a, i) => (
//             <motion.div
//               key={a.title}
//               initial={{ opacity: 0, y: 24 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.15 + i * 0.1 }}
//               className="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-all hover:-translate-y-1 hover:border-amber-500/40">
//               <a.icon className="mb-4 h-6 w-6 text-amber-300" />
//               <h4 className="font-semibold">{a.title}</h4>
//               <p className="mt-1 text-sm text-zinc-400">{a.desc}</p>
//               <button className="mt-5 text-xs font-semibold text-amber-300 opacity-0 transition group-hover:opacity-100">
//                 Add on →
//               </button>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Dynamic Pricing Tables Pack (Design 04: Bento Plan Builder)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Asymmetric Bento grid combining an Obsidian flagship card with light tiles
 *   - Interactive Team Seats slider (1–25 seats) with live cost recalculation
 *   - Clickable Modular Add-On Bento cards that dynamically update the total price
 *   - Synced Monthly / Yearly (-20%) billing switch & itemized breakdown pills
 *   - Iframe-safe CTA confirmation, ARIA accessibility & top-level config block
 * ============================================================================
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCheck,
  FiArrowRight,
  FiZap,
  FiUsers,
  FiHeadphones,
  FiShield,
  FiPlus,
  FiSliders,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize base plan, seat rules & modular add-ons
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Modular Bento Pricing",
  headingPrimary: "Build your",
  headingAccent: "studio stack.",
  subtitle:
    "Start with our all-inclusive Studio core, slide to match your team size, and snap on modular power-ups only when you need them.",
  yearlyDiscountRate: 0.8, // 20% off when billed annually
  discountBadge: "SAVE 20%",
};

const BASE_PLAN_CONFIG = {
  badge: "Flagship Core",
  name: "Studio Workspace",
  description:
    "Everything a modern product team needs — unlimited projects, real-time multiplayer canvas, and full API access.",
  monthlyBasePrice: 49,
  includedSeats: 3,
  pricePerExtraSeat: 8,
  maxSeats: 25,
  ctaText: "Launch Studio Workspace",
  href: "#launch-studio",
  coreFeatures: [
    "Unlimited Projects & Staging",
    "Multiplayer Design Canvas",
    "REST & Webhook API",
    "Automated Daily Backups",
  ],
};

const MODULAR_ADDONS = [
  {
    id: "priority-gpu",
    icon: FiZap,
    title: "Priority GPU Rendering",
    description: "2.5x faster build pipelines and dedicated edge worker nodes.",
    monthlyPrice: 15,
    tag: "Performance",
  },
  {
    id: "dedicated-onboarding",
    icon: FiHeadphones,
    title: "Dedicated Concierge",
    description: "1-on-1 architecture onboarding and private Slack channel.",
    monthlyPrice: 25,
    tag: "Support",
  },
  {
    id: "compliance-vault",
    icon: FiShield,
    title: "SOC2 & Audit Vault",
    description:
      "Immutable 1-year activity logs, SAML SSO, and IP allowlisting.",
    monthlyPrice: 19,
    tag: "Security",
  },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function PricingBentoGrid() {
  const [isYearly, setIsYearly] = useState(true);
  const [seatCount, setSeatCount] = useState(5);
  const [selectedAddons, setSelectedAddons] = useState(["priority-gpu"]);
  const [planConfirmed, setPlanConfirmed] = useState(false);

  // [HANDLER]: Toggle modular add-on selection
  const handleToggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId],
    );
  };

  // [CALCULATION]: Compute live monthly equivalent & itemized breakdown
  const multiplier = isYearly ? SECTION_CONFIG.yearlyDiscountRate : 1;

  const extraSeatsCount = Math.max(
    0,
    seatCount - BASE_PLAN_CONFIG.includedSeats,
  );
  const extraSeatsMonthly =
    extraSeatsCount * BASE_PLAN_CONFIG.pricePerExtraSeat;

  const activeAddonObjects = MODULAR_ADDONS.filter((addon) =>
    selectedAddons.includes(addon.id),
  );
  const addonsMonthly = activeAddonObjects.reduce(
    (sum, item) => sum + item.monthlyPrice,
    0,
  );

  const rawMonthlyTotal =
    BASE_PLAN_CONFIG.monthlyBasePrice + extraSeatsMonthly + addonsMonthly;
  const finalMonthlyTotal = Math.round(rawMonthlyTotal * multiplier);
  const annualSavings = (rawMonthlyTotal - finalMonthlyTotal) * 12;

  // [HANDLER]: Iframe-safe workspace launch confirmation
  const handleLaunchPlan = (e) => {
    if (BASE_PLAN_CONFIG.href.startsWith("#")) {
      e.preventDefault();
      setPlanConfirmed(true);
      setTimeout(() => setPlanConfirmed(false), 2600);

      const target = document.querySelector(BASE_PLAN_CONFIG.href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="bento-pricing"
      aria-labelledby="bento-builder-heading"
      className="relative w-full bg-[#F6F5F0] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-zinc-950 border-t border-zinc-300/80 font-sans select-none overflow-hidden">
      <div className="mx-auto max-w-6xl relative z-10">
        {/* ==================== 1. HEADER & BILLING CYCLE SWITCH ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-zinc-300/90 text-xs font-mono uppercase tracking-widest text-zinc-700 shadow-2xs">
            <FiSliders
              className="w-3.5 h-3.5 text-amber-600"
              aria-hidden="true"
            />
            <span>{SECTION_CONFIG.eyebrow}</span>
          </span>

          <h2
            id="bento-builder-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 leading-[1.08]">
            {SECTION_CONFIG.headingPrimary}{" "}
            <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
              {SECTION_CONFIG.headingAccent}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            {SECTION_CONFIG.subtitle}
          </p>

          {/* Spring Billing Toggle */}
          <div className="pt-2 flex justify-center">
            <div className="inline-flex items-center rounded-full bg-white border border-zinc-300/90 p-1 shadow-2xs relative">
              <button
                type="button"
                aria-pressed={!isYearly}
                onClick={() => setIsYearly(false)}
                className={`relative px-5 py-2 rounded-full text-xs font-semibold transition-colors z-10 cursor-pointer ${
                  !isYearly ? "text-white" : "text-zinc-600 hover:text-zinc-950"
                }`}>
                {!isYearly && (
                  <motion.div
                    layoutId="bento-builder-cycle-pill"
                    className="absolute inset-0 bg-zinc-950 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                Monthly
              </button>

              <button
                type="button"
                aria-pressed={isYearly}
                onClick={() => setIsYearly(true)}
                className={`relative flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold transition-colors z-10 cursor-pointer ${
                  isYearly ? "text-white" : "text-zinc-600 hover:text-zinc-950"
                }`}>
                {isYearly && (
                  <motion.div
                    layoutId="bento-builder-cycle-pill"
                    className="absolute inset-0 bg-zinc-950 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span>Yearly</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-400 text-zinc-950">
                  {SECTION_CONFIG.discountBadge}
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* ==================== 2. TOP ASYMMETRIC BENTO ROW ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
          {/* Left 7 Columns: Flagship Obsidian Studio Plan Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 relative overflow-hidden rounded-3xl bg-[#0E0E11] text-white p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.16)] flex flex-col justify-between">
            {/* Ambient Warm Glow */}
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl pointer-events-none"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-amber-400/15 border border-amber-400/30 px-3.5 py-1 text-[10px] font-mono font-bold tracking-widest text-amber-300 uppercase">
                  {BASE_PLAN_CONFIG.badge}
                </span>
                {isYearly && annualSavings > 0 && (
                  <span className="text-xs font-mono text-emerald-400">
                    You save ${annualSavings}/yr
                  </span>
                )}
              </div>

              <h3 className="mt-5 text-2xl sm:text-3xl font-bold tracking-tight">
                {BASE_PLAN_CONFIG.name}
              </h3>

              <p className="mt-2 max-w-lg text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {BASE_PLAN_CONFIG.description}
              </p>

              {/* Live Calculated Price Display */}
              <div className="mt-7 flex items-baseline gap-2.5">
                {isYearly && (
                  <span className="text-xl font-semibold text-zinc-500 line-through [font-variant-numeric:tabular-nums]">
                    ${rawMonthlyTotal}
                  </span>
                )}
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold text-amber-400 mr-0.5">
                    $
                  </span>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={finalMonthlyTotal}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white [font-variant-numeric:tabular-nums]">
                      {finalMonthlyTotal}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="text-sm text-zinc-400">/ month</span>
              </div>

              {/* Core Features + Active Add-On Pills */}
              <div className="mt-7 flex flex-wrap gap-2">
                {BASE_PLAN_CONFIG.coreFeatures.map((feat) => (
                  <span
                    key={feat}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-xs text-zinc-200">
                    <FiCheck className="text-amber-400 shrink-0" />
                    <span>{feat}</span>
                  </span>
                ))}

                {activeAddonObjects.map((addon) => (
                  <span
                    key={addon.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3.5 py-1.5 text-xs font-medium text-amber-200">
                    <FiPlus className="w-3 h-3 text-amber-400 shrink-0" />
                    <span>{addon.title}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Launch CTA */}
            <div className="relative z-10 mt-9 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs font-mono text-zinc-400">
                {seatCount} {seatCount === 1 ? "seat" : "seats"} •{" "}
                {activeAddonObjects.length}{" "}
                {activeAddonObjects.length === 1 ? "add-on" : "add-ons"} active
              </div>

              <a
                href={BASE_PLAN_CONFIG.href}
                onClick={handleLaunchPlan}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs sm:text-sm font-bold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  planConfirmed
                    ? "bg-emerald-400 text-zinc-950"
                    : "bg-amber-400 hover:bg-amber-300 text-zinc-950 shadow-lg shadow-amber-400/20"
                }`}>
                <span>
                  {planConfirmed
                    ? `Configured at $${finalMonthlyTotal}/mo ✓`
                    : BASE_PLAN_CONFIG.ctaText}
                </span>
                {!planConfirmed && <FiArrowRight className="w-4 h-4" />}
              </a>
            </div>
          </motion.div>

          {/* Right 5 Columns: Team Seats Slider & Live Receipt Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5 rounded-3xl bg-white border border-zinc-300/90 p-7 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500">
                  <FiUsers className="w-4 h-4 text-amber-600" />
                  <span>Team Capacity</span>
                </span>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                  {seatCount} / {BASE_PLAN_CONFIG.maxSeats} Seats
                </span>
              </div>

              <div>
                <h4 className="text-lg font-bold text-zinc-950">
                  Scale seats as you hire
                </h4>
                <p className="text-xs text-zinc-500 mt-1">
                  First {BASE_PLAN_CONFIG.includedSeats} seats included free.
                  Additional seats are ${BASE_PLAN_CONFIG.pricePerExtraSeat}/mo
                  each.
                </p>
              </div>

              {/* Interactive Range Slider */}
              <div className="pt-2 space-y-2">
                <label htmlFor="bento-seat-slider" className="sr-only">
                  Select number of team seats
                </label>
                <input
                  id="bento-seat-slider"
                  type="range"
                  min={1}
                  max={BASE_PLAN_CONFIG.maxSeats}
                  value={seatCount}
                  onChange={(e) => setSeatCount(Number(e.target.value))}
                  className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-zinc-950"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                  <span>1 seat</span>
                  <span>10 seats</span>
                  <span>25 seats</span>
                </div>
              </div>
            </div>

            {/* Itemized Cost Summary */}
            <div className="pt-5 border-t border-zinc-200/80 space-y-2.5 text-xs">
              <div className="flex justify-between text-zinc-600">
                <span>
                  Base Studio Plan ({BASE_PLAN_CONFIG.includedSeats} seats)
                </span>
                <span className="font-mono font-semibold text-zinc-900">
                  ${Math.round(BASE_PLAN_CONFIG.monthlyBasePrice * multiplier)}
                  /mo
                </span>
              </div>

              <div className="flex justify-between text-zinc-600">
                <span>
                  Extra Seats ({extraSeatsCount} × $
                  {BASE_PLAN_CONFIG.pricePerExtraSeat})
                </span>
                <span className="font-mono font-semibold text-zinc-900">
                  +${Math.round(extraSeatsMonthly * multiplier)}/mo
                </span>
              </div>

              <div className="flex justify-between text-zinc-600">
                <span>Selected Add-Ons ({activeAddonObjects.length})</span>
                <span className="font-mono font-semibold text-zinc-900">
                  +${Math.round(addonsMonthly * multiplier)}/mo
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ==================== 3. BOTTOM INTERACTIVE ADD-ON BENTO CARDS ==================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {MODULAR_ADDONS.map((addon, idx) => {
            const IconComponent = addon.icon;
            const isAdded = selectedAddons.includes(addon.id);
            const displayPrice = Math.round(addon.monthlyPrice * multiplier);

            return (
              <motion.button
                key={addon.id}
                type="button"
                aria-pressed={isAdded}
                onClick={() => handleToggleAddon(addon.id)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group text-left rounded-3xl p-6 sm:p-7 border transition-all duration-200 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                  isAdded
                    ? "bg-white border-2 border-zinc-950 shadow-[0_14px_30px_rgba(0,0,0,0.07)] -translate-y-0.5"
                    : "bg-white/80 hover:bg-white border-zinc-300/90 hover:border-zinc-400"
                }`}>
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors ${
                        isAdded
                          ? "bg-zinc-950 text-amber-400"
                          : "bg-zinc-100 text-zinc-700 group-hover:bg-zinc-200"
                      }`}>
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-mono font-bold transition-colors ${
                        isAdded
                          ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                          : "bg-zinc-100 text-zinc-600 group-hover:bg-zinc-950 group-hover:text-white"
                      }`}>
                      {isAdded ? (
                        <>
                          <FiCheck className="w-3 h-3" />
                          <span>Included</span>
                        </>
                      ) : (
                        <>
                          <FiPlus className="w-3 h-3" />
                          <span>Add +${displayPrice}/mo</span>
                        </>
                      )}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-zinc-950">
                    {addon.title}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-zinc-500 leading-relaxed">
                    {addon.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center justify-between text-xs">
                  <span className="font-mono text-zinc-400 uppercase">
                    {addon.tag}
                  </span>
                  <span className="font-mono font-bold text-zinc-900">
                    +${displayPrice}/mo
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
