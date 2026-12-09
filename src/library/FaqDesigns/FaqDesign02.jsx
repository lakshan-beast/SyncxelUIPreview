// // FaqSplitTwoColumn.jsx
// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ChevronDown, MessageCircle, ArrowRight } from "lucide-react";

// const faqs = [
//   {
//     q: "How quickly can I get started?",
//     a: "Sign up and launch your first project in under 5 minutes. No credit card required for the free tier.",
//   },
//   {
//     q: "Can I use these components in client projects?",
//     a: "Yes — every pack includes a commercial license for unlimited client and personal projects.",
//   },
//   {
//     q: "Do I get lifetime updates?",
//     a: "Absolutely. One payment includes all future updates, new designs, and bug fixes forever.",
//   },
//   {
//     q: "What if I need help integrating?",
//     a: "Join our community Discord or check the docs. Pro users get priority email support within 24 hours.",
//   },
//   {
//     q: "Is there a refund policy?",
//     a: "Yes — 30-day no-questions-asked refund if the pack doesn't work for you.",
//   },
// ];

// export default function FaqSplitTwoColumn() {
//   const [open, setOpen] = useState(0);
//   return (
//     <section className="bg-neutral-950 py-24 px-6 text-white">
//       <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1fr_1.4fr]">
//         <motion.div
//           initial={{ opacity: 0, x: -30 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           className="lg:sticky lg:top-24 lg:self-start">
//           <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs tracking-wide text-violet-300 uppercase">
//             FAQ
//           </span>
//           <h2 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
//             Questions,{" "}
//             <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
//               answered
//             </span>
//           </h2>
//           <p className="mt-4 text-zinc-400">
//             Everything you need to know before getting started. Can't find what
//             you're looking for?
//           </p>
//           <a
//             href="#contact"
//             className="mt-8 inline-flex items-center gap-2 rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold transition hover:bg-violet-400">
//             <MessageCircle className="h-4 w-4" /> Talk to us{" "}
//             <ArrowRight className="h-4 w-4" />
//           </a>
//         </motion.div>
//         <div className="space-y-3">
//           {faqs.map((f, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.07 }}
//               className={`overflow-hidden rounded-2xl border transition-colors ${open === i ? "border-violet-500/40 bg-violet-500/[0.06]" : "border-white/10 bg-white/[0.03] hover:border-white/20"}`}>
//               <button
//                 onClick={() => setOpen(open === i ? null : i)}
//                 className="flex w-full items-center justify-between gap-4 p-6 text-left">
//                 <span
//                   className={`font-medium ${open === i ? "text-white" : "text-zinc-300"}`}>
//                   {f.q}
//                 </span>
//                 <motion.span
//                   animate={{ rotate: open === i ? 180 : 0 }}
//                   className={`shrink-0 rounded-full border p-1.5 ${open === i ? "border-violet-500/40 text-violet-300" : "border-white/10 text-zinc-500"}`}>
//                   <ChevronDown className="h-4 w-4" />
//                 </motion.span>
//               </button>
//               <AnimatePresence initial={false}>
//                 {open === i && (
//                   <motion.div
//                     initial={{ height: 0, opacity: 0 }}
//                     animate={{ height: "auto", opacity: 1 }}
//                     exit={{ height: 0, opacity: 0 }}
//                     transition={{ duration: 0.3 }}>
//                     <p className="px-6 pb-6 text-sm leading-relaxed text-zinc-400">
//                       {f.a}
//                     </p>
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
 * Syncxel Studio — Interactive FAQ Accordions Pack (Design 02: SaaS Split)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Crisp light-mode two-column split architecture with sticky support sidebar
 *   - Multi-item accordion support + one-click "Expand All / Collapse All" toggle
 *   - Interactive inline "Ask Our Team" quick-question drawer inside sticky card
 *   - Built-in "Was this helpful?" answer feedback micro-interactions
 *   - Standardized on react-icons, iframe-safe links & full ARIA accessibility
 * ============================================================================
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiChevronDown,
  FiMessageSquare,
  FiArrowRight,
  FiChevronsDown,
  FiChevronsUp,
  FiThumbsUp,
  FiThumbsDown,
  FiCheck,
  FiSend,
  FiClock,
  FiHelpCircle,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize headings, support card & FAQ items
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "FAQ & Licensing",
  headingPrimary: "Questions,",
  headingAccent: "answered.",
  subtitle:
    "Everything you need to know about licensing, integration, and updates before getting started.",
};

const SUPPORT_CARD_CONFIG = {
  badge: "Avg. reply under 2 hrs",
  title: "Still have questions?",
  description:
    "Can’t find the exact answer you’re looking for? Send a quick note directly to our engineering support desk.",
  openFormLabel: "Ask a Question",
  placeholder: "Type your question here...",
  submitLabel: "Send Question",
  sentMessage: "Question received! Our team will reply shortly.",
};

const FAQ_ITEMS = [
  {
    id: "faq-getting-started",
    tag: "Setup",
    question: "How quickly can I integrate these components into my project?",
    answer:
      "Every component is delivered as a clean, self-contained JSX file with zero external CSS dependencies. Copy the file into your React + Tailwind project, install framer-motion and react-icons, and you are production-ready in under 5 minutes.",
  },
  {
    id: "faq-commercial-license",
    tag: "Licensing",
    question: "Can I use these UI packs in unlimited client projects?",
    answer:
      "Yes — every purchase includes a full Commercial & Agency License. You can build unlimited personal websites, commercial SaaS products, and paid client deliverables without attribution or recurring royalties.",
  },
  {
    id: "faq-lifetime-updates",
    tag: "Updates",
    question: "Do I get lifetime updates and Tailwind v4 compatibility?",
    answer:
      "Absolutely. A single one-time payment grants permanent access to all future design refreshes, accessibility improvements, and framework compatibility updates at no extra cost.",
  },
  {
    id: "faq-customization",
    tag: "Code Quality",
    question: "How easy is it to customize brand colors, fonts, and copy?",
    answer:
      "All text labels, links, metrics, and brand settings are isolated inside a clearly documented top-level configuration block at the top of each file — so you never have to dig through nested JSX to rebrand a component.",
  },
  {
    id: "faq-refund-policy",
    tag: "Billing",
    question: "What is your refund policy if a pack doesn’t fit my stack?",
    answer:
      "If you run into a technical compatibility issue that our support team cannot resolve, reach out within 14 days of purchase and we will issue a prompt, hassle-free refund.",
  },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function FaqSplitTwoColumn() {
  // Stores array of currently expanded FAQ IDs (first item open by default)
  const [openIds, setOpenIds] = useState([FAQ_ITEMS[0].id]);
  // Tracks helpfulness feedback per FAQ ID: { [id]: "yes" | "no" }
  const [helpfulVotes, setHelpfulVotes] = useState({});
  // Interactive inline question state inside the sticky support card
  const [askOpen, setAskOpen] = useState(false);
  const [questionText, setQuestionText] = useState("");
  const [questionSent, setQuestionSent] = useState(false);

  const allExpanded = openIds.length === FAQ_ITEMS.length;

  // [HANDLER]: Toggle a single accordion item
  const handleToggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  // [HANDLER]: Expand or collapse all FAQ items at once
  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(FAQ_ITEMS.map((item) => item.id));
    }
  };

  // [HANDLER]: Record helpfulness micro-vote
  const handleVote = (id, vote) => {
    setHelpfulVotes((prev) => ({ ...prev, [id]: vote }));
  };

  // [HANDLER]: Inline quick-question form submission
  const handleAskSubmit = (e) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    setQuestionSent(true);
    setQuestionText("");
    setTimeout(() => {
      setQuestionSent(false);
      setAskOpen(false);
    }, 3200);
  };

  return (
    <section
      aria-labelledby="saas-split-faq-heading"
      className="w-full bg-[#FAFAFA] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-zinc-900 border-t border-zinc-200/80 font-sans select-none">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* ==================== LEFT COLUMN: STICKY HEADER & SUPPORT CARD (5 Cols) ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
          {/* Section Title Block */}
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/90 bg-indigo-50 px-3.5 py-1 text-xs font-mono font-semibold text-indigo-600 uppercase tracking-wider">
              <FiHelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{SECTION_CONFIG.eyebrow}</span>
            </span>

            <h2
              id="saas-split-faq-heading"
              className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-950 leading-[1.08]">
              {SECTION_CONFIG.headingPrimary}{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                {SECTION_CONFIG.headingAccent}
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
              {SECTION_CONFIG.subtitle}
            </p>
          </div>

          {/* Interactive Support Card */}
          <div className="rounded-2xl bg-white border border-zinc-200/90 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">
                <FiClock className="w-3 h-3" aria-hidden="true" />
                <span>{SUPPORT_CARD_CONFIG.badge}</span>
              </span>
            </div>

            <div>
              <h3 className="text-base font-bold text-zinc-950">
                {SUPPORT_CARD_CONFIG.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 mt-1 leading-relaxed">
                {SUPPORT_CARD_CONFIG.description}
              </p>
            </div>

            {/* Expandable Inline Question Form */}
            <AnimatePresence mode="wait">
              {questionSent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
                  <FiCheck className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>{SUPPORT_CARD_CONFIG.sentMessage}</span>
                </motion.div>
              ) : askOpen ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  onSubmit={handleAskSubmit}
                  className="space-y-2.5 overflow-hidden pt-1">
                  <label htmlFor="split-faq-quick-ask" className="sr-only">
                    Ask a question
                  </label>
                  <textarea
                    id="split-faq-quick-ask"
                    rows={2}
                    required
                    value={questionText}
                    onChange={(e) => setQuestionText(e.target.value)}
                    placeholder={SUPPORT_CARD_CONFIG.placeholder}
                    className="w-full rounded-xl bg-zinc-50 border border-zinc-200 focus:border-indigo-600 focus:bg-white p-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none resize-none transition-colors"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-950 hover:bg-indigo-600 text-white py-2.5 px-4 text-xs font-semibold transition-colors cursor-pointer">
                      <FiSend className="w-3.5 h-3.5" />
                      <span>{SUPPORT_CARD_CONFIG.submitLabel}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAskOpen(false)}
                      className="px-3.5 py-2.5 rounded-xl border border-zinc-200 hover:bg-zinc-100 text-xs font-medium text-zinc-600 transition-colors cursor-pointer">
                      Cancel
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.button
                  key="trigger"
                  type="button"
                  onClick={() => setAskOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 hover:bg-indigo-600 px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-all shadow-xs group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
                  <FiMessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>{SUPPORT_CARD_CONFIG.openFormLabel}</span>
                  <FiArrowRight
                    aria-hidden="true"
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ==================== RIGHT COLUMN: ACCORDION STACK (7 Cols) ==================== */}
        <div className="lg:col-span-7 space-y-4">
          {/* Top Utility Toolbar: Item Count + Expand/Collapse All */}
          <div className="flex items-center justify-between px-1 pb-1">
            <span className="text-xs font-mono text-zinc-500">
              Showing {FAQ_ITEMS.length} common questions
            </span>

            <button
              type="button"
              onClick={handleToggleAll}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
              {allExpanded ? (
                <>
                  <FiChevronsUp className="w-4 h-4" aria-hidden="true" />
                  <span>Collapse All</span>
                </>
              ) : (
                <>
                  <FiChevronsDown className="w-4 h-4" aria-hidden="true" />
                  <span>Expand All</span>
                </>
              )}
            </button>
          </div>

          {/* Accordion Cards */}
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIds.includes(item.id);
              const panelId = `split-faq-panel-${item.id}`;
              const currentVote = helpfulVotes[item.id];

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? "border-indigo-500/40 bg-white shadow-[0_12px_30px_rgba(79,70,229,0.06)]"
                      : "border-zinc-200/90 bg-white/80 hover:border-zinc-300 hover:bg-white"
                  }`}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => handleToggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-start sm:items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-600">
                      <div className="space-y-1.5 pr-2">
                        <span className="inline-block text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-zinc-100 text-zinc-600">
                          {item.tag}
                        </span>
                        <div
                          className={`text-sm sm:text-base font-semibold leading-snug transition-colors ${
                            isOpen ? "text-indigo-950" : "text-zinc-800"
                          }`}>
                          {item.question}
                        </div>
                      </div>

                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 24,
                        }}
                        className={`shrink-0 mt-1 sm:mt-0 w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                          isOpen
                            ? "border-indigo-200 bg-indigo-50 text-indigo-600"
                            : "border-zinc-200 bg-zinc-50 text-zinc-500"
                        }`}>
                        <FiChevronDown className="w-4 h-4" aria-hidden="true" />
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
                        transition={{
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden">
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 border-t border-zinc-100 space-y-4">
                          <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 pt-2">
                            {item.answer}
                          </p>

                          {/* Micro-Interaction: Answer Helpfulness Feedback */}
                          <div className="pt-3 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
                            <span>Was this answer helpful?</span>

                            {currentVote ? (
                              <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                                <FiCheck className="w-3.5 h-3.5" />
                                <span>Thanks for your feedback!</span>
                              </span>
                            ) : (
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleVote(item.id, "yes")}
                                  aria-label="Mark answer as helpful"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-zinc-200 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 text-zinc-600 transition-colors cursor-pointer">
                                  <FiThumbsUp className="w-3 h-3" />
                                  <span>Yes</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleVote(item.id, "no")}
                                  aria-label="Mark answer as not helpful"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-zinc-200 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 text-zinc-600 transition-colors cursor-pointer">
                                  <FiThumbsDown className="w-3 h-3" />
                                  <span>No</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
