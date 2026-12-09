// // PricingBillingToggle.jsx
// import React, { useState } from "react";
// import { FiCheck, FiArrowRight } from "react-icons/fi";
// import { motion, AnimatePresence } from "framer-motion";

// const plans = [
//   { name: "Starter", monthly: 12, yearly: 10, desc: "For solo builders", features: ["3 Projects", "Basic Analytics", "Community Support"], popular: false },
//   { name: "Pro", monthly: 29, yearly: 24, desc: "For growing teams", features: ["Unlimited Projects", "Advanced Analytics", "Priority Support", "Custom Domains"], popular: true },
//   { name: "Enterprise", monthly: 79, yearly: 65, desc: "For large orgs", features: ["Everything in Pro", "SSO / SAML", "Dedicated Manager", "SLA 99.99%"], popular: false },
// ];

// export default function PricingBillingToggle() {
//   const [yearly, setYearly] = useState(true);

//   return (
//     <section className="bg-neutral-950 py-24 px-6 text-white">
//       <div className="mx-auto max-w-6xl">
//         <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 text-center">
//           <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
//             Simple, transparent <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">pricing</span>
//           </h2>
//           <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 p-1.5">
//             <button onClick={() => setYearly(false)} className={`rounded-full px-5 py-2 text-sm font-medium transition ${!yearly ? "bg-white text-neutral-950" : "text-zinc-400"}`}>Monthly</button>
//             <button onClick={() => setYearly(true)} className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition ${yearly ? "bg-white text-neutral-950" : "text-zinc-400"}`}>
//               Yearly <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">SAVE 20%</span>
//             </button>
//           </div>
//         </motion.div>

//         <div className="grid gap-6 md:grid-cols-3">
//           {plans.map((p, i) => (
//             <motion.div
//               key={p.name}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.12, duration: 0.6 }}
//               className={`group relative overflow-hidden rounded-3xl border p-8 backdrop-blur transition-all duration-300 hover:-translate-y-2 ${p.popular ? "border-violet-500/50 bg-gradient-to-b from-violet-950/40 to-neutral-950 shadow-2xl shadow-violet-950/40" : "border-white/10 bg-white/[0.03] hover:border-white/25"}`}
//             >
//               {p.popular && (
//                 <span className="absolute top-5 right-5 rounded-full bg-violet-500 px-3 py-1 text-[10px] font-bold tracking-widest uppercase">Popular</span>
//               )}
//               <h3 className="text-lg font-semibold">{p.name}</h3>
//               <p className="mt-1 text-sm text-zinc-400">{p.desc}</p>
//               <div className="mt-6 flex items-end gap-2">
//                 <AnimatePresence mode="popLayout">
//                   <motion.span
//                     key={yearly ? "y" : "m"}
//                     initial={{ opacity: 0, y: 12 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -12 }}
//                     transition={{ duration: 0.25 }}
//                     className="text-5xl font-extrabold tracking-tight [font-variant-numeric:tabular-nums]"
//                   >
//                     ${yearly ? p.yearly : p.monthly}
//                   </motion.span>
//                 </AnimatePresence>
//                 <span className="pb-1.5 text-sm text-zinc-500">/mo</span>
//               </div>
//               <p className="mt-1 h-5 text-xs text-zinc-500">
//                 {yearly ? `Billed $${p.yearly * 12} annually` : "Billed monthly"}
//               </p>
//               <ul className="mt-8 space-y-3">
//                 {p.features.map((f) => (
//                   <li key={f} className="flex items-center gap-3 text-sm text-zinc-300">
//                     <FiCheck className="shrink-0 text-emerald-400" /> {f}
//                   </li>
//                 ))}
//               </ul>
//               <a href="#contact" className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition ${p.popular ? "bg-violet-500 hover:bg-violet-400" : "border border-white/15 bg-white/5 hover:bg-white/10"}`}>
//                 Get Started <FiArrowRight />
//               </a>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Dynamic Pricing Tables Pack (Design 02: SaaS Billing Grid)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Crisp light-mode 3-tier SaaS pricing architecture with elevated Pro card
 *   - Framer Motion shared-layout spring toggle (Monthly vs. Yearly billing)
 *   - Animated tabular-nums price transitions, strikethrough & annual savings pill
 *   - Interactive hover/tap feature info tooltips & trust compliance footer strip
 *   - Iframe-safe CTA handling, ARIA accessibility & top-level config block
 * ============================================================================
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCheck,
  FiArrowRight,
  FiInfo,
  FiShield,
  FiCreditCard,
  FiRefreshCw,
  FiZap,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize headings, discount label, plans & trust
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Transparent Pricing",
  headingPrimary: "Simple, predictable",
  headingAccent: "pricing.",
  subtitle:
    "Start free for 14 days. Upgrade, downgrade, or cancel your workspace plan anytime with zero hidden fees.",
  monthlyLabel: "Monthly",
  yearlyLabel: "Yearly",
  discountBadge: "SAVE 20%",
};

const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    badge: "Solo Builders",
    description:
      "Everything you need to launch and validate your first product.",
    monthlyPrice: 15,
    yearlyPrice: 12,
    popular: false,
    ctaText: "Start Free Trial",
    href: "#signup-starter",
    featureHeader: "Includes:",
    features: [
      { text: "Up to 3 active workspaces", tooltip: null },
      { text: "50,000 monthly tracked events", tooltip: null },
      {
        text: "Standard edge analytics",
        tooltip: "7-day rolling retention with real-time funnel charts.",
      },
      { text: "Community Discord support", tooltip: null },
      { text: "1 custom domain with auto-SSL", tooltip: null },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    badge: "Most Popular",
    description:
      "For fast-moving startups scaling traffic, teams, and workflows.",
    monthlyPrice: 39,
    yearlyPrice: 31,
    popular: true,
    ctaText: "Get Started with Pro",
    href: "#signup-pro",
    featureHeader: "Everything in Starter, plus:",
    features: [
      { text: "Unlimited workspaces & team seats", tooltip: null },
      { text: "1M monthly tracked events", tooltip: null },
      {
        text: "90-day retention & SQL exports",
        tooltip:
          "Query raw event streams directly or sync to Snowflake & BigQuery.",
      },
      {
        text: "Priority 2-hour engineer support",
        tooltip: "Direct private Slack channel with our core engineering team.",
      },
      { text: "Unlimited custom domains & webhooks", tooltip: null },
      { text: "Role-based access control (RBAC)", tooltip: null },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "Custom Scale",
    description:
      "Dedicated infrastructure, compliance, and SLAs for large orgs.",
    monthlyPrice: 99,
    yearlyPrice: 79,
    popular: false,
    ctaText: "Contact Sales",
    href: "#contact-sales",
    featureHeader: "Everything in Pro, plus:",
    features: [
      { text: "Unlimited event volume & retention", tooltip: null },
      {
        text: "SAML 2.0 SSO & SCIM provisioning",
        tooltip:
          "Seamless integration with Okta, Azure AD, and Google Workspace.",
      },
      {
        text: "99.99% Uptime SLA guarantee",
        tooltip:
          "Financially backed uptime commitment with multi-region failover.",
      },
      { text: "SOC2 Type II & HIPAA BAA compliance", tooltip: null },
      { text: "Dedicated Solutions Architect", tooltip: null },
    ],
  },
];

const TRUST_INDICATORS = [
  { icon: FiCreditCard, label: "No credit card required for 14-day trial" },
  { icon: FiRefreshCw, label: "Switch or cancel plans in one click" },
  { icon: FiShield, label: "SOC2 Type II & GDPR compliant" },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function PricingBillingToggle() {
  const [isYearly, setIsYearly] = useState(true);
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [selectedPlanId, setSelectedPlanId] = useState(null);

  // [HANDLER]: Iframe-safe plan selection with temporary confirmation feedback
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

  return (
    <section
      id="pricing"
      aria-labelledby="saas-toggle-pricing-heading"
      className="relative w-full bg-[#FAFAFA] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-zinc-950 border-t border-zinc-200/80 font-sans select-none overflow-hidden">
      {/* Subtle Architectural Dot Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none"
      />

      <div className="mx-auto max-w-6xl relative z-10">
        {/* ==================== 1. HEADER & BILLING TOGGLE ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/90 bg-indigo-50 px-3.5 py-1 text-xs font-mono font-semibold text-indigo-600 uppercase tracking-wider">
            <FiZap className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SECTION_CONFIG.eyebrow}</span>
          </span>

          <h2
            id="saas-toggle-pricing-heading"
            className="mt-5 text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 leading-[1.08]">
            {SECTION_CONFIG.headingPrimary}{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              {SECTION_CONFIG.headingAccent}
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
            {SECTION_CONFIG.subtitle}
          </p>

          {/* Spring-Animated Monthly / Yearly Switch */}
          <div className="mt-8 inline-flex items-center rounded-full border border-zinc-200/90 bg-white p-1.5 shadow-xs relative">
            <button
              type="button"
              aria-pressed={!isYearly}
              onClick={() => setIsYearly(false)}
              className={`relative rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-colors z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                !isYearly ? "text-white" : "text-zinc-600 hover:text-zinc-950"
              }`}>
              {!isYearly && (
                <motion.div
                  layoutId="saas-billing-cycle-pill"
                  className="absolute inset-0 rounded-full bg-zinc-950 shadow-xs -z-10"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
              {SECTION_CONFIG.monthlyLabel}
            </button>

            <button
              type="button"
              aria-pressed={isYearly}
              onClick={() => setIsYearly(true)}
              className={`relative flex items-center gap-2 rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-colors z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                isYearly ? "text-white" : "text-zinc-600 hover:text-zinc-950"
              }`}>
              {isYearly && (
                <motion.div
                  layoutId="saas-billing-cycle-pill"
                  className="absolute inset-0 rounded-full bg-zinc-950 shadow-xs -z-10"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
              <span>{SECTION_CONFIG.yearlyLabel}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-mono font-bold transition-colors ${
                  isYearly
                    ? "bg-emerald-400 text-zinc-950"
                    : "bg-emerald-100 text-emerald-700"
                }`}>
                {SECTION_CONFIG.discountBadge}
              </span>
            </button>
          </div>
        </motion.div>

        {/* ==================== 2. THREE-TIER PRICING GRID ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {PRICING_PLANS.map((plan, idx) => {
            const activePrice = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
            const annualSavings = (plan.monthlyPrice - plan.yearlyPrice) * 12;
            const isSelected = selectedPlanId === plan.id;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 transition-all duration-300 ${
                  plan.popular
                    ? "bg-white border-2 border-indigo-600 shadow-[0_24px_50px_rgba(79,70,229,0.12)] lg:-translate-y-2"
                    : "bg-white border border-zinc-200/90 hover:border-zinc-300 shadow-[0_8px_24px_rgba(0,0,0,0.03)]"
                }`}>
                {/* Top Popular Pill */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-mono font-bold tracking-widest uppercase shadow-md whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}

                <div>
                  {/* Plan Header */}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-zinc-950">
                      {plan.name}
                    </h3>
                    {!plan.popular && (
                      <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-600">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-xs sm:text-sm text-zinc-500 leading-relaxed min-h-[40px]">
                    {plan.description}
                  </p>

                  {/* Animated Price Readout */}
                  <div className="mt-6 pt-6 border-t border-zinc-100">
                    <div className="flex items-baseline gap-2">
                      {isYearly && (
                        <span className="text-lg font-semibold text-zinc-400 line-through [font-variant-numeric:tabular-nums]">
                          ${plan.monthlyPrice}
                        </span>
                      )}

                      <div className="flex items-baseline">
                        <span className="text-2xl font-bold text-zinc-950 mr-0.5">
                          $
                        </span>
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={isYearly ? "yearly" : "monthly"}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="text-5xl font-extrabold tracking-tight text-zinc-950 [font-variant-numeric:tabular-nums]">
                            {activePrice}
                          </motion.span>
                        </AnimatePresence>
                      </div>

                      <span className="text-xs sm:text-sm font-medium text-zinc-500">
                        / month
                      </span>
                    </div>

                    {/* Billing Sub-caption + Annual Savings Pill */}
                    <div className="mt-2 flex items-center justify-between gap-2 min-h-[22px]">
                      <span className="text-xs text-zinc-500">
                        {isYearly
                          ? `Billed $${activePrice * 12} annually`
                          : "Billed monthly, cancel anytime"}
                      </span>

                      {isYearly && annualSavings > 0 && (
                        <span className="text-[11px] font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md">
                          Save ${annualSavings}/yr
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Feature List with Interactive Info Tooltips */}
                  <div className="mt-7 space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {plan.featureHeader}
                    </p>

                    <ul className="space-y-3">
                      {plan.features.map((feat, fIdx) => {
                        const tooltipKey = `${plan.id}-${fIdx}`;
                        const isTooltipOpen = activeTooltip === tooltipKey;

                        return (
                          <li
                            key={feat.text}
                            className="flex items-start justify-between gap-2 text-xs sm:text-sm text-zinc-700 relative">
                            <span className="flex items-start gap-2.5">
                              <span
                                className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                                  plan.popular
                                    ? "bg-indigo-100 text-indigo-600"
                                    : "bg-emerald-100 text-emerald-600"
                                }`}>
                                <FiCheck
                                  className="w-3 h-3"
                                  aria-hidden="true"
                                />
                              </span>
                              <span>{feat.text}</span>
                            </span>

                            {/* Optional Feature Info Tooltip */}
                            {feat.tooltip && (
                              <div
                                className="relative shrink-0"
                                onMouseEnter={() =>
                                  setActiveTooltip(tooltipKey)
                                }
                                onMouseLeave={() => setActiveTooltip(null)}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setActiveTooltip(
                                      isTooltipOpen ? null : tooltipKey,
                                    )
                                  }
                                  aria-label={`More info about ${feat.text}`}
                                  className="p-0.5 text-zinc-400 hover:text-indigo-600 transition-colors cursor-pointer">
                                  <FiInfo className="w-3.5 h-3.5" />
                                </button>

                                <AnimatePresence>
                                  {isTooltipOpen && (
                                    <motion.div
                                      initial={{
                                        opacity: 0,
                                        y: 4,
                                        scale: 0.96,
                                      }}
                                      animate={{ opacity: 1, y: 0, scale: 1 }}
                                      exit={{ opacity: 0, y: 4, scale: 0.96 }}
                                      transition={{ duration: 0.15 }}
                                      className="absolute right-0 bottom-full mb-2 w-56 rounded-xl bg-zinc-950 text-white p-3 text-[11px] leading-relaxed shadow-xl z-30 pointer-events-none">
                                      {feat.tooltip}
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                {/* Plan CTA Button */}
                <div className="mt-8 pt-6 border-t border-zinc-100">
                  <a
                    href={plan.href}
                    onClick={(e) => handleSelectPlan(e, plan)}
                    className={`w-full py-3.5 px-5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                      isSelected
                        ? "bg-emerald-600 text-white"
                        : plan.popular
                          ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20"
                          : "bg-zinc-950 hover:bg-zinc-800 text-white"
                    }`}>
                    <span>{isSelected ? "Plan Selected ✓" : plan.ctaText}</span>
                    {!isSelected && (
                      <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                    )}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ==================== 3. BOTTOM TRUST INDICATORS ==================== */}
        <div className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-zinc-500">
          {TRUST_INDICATORS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-2">
                <IconComponent
                  className="w-4 h-4 text-indigo-600 shrink-0"
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
