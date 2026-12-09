// // TestimonialsMasonry.jsx
// import React from "react";
// import { FiStar } from "react-icons/fi";
// import { motion } from "framer-motion";

// const items = [
//   {
//     name: "Alex Rivera",
//     role: "Indie Hacker",
//     quote:
//       "Best investment for my SaaS. Shipped my MVP landing page in a weekend.",
//     tall: true,
//   },
//   {
//     name: "Emma Wilson",
//     role: "Design Lead, Craftly",
//     quote: "The bento layouts are gorgeous out of the box.",
//   },
//   {
//     name: "David Kim",
//     role: "Founder, Stackly",
//     quote: "Clean, accessible, and fast. Exactly what a small team needs.",
//     tall: true,
//   },
//   {
//     name: "Maya Patel",
//     role: "Freelance Developer",
//     quote: "My clients keep asking where I got these components.",
//   },
//   {
//     name: "Tom Becker",
//     role: "CTO, Vantage",
//     quote: "Production-ready from day one. Rare to find this quality.",
//     tall: true,
//   },
//   {
//     name: "Lena Fischer",
//     role: "PM, Brightside",
//     quote: "The lifetime updates alone are worth it.",
//   },
// ];

// export default function TestimonialsMasonry() {
//   return (
//     <section className="bg-neutral-950 py-24 px-6 text-white">
//       <div className="mx-auto max-w-6xl">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mb-14 text-center text-4xl font-bold tracking-tight md:text-5xl">
//           What{" "}
//           <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
//             customers say
//           </span>
//         </motion.h2>
//         <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
//           {items.map((t, i) => (
//             <motion.div
//               key={t.name}
//               initial={{ opacity: 0, y: 24 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: (i % 3) * 0.1 }}
//               className="mb-4 break-inside-avoid rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur transition hover:border-violet-500/40">
//               <div className="mb-4 flex gap-1">
//                 {[...Array(5)].map((_, s) => (
//                   <FiStar
//                     key={s}
//                     className="fill-amber-400 text-amber-400"
//                     size={14}
//                   />
//                 ))}
//               </div>
//               <p
//                 className={`leading-relaxed text-zinc-200 ${t.tall ? "text-lg" : "text-sm"}`}>
//                 “{t.quote}”
//               </p>
//               <div className="mt-6 flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold">
//                   {t.name
//                     .split(" ")
//                     .map((n) => n[0])
//                     .join("")}
//                 </div>
//                 <div>
//                   <p className="text-sm font-semibold">{t.name}</p>
//                   <p className="text-xs text-zinc-500">{t.role}</p>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Social Proof & Testimonials Pack (Design 02: Masonry Wall)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Crisp light-mode 3-column Masonry "Wall of Love" with verified source badges
 *   - Interactive persona filter tabs (All, Founders, Engineers, Designers)
 *   - Live "Helpful" upvote micro-counters on every review card
 *   - Expandable wall drawer ("View All Reviews" / "Show Less") with smooth fade
 *   - Standardized on react-icons, zero external image dependencies, mobile-first
 * ============================================================================
 */

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiStar,
  FiCheckCircle,
  FiThumbsUp,
  FiChevronDown,
  FiChevronUp,
  FiAward,
} from "react-icons/fi";
import { FaXTwitter, FaProductHunt, FaGithub } from "react-icons/fa6";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize headings, filter tabs & review cards
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Wall of Love",
  headingPrimary: "Loved by",
  headingAccent: "thousands of builders.",
  subtitle:
    "Unfiltered feedback from founders, staff engineers, and design leads shipping production apps with our components.",
  initialVisibleCount: 6,
};

const PERSONA_TABS = [
  { id: "all", label: "All Stories" },
  { id: "founder", label: "Founders" },
  { id: "engineer", label: "Engineers" },
  { id: "designer", label: "Designers" },
];

const SOURCE_META = {
  twitter: {
    label: "X / Twitter",
    icon: FaXTwitter,
    badgeClass: "bg-slate-900 text-white",
  },
  producthunt: {
    label: "Product Hunt",
    icon: FaProductHunt,
    badgeClass: "bg-orange-50 text-orange-600 border border-orange-200",
  },
  github: {
    label: "GitHub Sponsor",
    icon: FaGithub,
    badgeClass: "bg-slate-100 text-slate-800 border border-slate-200",
  },
};

const MASONRY_REVIEWS = [
  {
    id: "alex-rivera",
    persona: "founder",
    featured: true,
    name: "Alex Rivera",
    handle: "@arivera_builds",
    role: "Indie Founder, PulseMetrics",
    avatar: "AR",
    avatarBg: "bg-indigo-600 text-white",
    source: "twitter",
    quotePrefix: "Hands down the best frontend investment for my SaaS. ",
    quoteHighlight: "Shipped my entire MVP landing page in a single weekend",
    quoteSuffix:
      " without hiring a design agency. Every single breakpoint worked out of the box.",
    helpfulCount: 42,
    date: "2 days ago",
  },
  {
    id: "emma-wilson",
    persona: "designer",
    featured: false,
    name: "Emma Wilson",
    handle: "@emmaw_ux",
    role: "Design Lead, Craftly",
    avatar: "EW",
    avatarBg: "bg-rose-500 text-white",
    source: "producthunt",
    quotePrefix: "The Bento layouts and spring transitions ",
    quoteHighlight: "feel genuinely handcrafted.",
    quoteSuffix: " Finally a kit where spacing and contrast are dialed in.",
    helpfulCount: 29,
    date: "5 days ago",
  },
  {
    id: "david-kim",
    persona: "engineer",
    featured: true,
    name: "David Kim",
    handle: "@dkim_dev",
    role: "Principal Engineer, Stackly",
    avatar: "DK",
    avatarBg: "bg-emerald-600 text-white",
    source: "github",
    quotePrefix: "Zero CSS bloat, clean semantic ARIA attributes, and ",
    quoteHighlight: "top-level config blocks that rebrand in 60 seconds.",
    quoteSuffix:
      " We dropped these straight into our Next.js App Router monorepo with zero friction.",
    helpfulCount: 51,
    date: "1 week ago",
  },
  {
    id: "maya-patel",
    persona: "engineer",
    featured: false,
    name: "Maya Patel",
    handle: "@mayacodes",
    role: "Senior Frontend Consultant",
    avatar: "MP",
    avatarBg: "bg-amber-500 text-slate-950",
    source: "twitter",
    quotePrefix: "My agency clients keep asking ",
    quoteHighlight: "which $20k studio designed their new site.",
    quoteSuffix: " Paid for itself on the very first client invoice.",
    helpfulCount: 37,
    date: "1 week ago",
  },
  {
    id: "tom-becker",
    persona: "founder",
    featured: true,
    name: "Tom Becker",
    handle: "@tbecker_io",
    role: "CTO & Co-Founder, Vantage",
    avatar: "TB",
    avatarBg: "bg-cyan-600 text-white",
    source: "producthunt",
    quotePrefix: "Production-ready from day one. ",
    quoteHighlight: "Our trial-to-paid conversion jumped 34%",
    quoteSuffix:
      " after replacing our old static pricing table with the interactive Bento builder.",
    helpfulCount: 64,
    date: "2 weeks ago",
  },
  {
    id: "lena-fischer",
    persona: "designer",
    featured: false,
    name: "Lena Fischer",
    handle: "@lenafischer",
    role: "Staff Product Designer, Brightside",
    avatar: "LF",
    avatarBg: "bg-violet-600 text-white",
    source: "twitter",
    quotePrefix: "The dark and light mode variety across packs ",
    quoteHighlight: "gives us instant visual range",
    quoteSuffix: " for client pitches and rapid prototypes.",
    helpfulCount: 19,
    date: "2 weeks ago",
  },
  {
    id: "carlos-mendez",
    persona: "engineer",
    featured: false,
    name: "Carlos Mendez",
    handle: "@cmendez_js",
    role: "Full-Stack Lead, Verve Cloud",
    avatar: "CM",
    avatarBg: "bg-slate-900 text-white",
    source: "github",
    quotePrefix: "Having self-contained single-file components makes ",
    quoteHighlight: "AI-assisted customization in Cursor effortless.",
    quoteSuffix: " No tangled folder trees or broken CSS module imports.",
    helpfulCount: 33,
    date: "3 weeks ago",
  },
  {
    id: "hannah-cho",
    persona: "founder",
    featured: false,
    name: "Hannah Cho",
    handle: "@hannahbuilds",
    role: "Founder, Kova Studio",
    avatar: "HC",
    avatarBg: "bg-teal-600 text-white",
    source: "producthunt",
    quotePrefix: "We launched our product hunt campaign in 48 hours and ",
    quoteHighlight: "finished #2 Product of the Day.",
    quoteSuffix:
      " The interactive FAQ and hero sections did the heavy lifting.",
    helpfulCount: 48,
    date: "3 weeks ago",
  },
  {
    id: "noah-lind",
    persona: "designer",
    featured: false,
    name: "Noah Lindqvist",
    handle: "@noah_ui",
    role: "Design Systems Architect",
    avatar: "NL",
    avatarBg: "bg-fuchsia-600 text-white",
    source: "twitter",
    quotePrefix: "Rare to see a component kit that respects ",
    quoteHighlight: "keyboard navigation and tabular numbers",
    quoteSuffix: " at this level of polish.",
    helpfulCount: 27,
    date: "1 month ago",
  },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function TestimonialsMasonry() {
  const [activePersona, setActivePersona] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const [upvotedIds, setUpvotedIds] = useState([]);

  // [MEMO]: Filter reviews by selected persona tab
  const filteredReviews = useMemo(() => {
    if (activePersona === "all") return MASONRY_REVIEWS;
    return MASONRY_REVIEWS.filter((item) => item.persona === activePersona);
  }, [activePersona]);

  const hasMoreToReveal =
    filteredReviews.length > SECTION_CONFIG.initialVisibleCount;

  const visibleReviews =
    showAll || !hasMoreToReveal
      ? filteredReviews
      : filteredReviews.slice(0, SECTION_CONFIG.initialVisibleCount);

  // [HANDLER]: Toggle "Helpful" upvote state on a review card
  const handleToggleUpvote = (id) => {
    setUpvotedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="wall-of-love"
      aria-labelledby="masonry-testimonials-heading"
      className="relative w-full bg-[#F8FAFC] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-slate-900 border-t border-slate-200/90 font-sans select-none overflow-hidden">
      {/* Subtle Architectural Dot Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-45 pointer-events-none"
      />

      <div className="mx-auto max-w-6xl relative z-10">
        {/* ==================== 1. HEADER & PERSONA FILTER TABS ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-mono font-semibold text-indigo-600 uppercase tracking-wider">
            <FiAward className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SECTION_CONFIG.eyebrow}</span>
          </span>

          <h2
            id="masonry-testimonials-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.08]">
            {SECTION_CONFIG.headingPrimary}{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              {SECTION_CONFIG.headingAccent}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {SECTION_CONFIG.subtitle}
          </p>

          {/* Spring-Animated Persona Filter Tabs */}
          <div className="pt-3 flex justify-center">
            <div
              role="tablist"
              aria-label="Filter reviews by role"
              className="inline-flex flex-wrap justify-center gap-1 rounded-2xl bg-white border border-slate-200/90 p-1.5 shadow-2xs">
              {PERSONA_TABS.map((tab) => {
                const isSelected = activePersona === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActivePersona(tab.id);
                      setShowAll(false);
                    }}
                    className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                      isSelected
                        ? "text-white"
                        : "text-slate-600 hover:text-slate-950"
                    }`}>
                    {isSelected && (
                      <motion.div
                        layoutId="masonry-persona-pill"
                        className="absolute inset-0 rounded-xl bg-slate-950 shadow-xs -z-10"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* ==================== 2. 3-COLUMN MASONRY WALL ==================== */}
        <div className="relative">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
            <AnimatePresence mode="popLayout">
              {visibleReviews.map((review, idx) => {
                const sourceInfo =
                  SOURCE_META[review.source] || SOURCE_META.twitter;
                const SourceIcon = sourceInfo.icon;
                const isUpvoted = upvotedIds.includes(review.id);
                const displayLikes = review.helpfulCount + (isUpvoted ? 1 : 0);

                return (
                  <motion.article
                    key={review.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.35,
                      delay: (idx % 3) * 0.05,
                    }}
                    className={`break-inside-avoid rounded-3xl p-6 sm:p-7 transition-all duration-200 flex flex-col justify-between ${
                      review.featured
                        ? "bg-white border-2 border-indigo-500/30 shadow-[0_14px_34px_rgba(79,70,229,0.06)]"
                        : "bg-white border border-slate-200/90 hover:border-slate-300 shadow-[0_6px_20px_rgba(15,23,42,0.03)]"
                    }`}>
                    <div>
                      {/* Top Row: Stars + Source Platform Badge */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div
                          aria-label="5 out of 5 stars"
                          className="flex items-center gap-0.5 text-amber-400">
                          {[...Array(5)].map((_, sIdx) => (
                            <FiStar
                              key={sIdx}
                              className="w-3.5 h-3.5 fill-amber-400"
                              aria-hidden="true"
                            />
                          ))}
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold ${sourceInfo.badgeClass}`}>
                          <SourceIcon className="w-2.5 h-2.5" />
                          <span>{sourceInfo.label}</span>
                        </span>
                      </div>

                      {/* Quote with Highlighted Key Takeaway */}
                      <blockquote
                        className={`leading-relaxed text-slate-600 ${
                          review.featured
                            ? "text-sm sm:text-base"
                            : "text-xs sm:text-sm"
                        }`}>
                        “{review.quotePrefix}
                        <span className="font-semibold text-slate-950 bg-indigo-50/90 px-1 rounded">
                          {review.quoteHighlight}
                        </span>
                        {review.quoteSuffix}”
                      </blockquote>
                    </div>

                    {/* Author Footer + Interactive Upvote Button */}
                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${review.avatarBg}`}>
                          {review.avatar}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="text-xs sm:text-sm font-bold text-slate-950 truncate">
                              {review.name}
                            </span>
                            <FiCheckCircle
                              className="w-3.5 h-3.5 text-indigo-600 shrink-0"
                              title="Verified Buyer"
                              aria-label="Verified Buyer"
                            />
                          </div>
                          <p className="text-[11px] font-mono text-slate-500 truncate">
                            {review.role}
                          </p>
                        </div>
                      </div>

                      {/* Interactive Helpful Counter */}
                      <button
                        type="button"
                        onClick={() => handleToggleUpvote(review.id)}
                        aria-pressed={isUpvoted}
                        aria-label={`Mark ${review.name}'s review as helpful`}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-mono border transition-all shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                          isUpvoted
                            ? "bg-indigo-50 border-indigo-300 text-indigo-700 font-bold"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-800"
                        }`}>
                        <FiThumbsUp className="w-3 h-3" />
                        <span className="[font-variant-numeric:tabular-nums]">
                          {displayLikes}
                        </span>
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Bottom Fade-Out Gradient Overlay when Collapsed */}
          {hasMoreToReveal && !showAll && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/80 to-transparent"
            />
          )}
        </div>

        {/* ==================== 3. EXPAND / COLLAPSE WALL BUTTON ==================== */}
        {hasMoreToReveal && (
          <div className="mt-8 text-center relative z-20">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-950 text-slate-900 hover:text-white border border-slate-300 hover:border-slate-950 text-xs font-mono font-semibold uppercase tracking-wider shadow-sm transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
              {showAll ? (
                <>
                  <span>Show Fewer Reviews</span>
                  <FiChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>
                    View All {filteredReviews.length} Verified Stories
                  </span>
                  <FiChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
