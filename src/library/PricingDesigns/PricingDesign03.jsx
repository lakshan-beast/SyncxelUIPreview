// // PricingComparisonTable.jsx
// import React from "react";
// import { FiCheck, FiX, FiArrowRight } from "react-icons/fi";
// import { motion } from "framer-motion";

// const groups = [
//   {
//     label: "Core",
//     rows: [
//       { feature: "Projects", values: ["3", "Unlimited", "Unlimited"] },
//       { feature: "Team Members", values: ["1", "10", "Unlimited"] },
//       { feature: "API Access", values: [false, true, true] },
//     ],
//   },
//   {
//     label: "Security",
//     rows: [
//       { feature: "Two-Factor Auth", values: [true, true, true] },
//       { feature: "SSO / SAML", values: [false, false, true] },
//       { feature: "Audit Logs", values: [false, true, true] },
//     ],
//   },
//   {
//     label: "Support",
//     rows: [
//       { feature: "Support", values: ["Community", "Priority", "Dedicated"] },
//       { feature: "Uptime SLA", values: ["—", "99.9%", "99.99%"] },
//     ],
//   },
// ];

// function Cell({ v }) {
//   if (v === true) return <FiCheck className="mx-auto text-emerald-400" />;
//   if (v === false) return <FiX className="mx-auto text-zinc-600" />;
//   return <span className="text-sm text-zinc-300">{v}</span>;
// }

// export default function PricingComparisonTable() {
//   return (
//     <section className="bg-neutral-950 py-24 px-6 text-white">
//       <div className="mx-auto max-w-5xl">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mb-12 text-center text-4xl font-bold tracking-tight md:text-5xl">
//           Compare{" "}
//           <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
//             plans
//           </span>
//         </motion.h2>
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]">
//           <div className="grid grid-cols-4 border-b border-white/10 bg-white/[0.03] backdrop-blur">
//             <div className="p-5 text-sm font-medium text-zinc-400">
//               Features
//             </div>
//             {["Starter", "Pro", "Enterprise"].map((h, i) => (
//               <div
//                 key={h}
//                 className={`p-5 text-center text-sm font-semibold ${i === 1 ? "bg-violet-500/10 text-violet-300" : ""}`}>
//                 {h}
//               </div>
//             ))}
//           </div>
//           {groups.map((g) => (
//             <div key={g.label}>
//               <div className="bg-white/[0.02] px-5 py-2.5 text-[11px] font-bold tracking-widest text-zinc-500 uppercase">
//                 {g.label}
//               </div>
//               {g.rows.map((r) => (
//                 <div
//                   key={r.feature}
//                   className="grid grid-cols-4 border-t border-white/5 transition-colors hover:bg-white/[0.03]">
//                   <div className="p-4 text-sm text-zinc-300">{r.feature}</div>
//                   {r.values.map((v, i) => (
//                     <div
//                       key={i}
//                       className={`flex items-center justify-center p-4 ${i === 1 ? "bg-violet-500/[0.06]" : ""}`}>
//                       <Cell v={v} />
//                     </div>
//                   ))}
//                 </div>
//               ))}
//             </div>
//           ))}
//           <div className="grid grid-cols-4 border-t border-white/10 p-5">
//             <div />
//             {["Choose Starter", "Choose Pro", "Contact Sales"].map((c, i) => (
//               <a
//                 key={c}
//                 href="#contact"
//                 className={`mx-auto flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${i === 1 ? "bg-violet-500 hover:bg-violet-400" : "border border-white/15 hover:bg-white/10"}`}>
//                 {c} <FiArrowRight className="text-[10px]" />
//               </a>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Dynamic Pricing Tables Pack (Design 03: Comparison Matrix)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Architectural dark-mode SaaS feature comparison matrix with sticky headers
 *   - Built-in "Differences Only" toggle filter to isolate plan upgrades
 *   - Live Monthly / Yearly billing toggle synced across desktop & mobile headers
 *   - Dedicated responsive Mobile Plan Switcher (zero crushed 4-column tables)
 *   - Interactive feature tooltips, semantic HTML table A11y & iframe-safe CTAs
 * ============================================================================
 */

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCheck,
  FiMinus,
  FiArrowRight,
  FiInfo,
  FiSliders,
  FiLayers,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize plans, pricing, feature groups & rows
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Plan Breakdown",
  headingPrimary: "Compare every",
  headingAccent: "capability.",
  subtitle:
    "Inspect limits, security compliance, and support SLAs side-by-side. Toggle differences only to see what unlocks as you scale.",
  diffToggleLabel: "Highlight differences only",
};

const PLANS_HEADER = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For solo builders",
    monthlyPrice: 15,
    yearlyPrice: 12,
    highlighted: false,
    ctaText: "Start Starter",
    href: "#starter",
  },
  {
    id: "pro",
    name: "Pro",
    badge: "Recommended",
    tagline: "For scaling teams",
    monthlyPrice: 39,
    yearlyPrice: 31,
    highlighted: true,
    ctaText: "Choose Pro",
    href: "#pro",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For large orgs",
    monthlyPrice: 99,
    yearlyPrice: 79,
    highlighted: false,
    ctaText: "Contact Sales",
    href: "#enterprise",
  },
];

const COMPARISON_GROUPS = [
  {
    label: "Core Infrastructure",
    rows: [
      {
        id: "projects",
        feature: "Active Workspaces",
        tooltip:
          "Isolated environments for staging, preview, and production apps.",
        values: ["3", "Unlimited", "Unlimited"],
      },
      {
        id: "members",
        feature: "Team Collaborators",
        tooltip: null,
        values: ["1 seat", "Up to 15", "Unlimited"],
      },
      {
        id: "bandwidth",
        feature: "Edge Bandwidth",
        tooltip: "Global CDN transfer included per billing cycle.",
        values: ["100 GB", "1 TB", "Custom SLA"],
      },
      {
        id: "api-access",
        feature: "REST & GraphQL API",
        tooltip: null,
        values: [false, true, true],
      },
    ],
  },
  {
    label: "Security & Governance",
    rows: [
      {
        id: "2fa",
        feature: "Two-Factor Authentication",
        tooltip: "TOTP authenticator apps and hardware WebAuthn passkeys.",
        values: [true, true, true],
      },
      {
        id: "audit-logs",
        feature: "Immutable Audit Logs",
        tooltip: "Track every workspace mutation with IP and user attribution.",
        values: [false, true, true],
      },
      {
        id: "sso",
        feature: "SAML 2.0 SSO & SCIM",
        tooltip: "Enterprise directory sync with Okta, OneLogin & Azure AD.",
        values: [false, false, true],
      },
      {
        id: "soc2",
        feature: "SOC2 Type II & HIPAA BAA",
        tooltip: null,
        values: [false, false, true],
      },
    ],
  },
  {
    label: "Support & Reliability",
    rows: [
      {
        id: "support-tier",
        feature: "Support Channel",
        tooltip: null,
        values: ["Community", "Priority Desk", "Dedicated Slack"],
      },
      {
        id: "uptime-sla",
        feature: "Guaranteed Uptime SLA",
        tooltip: "Financially backed availability commitment.",
        values: [false, "99.9%", "99.99%"],
      },
      {
        id: "onboarding",
        feature: "Architecture Migration Review",
        tooltip: null,
        values: [false, false, true],
      },
    ],
  },
];

// ============================================================================
// [2] CELL RENDERER HELPER
// ============================================================================

function MatrixValueCell({ value, isHighlighted }) {
  if (value === true) {
    return (
      <span
        aria-label="Included"
        className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${
          isHighlighted
            ? "bg-cyan-400/20 text-cyan-300 border border-cyan-400/30"
            : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"
        }`}>
        <FiCheck className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
    );
  }

  if (value === false) {
    return (
      <span
        aria-label="Not included"
        className="inline-flex items-center justify-center w-6 h-6 text-zinc-600">
        <FiMinus className="w-4 h-4" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      className={`text-xs sm:text-sm font-medium ${
        isHighlighted ? "text-white font-semibold" : "text-zinc-300"
      }`}>
      {value}
    </span>
  );
}

// ============================================================================
// [3] MAIN COMPONENT LOGIC
// ============================================================================

export default function PricingComparisonTable() {
  const [isYearly, setIsYearly] = useState(true);
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const [mobilePlanIdx, setMobilePlanIdx] = useState(1); // Default to "Pro" on mobile
  const [openTooltipId, setOpenTooltipId] = useState(null);
  const [selectedPlanId, setSelectedPlanId] = useState(null);

  // [MEMO]: Filter out identical rows when "Highlight differences only" is active
  const visibleGroups = useMemo(() => {
    if (!onlyDifferences) return COMPARISON_GROUPS;

    return COMPARISON_GROUPS.map((group) => ({
      ...group,
      rows: group.rows.filter((row) => {
        const firstVal = row.values[0];
        return !row.values.every((v) => v === firstVal);
      }),
    })).filter((group) => group.rows.length > 0);
  }, [onlyDifferences]);

  // [HANDLER]: Iframe-safe plan selection feedback
  const handleSelectPlan = (e, plan) => {
    if (plan.href.startsWith("#")) {
      e.preventDefault();
      setSelectedPlanId(plan.id);
      setTimeout(() => setSelectedPlanId(null), 2400);

      const target = document.querySelector(plan.href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const activeMobilePlan = PLANS_HEADER[mobilePlanIdx];

  return (
    <section
      id="compare-plans"
      aria-labelledby="comparison-matrix-heading"
      className="relative w-full bg-[#05070c] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-white font-sans select-none border-t border-white/[0.07]">
      {/* Subtle Ambient Cyan/Blue Glow */}
      <div
        aria-hidden="true"
        className="absolute top-16 left-1/2 -translate-x-1/2 w-[720px] h-[280px] bg-gradient-to-r from-cyan-500/[0.08] via-blue-600/[0.08] to-indigo-500/[0.08] blur-[140px] pointer-events-none rounded-full"
      />

      <div className="mx-auto max-w-6xl relative z-10">
        {/* ==================== 1. HEADER & UTILITY CONTROLS ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-mono uppercase tracking-widest">
            <FiLayers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SECTION_CONFIG.eyebrow}</span>
          </span>

          <h2
            id="comparison-matrix-heading"
            className="text-3xl sm:text-5xl font-bold tracking-tight">
            {SECTION_CONFIG.headingPrimary}{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 bg-clip-text text-transparent">
              {SECTION_CONFIG.headingAccent}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            {SECTION_CONFIG.subtitle}
          </p>

          {/* Interactive Controls Row: Billing Switch + "Differences Only" Toggle */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {/* Monthly / Yearly Toggle */}
            <div className="inline-flex items-center rounded-full bg-white/[0.04] border border-white/10 p-1 relative">
              <button
                type="button"
                aria-pressed={!isYearly}
                onClick={() => setIsYearly(false)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-colors z-10 cursor-pointer ${
                  !isYearly ? "text-zinc-950" : "text-zinc-400 hover:text-white"
                }`}>
                {!isYearly && (
                  <motion.div
                    layoutId="matrix-billing-pill"
                    className="absolute inset-0 bg-white rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                Monthly
              </button>

              <button
                type="button"
                aria-pressed={isYearly}
                onClick={() => setIsYearly(true)}
                className={`relative flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors z-10 cursor-pointer ${
                  isYearly ? "text-zinc-950" : "text-zinc-400 hover:text-white"
                }`}>
                {isYearly && (
                  <motion.div
                    layoutId="matrix-billing-pill"
                    className="absolute inset-0 bg-white rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span>Yearly</span>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-emerald-400/20 text-emerald-500">
                  -20%
                </span>
              </button>
            </div>

            {/* Highlight Differences Only Switch */}
            <button
              type="button"
              role="switch"
              aria-checked={onlyDifferences}
              onClick={() => setOnlyDifferences((prev) => !prev)}
              className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border text-xs font-medium transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                onlyDifferences
                  ? "bg-cyan-500/15 border-cyan-400/50 text-cyan-200"
                  : "bg-white/[0.03] border-white/10 text-zinc-400 hover:text-zinc-200"
              }`}>
              <FiSliders
                className={`w-3.5 h-3.5 ${
                  onlyDifferences ? "text-cyan-400" : "text-zinc-500"
                }`}
              />
              <span>{SECTION_CONFIG.diffToggleLabel}</span>
              <span
                className={`w-7 h-4 rounded-full p-0.5 transition-colors flex items-center ${
                  onlyDifferences
                    ? "bg-cyan-400 justify-end"
                    : "bg-zinc-700 justify-start"
                }`}>
                <span className="w-3 h-3 rounded-full bg-zinc-950 block" />
              </span>
            </button>
          </div>
        </motion.div>

        {/* ==================== 2. MOBILE PLAN VIEW (< 768px) ==================== */}
        <div className="md:hidden space-y-5">
          {/* Mobile Plan Selector Tabs */}
          <div
            role="tablist"
            aria-label="Select plan to inspect"
            className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-white/[0.04] border border-white/10">
            {PLANS_HEADER.map((plan, idx) => {
              const isSelected = mobilePlanIdx === idx;
              return (
                <button
                  key={plan.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setMobilePlanIdx(idx)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-cyan-400 text-zinc-950 shadow-md"
                      : "text-zinc-400 hover:text-white"
                  }`}>
                  {plan.name}
                </button>
              );
            })}
          </div>

          {/* Active Mobile Plan Summary Card */}
          <div className="rounded-3xl border border-white/15 bg-[#0b0e17] p-6 space-y-5">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white">
                    {activeMobilePlan.name}
                  </h3>
                  {activeMobilePlan.badge && (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-cyan-400/15 text-cyan-300 border border-cyan-400/30">
                      {activeMobilePlan.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {activeMobilePlan.tagline}
                </p>
              </div>

              <div className="text-right">
                <span className="text-3xl font-extrabold text-white [font-variant-numeric:tabular-nums]">
                  $
                  {isYearly
                    ? activeMobilePlan.yearlyPrice
                    : activeMobilePlan.monthlyPrice}
                </span>
                <span className="text-xs text-zinc-400 block">/month</span>
              </div>
            </div>

            {/* Grouped Feature Rows for Active Mobile Plan */}
            <div className="space-y-5">
              {visibleGroups.map((group) => (
                <div key={group.label} className="space-y-2">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400/80">
                    {group.label}
                  </div>
                  <div className="divide-y divide-white/[0.06] rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4">
                    {group.rows.map((row) => (
                      <div
                        key={row.id}
                        className="py-3 flex items-center justify-between gap-3 text-xs">
                        <span className="text-zinc-300 font-medium">
                          {row.feature}
                        </span>
                        <MatrixValueCell
                          value={row.values[mobilePlanIdx]}
                          isHighlighted={activeMobilePlan.highlighted}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={activeMobilePlan.href}
              onClick={(e) => handleSelectPlan(e, activeMobilePlan)}
              className="w-full py-3.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors">
              <span>
                {selectedPlanId === activeMobilePlan.id
                  ? "Selected ✓"
                  : activeMobilePlan.ctaText}
              </span>
              <FiArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* ==================== 3. DESKTOP 4-COLUMN MATRIX (≥ 768px) ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="hidden md:block rounded-3xl border border-white/10 bg-[#090c14]/90 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-visible">
          <table className="w-full border-collapse text-left">
            {/* Sticky Table Header */}
            <thead className="sticky top-0 z-20 bg-[#0b0f19]/95 backdrop-blur-2xl border-b border-white/10">
              <tr>
                <th
                  scope="col"
                  className="w-[34%] p-6 align-bottom rounded-tl-3xl">
                  <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                    Plan Features
                  </span>
                  <p className="text-xs text-zinc-500 font-normal mt-1">
                    {isYearly
                      ? "Showing annual discounted rates"
                      : "Showing standard monthly rates"}
                  </p>
                </th>

                {PLANS_HEADER.map((plan, idx) => {
                  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
                  const isLast = idx === PLANS_HEADER.length - 1;

                  return (
                    <th
                      key={plan.id}
                      scope="col"
                      className={`w-[22%] p-6 text-center align-top relative ${
                        plan.highlighted
                          ? "bg-gradient-to-b from-cyan-500/[0.12] to-cyan-500/[0.04] border-x border-cyan-400/25"
                          : ""
                      } ${isLast ? "rounded-tr-3xl" : ""}`}>
                      {plan.badge && (
                        <span className="inline-block mb-2 px-2.5 py-0.5 rounded-full bg-cyan-400 text-zinc-950 text-[10px] font-mono font-bold uppercase tracking-wider">
                          {plan.badge}
                        </span>
                      )}
                      <div className="text-base font-bold text-white">
                        {plan.name}
                      </div>
                      <div className="mt-2 flex items-baseline justify-center gap-1">
                        <span className="text-3xl font-extrabold text-white [font-variant-numeric:tabular-nums]">
                          ${price}
                        </span>
                        <span className="text-xs font-normal text-zinc-400">
                          /mo
                        </span>
                      </div>
                      <p className="text-[11px] font-normal text-zinc-400 mt-1">
                        {plan.tagline}
                      </p>
                    </th>
                  );
                })}
              </tr>
            </thead>

            {/* Grouped Feature Rows */}
            <tbody className="divide-y divide-white/[0.06]">
              {visibleGroups.map((group) => (
                <React.Fragment key={group.label}>
                  {/* Group Section Subheader */}
                  <tr className="bg-white/[0.025]">
                    <th
                      colSpan={4}
                      scope="colgroup"
                      className="px-6 py-3 text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400/90">
                      {group.label}
                    </th>
                  </tr>

                  {/* Individual Capability Rows */}
                  {group.rows.map((row) => {
                    const isTooltipOpen = openTooltipId === row.id;

                    return (
                      <tr
                        key={row.id}
                        className="transition-colors hover:bg-white/[0.025]">
                        <th
                          scope="row"
                          className="px-6 py-4 text-sm font-medium text-zinc-200 relative">
                          <div className="flex items-center gap-2">
                            <span>{row.feature}</span>

                            {row.tooltip && (
                              <div
                                className="relative inline-flex"
                                onMouseEnter={() => setOpenTooltipId(row.id)}
                                onMouseLeave={() => setOpenTooltipId(null)}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setOpenTooltipId(
                                      isTooltipOpen ? null : row.id,
                                    )
                                  }
                                  aria-label={`Details about ${row.feature}`}
                                  className="text-zinc-500 hover:text-cyan-400 transition-colors cursor-pointer">
                                  <FiInfo className="w-3.5 h-3.5" />
                                </button>

                                <AnimatePresence>
                                  {isTooltipOpen && (
                                    <motion.div
                                      initial={{ opacity: 0, y: 4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      exit={{ opacity: 0, y: 4 }}
                                      transition={{ duration: 0.14 }}
                                      className="absolute left-0 bottom-full mb-2 w-60 rounded-xl bg-zinc-950 border border-white/15 p-3 text-xs font-normal text-zinc-300 shadow-2xl z-30 pointer-events-none">
                                      {row.tooltip}
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            )}
                          </div>
                        </th>

                        {row.values.map((val, colIdx) => {
                          const isColHighlighted =
                            PLANS_HEADER[colIdx].highlighted;
                          return (
                            <td
                              key={colIdx}
                              className={`px-6 py-4 text-center ${
                                isColHighlighted
                                  ? "bg-cyan-500/[0.05] border-x border-cyan-400/15"
                                  : ""
                              }`}>
                              <MatrixValueCell
                                value={val}
                                isHighlighted={isColHighlighted}
                              />
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </React.Fragment>
              ))}
            </tbody>

            {/* Table Footer Action Row */}
            <tfoot className="border-t border-white/10 bg-white/[0.02]">
              <tr>
                <td className="p-6 text-xs text-zinc-500 rounded-bl-3xl">
                  All plans include 256-bit SSL & daily backups.
                </td>

                {PLANS_HEADER.map((plan, idx) => {
                  const isSelected = selectedPlanId === plan.id;
                  const isLast = idx === PLANS_HEADER.length - 1;

                  return (
                    <td
                      key={plan.id}
                      className={`p-6 text-center ${
                        plan.highlighted
                          ? "bg-cyan-500/[0.07] border-x border-b border-cyan-400/25"
                          : ""
                      } ${isLast ? "rounded-br-3xl" : ""}`}>
                      <a
                        href={plan.href}
                        onClick={(e) => handleSelectPlan(e, plan)}
                        className={`inline-flex items-center justify-center gap-1.5 w-full py-3 px-4 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          isSelected
                            ? "bg-emerald-400 text-zinc-950"
                            : plan.highlighted
                              ? "bg-cyan-400 hover:bg-cyan-300 text-zinc-950 shadow-lg shadow-cyan-500/20"
                              : "bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 text-white"
                        }`}>
                        <span>{isSelected ? "Selected ✓" : plan.ctaText}</span>
                        {!isSelected && (
                          <FiArrowRight
                            className="w-3.5 h-3.5"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </td>
                  );
                })}
              </tr>
            </tfoot>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
