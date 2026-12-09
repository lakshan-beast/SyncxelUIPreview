// // FaqMinimalAccordion.jsx
// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Plus } from "lucide-react";

// const faqs = [
//   { q: "What's included in the pack?", a: "5 production-ready designs per category, built with React, Tailwind CSS, and Framer Motion. Dark mode and responsive layouts included." },
//   { q: "Do I need to know how to code?", a: "Basic React knowledge helps, but every component is copy-paste ready with clear props and comments." },
//   { q: "Can I customize the colors?", a: "Yes — everything uses Tailwind classes, so rebranding takes minutes. Just swap the gradient and accent colors." },
//   { q: "Is this a subscription?", a: "No. It's a one-time payment with lifetime access to updates for that pack." },
// ];

// export default function FaqMinimalAccordion() {
//   const [open, setOpen] = useState(null);
//   return (
//     <section className="bg-neutral-950 py-28 px-6 text-white">
//       <div className="mx-auto max-w-3xl">
//         <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 text-center text-4xl font-light tracking-tight md:text-5xl">
//           Frequently asked <span className="italic text-zinc-500">questions</span>
//         </motion.h2>
//         <div className="divide-y divide-white/10 border-y border-white/10">
//           {faqs.map((f, i) => (
//             <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
//               <button onClick={() => setOpen(open === i ? null : i)} className="group flex w-full items-center justify-between gap-6 py-7 text-left">
//                 <span className={`text-lg font-light transition-colors md:text-xl ${open === i ? "text-white" : "text-zinc-400 group-hover:text-zinc-200"}`}>{f.q}</span>
//                 <motion.span animate={{ rotate: open === i ? 45 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className={`shrink-0 transition-colors ${open === i ? "text-violet-400" : "text-zinc-600 group-hover:text-zinc-400"}`}>
//                   <Plus className="h-5 w-5" />
//                 </motion.span>
//               </button>
//               <AnimatePresence initial={false}>
//                 {open === i && (
//                   <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}>
//                     <p className="max-w-xl pb-8 text-sm leading-relaxed font-light text-zinc-500">{f.a}</p>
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
 * Syncxel Studio — Interactive FAQ Accordions Pack (Design 03: Swiss Minimal)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Swiss editorial warm-stone canvas with crisp 1px architectural hairline rules
 *   - Animated underline category tabs (Framer Motion shared layoutId)
 *   - Built-in one-click "Copy Direct Question Link" micro-interaction
 *   - Full WAI-ARIA keyboard navigation (Up/Down arrow keys between items)
 *   - Standardized on react-icons, zero external dependencies, mobile-first
 * ============================================================================
 */

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiLink2, FiCheck, FiArrowUpRight } from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize section headings, tabs & FAQ entries
// ============================================================================

const SECTION_CONFIG = {
  indexTag: "INDEX // 03",
  headingPrimary: "Frequently asked",
  headingItalic: "questions.",
  subtitle:
    "Clear, direct answers about architecture, licensing, and integration workflows.",
  footerPrompt: "Still need technical clarity?",
  footerLinkText: "Read full documentation",
  footerLinkHref: "#docs",
};

const FILTER_TABS = [
  { id: "all", label: "All" },
  { id: "product", label: "Product" },
  { id: "licensing", label: "Licensing" },
  { id: "technical", label: "Technical" },
];

const FAQ_ENTRIES = [
  {
    id: "included-in-pack",
    category: "product",
    question: "What’s included inside each component pack?",
    answer:
      "Each pack contains 5 distinct, production-ready React components crafted with Tailwind CSS and Framer Motion. Every file includes responsive mobile layouts, keyboard accessibility, and isolated top-level configuration blocks.",
    meta: "5 Designs • JSX + Tailwind",
  },
  {
    id: "coding-experience",
    category: "technical",
    question: "Do I need advanced animation knowledge to customize these?",
    answer:
      "Not at all. Basic React familiarity is enough. Every component is self-contained with zero hidden CSS files, and customizable text, links, and metrics sit cleanly at the top of each file.",
    meta: "Zero External CSS",
  },
  {
    id: "rebrand-colors",
    category: "technical",
    question: "How fast can I adapt the typography and color palette?",
    answer:
      "All styling uses standard utility classes. You can swap accent shades, surface backgrounds, or font families across an entire section in under two minutes without touching component logic.",
    meta: "Tailwind CSS Ready",
  },
  {
    id: "commercial-rights",
    category: "licensing",
    question: "Can I ship these components in commercial client deliverables?",
    answer:
      "Yes. Every license covers unlimited personal websites, commercial SaaS applications, and paid client projects with zero recurring fees or attribution requirements.",
    meta: "Unlimited Client Projects",
  },
  {
    id: "one-time-payment",
    category: "licensing",
    question: "Is this a recurring subscription or a one-time purchase?",
    answer:
      "It is a single one-time payment. You receive permanent ownership of the source files along with lifetime access to future refinements and compatibility updates for that pack.",
    meta: "Lifetime Updates",
  },
  {
    id: "framework-support",
    category: "product",
    question: "Which React frameworks are officially supported?",
    answer:
      "All components work seamlessly across Vite, Next.js (App & Pages Router), Remix, and Astro React islands—with no router lock-in or proprietary wrapper dependencies.",
    meta: "Next.js • Vite • Remix",
  },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function FaqMinimalAccordion() {
  const [activeTab, setActiveTab] = useState("all");
  const [openId, setOpenId] = useState(FAQ_ENTRIES[0].id);
  const [copiedId, setCopiedId] = useState(null);
  const buttonRefs = useRef([]);

  const visibleFaqs =
    activeTab === "all"
      ? FAQ_ENTRIES
      : FAQ_ENTRIES.filter((item) => item.category === activeTab);

  // [HANDLER]: Toggle single accordion item
  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  // [HANDLER]: Copy direct section anchor link to clipboard
  const handleCopyAnchor = (e, id) => {
    e.stopPropagation();
    const baseUrl =
      typeof window !== "undefined" ? window.location.href.split("#")[0] : "";
    navigator.clipboard?.writeText(`${baseUrl}#${id}`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  // [HANDLER]: Keyboard Up/Down arrow navigation across accordion headers
  const handleHeaderKeyDown = (e, index) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = (index + 1) % visibleFaqs.length;
      buttonRefs.current[nextIndex]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prevIndex = (index - 1 + visibleFaqs.length) % visibleFaqs.length;
      buttonRefs.current[prevIndex]?.focus();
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

  return (
    <section
      aria-labelledby="swiss-minimal-faq-heading"
      className="w-full bg-[#F4F3EE] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-zinc-950 border-t border-zinc-300/80 font-sans select-none">
      <div className="mx-auto max-w-3xl">
        {/* ==================== 1. EDITORIAL HEADER ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 sm:mb-14 space-y-4">
          <span className="inline-block text-[11px] font-mono uppercase tracking-[0.28em] text-zinc-500">
            {SECTION_CONFIG.indexTag}
          </span>

          <h2
            id="swiss-minimal-faq-heading"
            className="text-3xl sm:text-5xl lg:text-[54px] font-light tracking-tight text-zinc-950 leading-[1.06]">
            {SECTION_CONFIG.headingPrimary}{" "}
            <span className="font-serif italic font-normal text-orange-600">
              {SECTION_CONFIG.headingItalic}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-zinc-600 font-light max-w-lg mx-auto leading-relaxed">
            {SECTION_CONFIG.subtitle}
          </p>
        </motion.div>

        {/* ==================== 2. MINIMALIST ANIMATED TABS ==================== */}
        <div
          role="tablist"
          aria-label="FAQ Topics"
          className="flex items-center justify-center gap-5 sm:gap-8 mb-10 border-b border-zinc-300/80">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const count =
              tab.id === "all"
                ? FAQ_ENTRIES.length
                : FAQ_ENTRIES.filter((f) => f.category === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-3.5 text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 ${
                  isActive
                    ? "text-zinc-950 font-semibold"
                    : "text-zinc-500 hover:text-zinc-800"
                }`}>
                <span>{tab.label}</span>
                <span className="text-[10px] font-mono text-zinc-400">
                  ({String(count).padStart(2, "0")})
                </span>

                {isActive && (
                  <motion.div
                    layoutId="swiss-faq-tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-orange-600"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* ==================== 3. ARCHITECTURAL HAIRLINE ACCORDION ==================== */}
        <div className="divide-y divide-zinc-300/90 border-y border-zinc-900/20">
          {visibleFaqs.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `swiss-faq-panel-${item.id}`;
            const displayIndex = String(idx + 1).padStart(2, "0");

            return (
              <motion.div
                key={item.id}
                id={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}>
                <h3>
                  <button
                    ref={(el) => (buttonRefs.current[idx] = el)}
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    onKeyDown={(e) => handleHeaderKeyDown(e, idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full items-start sm:items-center justify-between gap-4 sm:gap-6 py-6 sm:py-7 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-600">
                    <div className="flex items-baseline gap-4 sm:gap-6 flex-1 min-w-0">
                      <span
                        className={`text-xs font-mono tracking-widest shrink-0 transition-colors duration-200 ${
                          isOpen
                            ? "text-orange-600 font-bold"
                            : "text-zinc-400 group-hover:text-zinc-700"
                        }`}>
                        {displayIndex}
                      </span>

                      <span
                        className={`text-base sm:text-xl tracking-tight leading-snug transition-colors duration-200 ${
                          isOpen
                            ? "text-zinc-950 font-medium"
                            : "text-zinc-700 font-normal group-hover:text-zinc-950"
                        }`}>
                        {item.question}
                      </span>
                    </div>

                    {/* Rotating Crosshair Toggle */}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 22,
                      }}
                      className={`shrink-0 mt-0.5 sm:mt-0 w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-200 ${
                        isOpen
                          ? "border-orange-600 bg-orange-600 text-white"
                          : "border-zinc-300 bg-white/70 text-zinc-600 group-hover:border-zinc-900 group-hover:text-zinc-950"
                      }`}>
                      <FiPlus className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden">
                      <div className="pl-8 sm:pl-12 pr-2 pb-7 space-y-4">
                        <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-zinc-600 font-normal">
                          {item.answer}
                        </p>

                        {/* Answer Utility Bar: Metadata Tag + Copy Direct Link */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 bg-white/80 border border-zinc-300/80 px-2.5 py-0.5 rounded">
                            {item.meta}
                          </span>

                          <button
                            type="button"
                            onClick={(e) => handleCopyAnchor(e, item.id)}
                            aria-label={`Copy direct link to ${item.question}`}
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-orange-600 transition-colors cursor-pointer rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600">
                            {copiedId === item.id ? (
                              <>
                                <FiCheck className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-emerald-700 font-semibold">
                                  Link copied
                                </span>
                              </>
                            ) : (
                              <>
                                <FiLink2 className="w-3.5 h-3.5" />
                                <span>Copy direct link</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* ==================== 4. COMPACT EDITORIAL FOOTER NOTE ==================== */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <span>{SECTION_CONFIG.footerPrompt}</span>
          <a
            href={SECTION_CONFIG.footerLinkHref}
            onClick={(e) => handleSafeAnchor(e, SECTION_CONFIG.footerLinkHref)}
            className="inline-flex items-center gap-1 font-semibold text-zinc-950 hover:text-orange-600 transition-colors group">
            <span>{SECTION_CONFIG.footerLinkText}</span>
            <FiArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
