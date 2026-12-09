// // FaqCategoryCards.jsx
// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Rocket, CreditCard, Shield, LifeBuoy, ChevronDown } from "lucide-react";

// const categories = [
//   { icon: Rocket, title: "Getting Started", count: 6, faqs: [{ q: "How do I install?", a: "Run npm install and copy the component files into your project." }, { q: "Which React versions are supported?", a: "React 18 and 19, including Next.js App Router." }] },
//   { icon: CreditCard, title: "Billing", count: 4, faqs: [{ q: "Is this a subscription?", a: "No — one-time payment with lifetime updates." }, { q: "Do you offer refunds?", a: "Yes, 30-day money-back guarantee." }] },
//   { icon: Shield, title: "License", count: 5, faqs: [{ q: "Can I use it commercially?", a: "Yes, unlimited commercial and client projects." }, { q: "Can I resell the components?", a: "No — redistribution or resale of source files isn't allowed." }] },
//   { icon: LifeBuoy, title: "Support", count: 3, faqs: [{ q: "How do I get help?", a: "Community Discord is free for everyone; Pro users get priority email support." }] },
// ];

// export default function FaqCategoryCards() {
//   const [openCat, setOpenCat] = useState(null);
//   return (
//     <section className="bg-neutral-950 py-24 px-6 text-white">
//       <div className="mx-auto max-w-6xl">
//         <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 text-center text-4xl font-bold tracking-tight md:text-5xl">
//           Browse by <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">topic</span>
//         </motion.h2>
//         <div className="grid gap-4 md:grid-cols-2">
//           {categories.map((c, ci) => (
//             <motion.div key={c.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: ci * 0.08 }} className={`overflow-hidden rounded-3xl border transition-colors ${openCat === ci ? "border-emerald-500/40 bg-emerald-500/[0.05]" : "border-white/10 bg-white/[0.03] hover:border-white/20"}`}>
//               <button onClick={() => setOpenCat(openCat === ci ? null : ci)} className="flex w-full items-center gap-4 p-7 text-left">
//                 <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 ring-1 ring-white/10">
//                   <c.icon className="h-5 w-5 text-emerald-300" />
//                 </div>
//                 <div className="flex-1">
//                   <h3 className="font-semibold">{c.title}</h3>
//                   <p className="text-xs text-zinc-500">{c.count} articles</p>
//                 </div>
//                 <motion.span animate={{ rotate: openCat === ci ? 180 : 0 }}><ChevronDown className="h-5 w-5 text-zinc-500" /></motion.span>
//               </button>
//               <AnimatePresence initial={false}>
//                 {openCat === ci && (
//                   <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
//                     <div className="space-y-3 border-t border-white/5 p-7 pt-5">
//                       {c.faqs.map((f) => (
//                         <div key={f.q}>
//                           <p className="text-sm font-medium text-zinc-200">{f.q}</p>
//                           <p className="mt-1 text-sm text-zinc-500">{f.a}</p>
//                         </div>
//                       ))}
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Interactive FAQ Accordions Pack (Design 04: Bento Topics)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - 2-column Bento topic card architecture with emerald/cyan glowing accents
 *   - Real-time cross-topic search with automatic card expansion & match badges
 *   - Nested question sub-accordions inside each topic card (zero grid stretch)
 *   - Dynamic article counters, keyboard accessibility & iframe-safe links
 *   - Standardized on react-icons with isolated top-level configuration
 * ============================================================================
 */

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiZap,
  FiCreditCard,
  FiShield,
  FiLifeBuoy,
  FiChevronDown,
  FiSearch,
  FiX,
  FiBookOpen,
  FiArrowUpRight,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize headings, topic cards & nested FAQs
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Knowledge Hub",
  headingPrimary: "Browse by",
  headingAccent: "topic.",
  subtitle:
    "Select a category card below or search keywords to jump straight to installation, licensing, and billing answers.",
  searchPlaceholder:
    "Filter topics (e.g. Next.js, refund, commercial, Tailwind)...",
  footerNote: "Looking for component APIs and setup snippets?",
  footerCtaText: "Explore Documentation",
  footerCtaHref: "#docs",
};

const TOPIC_CATEGORIES = [
  {
    id: "getting-started",
    icon: FiZap,
    title: "Getting Started",
    summary: "Installation, Tailwind setup & framework support",
    faqs: [
      {
        id: "gs-install",
        q: "How do I install and use these components?",
        a: "Install framer-motion and react-icons via npm, then copy any JSX file directly into your components folder. No external CSS or config plugins required.",
      },
      {
        id: "gs-frameworks",
        q: "Which React frameworks and versions are supported?",
        a: "Fully compatible with React 18 and React 19 across Vite, Next.js (App & Pages Router), Remix, and Astro islands.",
      },
      {
        id: "gs-tailwind",
        q: "Does this work with both Tailwind CSS v3 and v4?",
        a: "Yes. Every component uses standard utility classes that compile cleanly in both Tailwind v3 and the v4 engine without warnings.",
      },
    ],
  },
  {
    id: "billing",
    icon: FiCreditCard,
    title: "Billing & Access",
    summary: "One-time pricing, invoices & refund policy",
    faqs: [
      {
        id: "bill-subscription",
        q: "Is this a recurring subscription or a one-time payment?",
        a: "One-time payment only. Pay once and get permanent access to all 5 designs in the pack plus lifetime updates.",
      },
      {
        id: "bill-refunds",
        q: "Do you offer a refund if a pack doesn't fit my stack?",
        a: "Yes — if you encounter any technical issue our support team cannot resolve within 14 days of purchase, we issue a full refund.",
      },
      {
        id: "bill-invoices",
        q: "Can I download VAT/tax invoices for company expenses?",
        a: "Yes, itemized PDF receipts and tax invoices are automatically generated and emailed immediately after checkout.",
      },
    ],
  },
  {
    id: "license",
    icon: FiShield,
    title: "Commercial License",
    summary: "Client deliverables, SaaS apps & usage rights",
    faqs: [
      {
        id: "lic-commercial",
        q: "Can I use these components in paid client projects?",
        a: "Yes. Every pack includes an unlimited commercial license for personal websites, SaaS products, and agency client builds.",
      },
      {
        id: "lic-resell",
        q: "Am I allowed to redistribute or resell the source files?",
        a: "No. You cannot repackage, resell, or publish the raw source files as a competing UI kit, template library, or open-source repository.",
      },
      {
        id: "lic-attribution",
        q: "Is attribution or a footer credit required?",
        a: "Never. Ship your projects under your own or your client's brand with zero required attribution.",
      },
    ],
  },
  {
    id: "support",
    icon: FiLifeBuoy,
    title: "Engineering Support",
    summary: "Integration help, bug fixes & custom requests",
    faqs: [
      {
        id: "sup-help",
        q: "How do I get help if I run into an integration issue?",
        a: "Reach out via our community Discord or priority email desk with a snippet of your setup, and an engineer will respond within 24 hours.",
      },
      {
        id: "sup-updates",
        q: "How are new component updates delivered?",
        a: "Whenever we ship accessibility upgrades or new variations, you receive an instant download notification via your customer portal.",
      },
      {
        id: "sup-custom",
        q: "Do you take on custom UI design or React builds?",
        a: "Yes — our studio accepts select custom frontend engineering and bespoke design system commissions each quarter.",
      },
    ],
  },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function FaqCategoryCards() {
  const [openCatId, setOpenCatId] = useState(TOPIC_CATEGORIES[0].id);
  const [openQuestionId, setOpenQuestionId] = useState(
    TOPIC_CATEGORIES[0].faqs[0].id,
  );
  const [searchQuery, setSearchQuery] = useState("");

  // [MEMO]: Filter categories & nested FAQs when user types in search bar
  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return TOPIC_CATEGORIES.map((cat) => ({
        ...cat,
        matchedFaqs: cat.faqs,
        matchCount: 0,
      }));
    }

    return TOPIC_CATEGORIES.map((cat) => {
      const matchedFaqs = cat.faqs.filter(
        (faq) =>
          faq.q.toLowerCase().includes(query) ||
          faq.a.toLowerCase().includes(query) ||
          cat.title.toLowerCase().includes(query),
      );
      return {
        ...cat,
        matchedFaqs,
        matchCount: matchedFaqs.length,
      };
    }).filter((cat) => cat.matchedFaqs.length > 0);
  }, [searchQuery]);

  // [HANDLER]: Toggle category card and auto-open its first question
  const handleToggleCategory = (cat) => {
    if (openCatId === cat.id) {
      setOpenCatId(null);
    } else {
      setOpenCatId(cat.id);
      if (cat.matchedFaqs?.length) {
        setOpenQuestionId(cat.matchedFaqs[0].id);
      }
    }
  };

  // [HANDLER]: Toggle nested question inside a category card
  const handleToggleQuestion = (qId) => {
    setOpenQuestionId((prev) => (prev === qId ? null : qId));
  };

  // [HANDLER]: Iframe-safe anchor navigation
  const handleSafeAnchor = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isSearching = searchQuery.trim().length > 0;

  return (
    <section
      aria-labelledby="bento-topic-faq-heading"
      className="relative w-full bg-[#060911] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-white overflow-hidden font-sans select-none border-t border-white/[0.06]">
      {/* Ambient Bioluminescent Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-teal-500/10 blur-[140px] pointer-events-none rounded-full"
      />

      <div className="mx-auto max-w-6xl relative z-10">
        {/* ==================== 1. HEADER & LIVE SEARCH ==================== */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono uppercase tracking-widest">
            <FiBookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SECTION_CONFIG.eyebrow}</span>
          </motion.span>

          <motion.h2
            id="bento-topic-faq-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {SECTION_CONFIG.headingPrimary}{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              {SECTION_CONFIG.headingAccent}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            {SECTION_CONFIG.subtitle}
          </motion.p>

          {/* Compact Topic Filter Search */}
          <div className="pt-3 max-w-lg mx-auto">
            <div className="relative flex items-center">
              <label htmlFor="bento-faq-search" className="sr-only">
                Filter FAQ topics
              </label>
              <FiSearch
                className="w-4 h-4 text-emerald-400/80 absolute left-4 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="bento-faq-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={SECTION_CONFIG.searchPlaceholder}
                className="w-full rounded-2xl bg-white/[0.04] border border-white/10 focus:border-emerald-400/50 py-3 pl-11 pr-10 text-xs sm:text-sm text-white placeholder:text-zinc-500 outline-none transition-all focus:bg-white/[0.06]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 p-1 text-zinc-400 hover:text-white cursor-pointer">
                  <FiX className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ==================== 2. BENTO 2x2 TOPIC CARDS GRID ==================== */}
        {filteredCategories.length === 0 ? (
          <div className="text-center py-14 px-6 rounded-3xl bg-white/[0.02] border border-white/10 max-w-lg mx-auto space-y-3">
            <p className="text-sm font-medium text-zinc-300">
              No topics matched "{searchQuery}"
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono uppercase tracking-wider hover:bg-emerald-500/25 transition-colors cursor-pointer">
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-start">
            {filteredCategories.map((cat, idx) => {
              const IconComponent = cat.icon;
              // Auto-expand card when user is actively searching
              const isExpanded = isSearching || openCatId === cat.id;
              const panelId = `bento-cat-panel-${cat.id}`;

              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`overflow-hidden rounded-3xl border transition-all duration-300 ${
                    isExpanded
                      ? "border-emerald-500/45 bg-gradient-to-b from-emerald-500/[0.07] to-white/[0.02] shadow-[0_16px_40px_rgba(16,185,129,0.08)]"
                      : "border-white/10 bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.04]"
                  }`}>
                  {/* Topic Card Header Button */}
                  <button
                    type="button"
                    onClick={() => handleToggleCategory(cat)}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    className="flex w-full items-center gap-4 p-6 sm:p-7 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-400">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-colors ${
                        isExpanded
                          ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300"
                          : "bg-gradient-to-br from-emerald-500/15 to-cyan-500/10 border-white/10 text-emerald-300"
                      }`}>
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-base sm:text-lg text-white">
                          {cat.title}
                        </h3>
                        {isSearching ? (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            {cat.matchCount}{" "}
                            {cat.matchCount === 1 ? "match" : "matches"}
                          </span>
                        ) : (
                          <span className="text-[11px] font-mono text-zinc-500">
                            • {cat.faqs.length} guides
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-400 mt-1 truncate">
                        {cat.summary}
                      </p>
                    </div>

                    <motion.span
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 22,
                      }}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isExpanded
                          ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                          : "border-white/10 text-zinc-400"
                      }`}>
                      <FiChevronDown className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  </button>

                  {/* Expanded Nested Questions List */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={panelId}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden">
                        <div className="border-t border-white/[0.08] px-6 sm:px-7 pb-6 pt-4 space-y-2.5">
                          {cat.matchedFaqs.map((faq) => {
                            const isQOpen =
                              isSearching || openQuestionId === faq.id;

                            return (
                              <div
                                key={faq.id}
                                className={`rounded-2xl border transition-colors ${
                                  isQOpen
                                    ? "bg-black/40 border-emerald-500/25"
                                    : "bg-white/[0.02] border-white/[0.06] hover:border-white/15"
                                }`}>
                                <button
                                  type="button"
                                  onClick={() => handleToggleQuestion(faq.id)}
                                  aria-expanded={isQOpen}
                                  className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer focus:outline-none">
                                  <span
                                    className={`text-xs sm:text-sm font-medium leading-snug ${
                                      isQOpen
                                        ? "text-emerald-200"
                                        : "text-zinc-300"
                                    }`}>
                                    {faq.q}
                                  </span>
                                  <FiChevronDown
                                    className={`w-3.5 h-3.5 shrink-0 text-zinc-500 transition-transform duration-200 ${
                                      isQOpen
                                        ? "rotate-180 text-emerald-400"
                                        : ""
                                    }`}
                                  />
                                </button>

                                <AnimatePresence initial={false}>
                                  {isQOpen && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: "auto", opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{ duration: 0.22 }}
                                      className="overflow-hidden">
                                      <p className="px-4 pb-3.5 text-xs sm:text-sm leading-relaxed text-zinc-400">
                                        {faq.a}
                                      </p>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* ==================== 3. DOCUMENTATION FOOTER BAR ==================== */}
        <div className="mt-12 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <span>{SECTION_CONFIG.footerNote}</span>
          <a
            href={SECTION_CONFIG.footerCtaHref}
            onClick={(e) => handleSafeAnchor(e, SECTION_CONFIG.footerCtaHref)}
            className="inline-flex items-center gap-1.5 font-mono font-semibold text-emerald-400 hover:text-emerald-300 transition-colors group">
            <span>{SECTION_CONFIG.footerCtaText}</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
