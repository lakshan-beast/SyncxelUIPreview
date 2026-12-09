// // TestimonialsCarousel.jsx
// import React, { useState, useEffect } from "react";
// import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";
// import { motion, AnimatePresence } from "framer-motion";

// const testimonials = [
//   {
//     name: "Sarah Mitchell",
//     role: "Founder, Lumen Labs",
//     quote:
//       "This pack saved us weeks of design work. The components are polished, responsive, and honestly better than what we'd have built in-house.",
//     avatar: "SM",
//   },
//   {
//     name: "James Carter",
//     role: "CTO, Nexaflow",
//     quote:
//       "Clean code, zero bugs, and the animations feel premium. We shipped our landing page in two days using these blocks.",
//     avatar: "JC",
//   },
//   {
//     name: "Priya Sharma",
//     role: "Product Designer, Orbit",
//     quote:
//       "Finally a UI pack that doesn't look generic. The attention to micro-interactions is what sets this apart.",
//     avatar: "PS",
//   },
// ];

// export default function TestimonialsCarousel() {
//   const [index, setIndex] = useState(0);
//   useEffect(() => {
//     const t = setInterval(
//       () => setIndex((i) => (i + 1) % testimonials.length),
//       5000,
//     );
//     return () => clearInterval(t);
//   }, []);
//   const t = testimonials[index];

//   return (
//     <section className="bg-neutral-950 py-24 px-6 text-white">
//       <div className="mx-auto max-w-3xl text-center">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mb-14 text-4xl font-bold tracking-tight md:text-5xl">
//           Loved by{" "}
//           <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
//             builders
//           </span>
//         </motion.h2>
//         <div className="relative">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, x: 40 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -40 }}
//               transition={{ duration: 0.45 }}
//               className="rounded-3xl border border-white/10 bg-white/[0.03] p-10 backdrop-blur">
//               <div className="mb-6 flex justify-center gap-1">
//                 {[...Array(5)].map((_, i) => (
//                   <FiStar key={i} className="fill-amber-400 text-amber-400" />
//                 ))}
//               </div>
//               <p className="text-lg leading-relaxed text-zinc-200 md:text-xl">
//                 “{t.quote}”
//               </p>
//               <div className="mt-8 flex items-center justify-center gap-4">
//                 <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold">
//                   {t.avatar}
//                 </div>
//                 <div className="text-left">
//                   <p className="font-semibold">{t.name}</p>
//                   <p className="text-sm text-zinc-500">{t.role}</p>
//                 </div>
//               </div>
//             </motion.div>
//           </AnimatePresence>
//           <div className="mt-8 flex items-center justify-center gap-4">
//             <button
//               onClick={() =>
//                 setIndex(
//                   (index - 1 + testimonials.length) % testimonials.length,
//                 )
//               }
//               className="rounded-full border border-white/10 p-3 transition hover:bg-white/10">
//               <FiChevronLeft />
//             </button>
//             <div className="flex gap-2">
//               {testimonials.map((_, i) => (
//                 <button
//                   key={i}
//                   onClick={() => setIndex(i)}
//                   className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-violet-400" : "w-2 bg-zinc-700"}`}
//                 />
//               ))}
//             </div>
//             <button
//               onClick={() => setIndex((index + 1) % testimonials.length)}
//               className="rounded-full border border-white/10 p-3 transition hover:bg-white/10">
//               <FiChevronRight />
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Social Proof & Testimonials Pack (Design 01: Split Stage)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Asymmetric 12-column split-stage testimonial showcase with ROI impact pills
 *   - Direction-aware Framer Motion slide transitions (Prev vs. Next physics)
 *   - True Pause-on-Hover auto-advance with animated hairline progress indicator
 *   - Interactive customer roster sidebar + aggregate 4.98/5.0 trust score card
 *   - Full keyboard ArrowLeft/ArrowRight navigation & WAI-ARIA carousel roles
 * ============================================================================
 */

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiChevronLeft,
  FiChevronRight,
  FiStar,
  FiCheckCircle,
  FiPause,
  FiPlay,
  FiTrendingUp,
  FiAward,
} from "react-icons/fi";
import { RiDoubleQuotesL } from "react-icons/ri";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize headings, aggregate rating & reviews
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Verified Customer Stories",
  headingPrimary: "Trusted by",
  headingAccent: "ambitious builders.",
  subtitle:
    "See how product engineers, founders, and design leaders ship high-converting interfaces in days instead of months.",
  autoPlayMs: 6000,
};

const TRUST_SUMMARY = {
  score: "4.98",
  maxScore: "5.0",
  totalReviews: "1,420+ verified teams",
  platformLabel: "Rated across G2, Product Hunt & GitHub",
};

const TESTIMONIALS_DATA = [
  {
    id: "lumen-labs",
    name: "Sarah Mitchell",
    role: "Founder & CEO",
    company: "Lumen Labs",
    avatar: "SM",
    avatarGradient: "from-amber-400 to-orange-500",
    quotePrefix: "This component architecture saved us ",
    quoteHighlight: "three full weeks of frontend engineering.",
    quoteSuffix:
      " Every block dropped straight into our Next.js workspace with zero layout bugs and crisp micro-interactions.",
    metricLabel: "Time to Launch",
    metricValue: "3.4x Faster",
    verifiedBadge: "Verified Enterprise Buyer",
  },
  {
    id: "nexaflow",
    name: "James Carter",
    role: "Chief Technology Officer",
    company: "Nexaflow",
    avatar: "JC",
    avatarGradient: "from-cyan-400 to-blue-500",
    quotePrefix: "Clean code, zero dependency bloat, and ",
    quoteHighlight: "our landing page conversion jumped 42% after launch.",
    quoteSuffix:
      " The top-level configuration blocks meant our team rebranded every section in under twenty minutes.",
    metricLabel: "Conversion Lift",
    metricValue: "+42.8%",
    verifiedBadge: "Verified Team License",
  },
  {
    id: "orbit-design",
    name: "Priya Sharma",
    role: "Head of Product Design",
    company: "Orbit Systems",
    avatar: "PS",
    avatarGradient: "from-violet-400 to-fuchsia-500",
    quotePrefix: "Finally a React UI library that ",
    quoteHighlight: "doesn't look like a generic template.",
    quoteSuffix:
      " The spring physics, keyboard accessibility, and mobile responsiveness feel like a bespoke $25k agency build.",
    metricLabel: "Design QA Hours Saved",
    metricValue: "64 hrs / mo",
    verifiedBadge: "Verified Studio Partner",
  },
  {
    id: "kinetix-ai",
    name: "Marcus Lindqvist",
    role: "Staff Frontend Architect",
    company: "Kinetix AI",
    avatar: "ML",
    avatarGradient: "from-emerald-400 to-teal-500",
    quotePrefix: "We migrated four client portals onto this system and ",
    quoteHighlight: "cut our UI maintenance overhead in half.",
    quoteSuffix:
      " Having self-contained single-file components makes code reviews and AI-assisted edits effortless.",
    metricLabel: "Client Portals Shipped",
    metricValue: "4 in 10 Days",
    verifiedBadge: "Verified Agency License",
  },
];

// Direction-aware slide variants
const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 36 : -36,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir) => ({
    x: dir > 0 ? -36 : 36,
    opacity: 0,
  }),
};

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function TestimonialsCarousel() {
  const [[activeIndex, direction], setSlideState] = useState([0, 1]);
  const [isPaused, setIsPaused] = useState(false);

  const total = TESTIMONIALS_DATA.length;
  const activeReview = TESTIMONIALS_DATA[activeIndex];

  // [HANDLER]: Step forward or backward with direction awareness
  const paginate = useCallback(
    (stepDir) => {
      setSlideState(([prevIdx]) => {
        const nextIdx = (prevIdx + stepDir + total) % total;
        return [nextIdx, stepDir];
      });
    },
    [total],
  );

  // [HANDLER]: Jump directly to a specific review index
  const jumpToSlide = (targetIdx) => {
    if (targetIdx === activeIndex) return;
    const stepDir = targetIdx > activeIndex ? 1 : -1;
    setSlideState([targetIdx, stepDir]);
  };

  // [EFFECT]: Auto-advance timer (pauses cleanly on hover or manual pause)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      paginate(1);
    }, SECTION_CONFIG.autoPlayMs);
    return () => clearInterval(timer);
  }, [isPaused, paginate]);

  // [HANDLER]: Keyboard Left/Right arrow support when section is focused
  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      paginate(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      paginate(1);
    }
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="split-testimonials-heading"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="relative w-full bg-[#060609] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-white overflow-hidden font-sans select-none border-t border-white/[0.07] focus:outline-none">
      {/* Subtle Warm Amber & Violet Radial Stage Glow */}
      <div
        aria-hidden="true"
        className="absolute top-16 left-1/3 w-[620px] h-[300px] bg-gradient-to-r from-amber-500/[0.08] via-violet-500/[0.08] to-cyan-500/[0.07] blur-[140px] pointer-events-none rounded-full"
      />

      <div className="mx-auto max-w-6xl relative z-10">
        {/* ==================== 1. HEADER & CAROUSEL CONTROLS ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1 text-xs font-mono font-medium tracking-widest text-amber-300 uppercase">
              <FiAward className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{SECTION_CONFIG.eyebrow}</span>
            </span>

            <h2
              id="split-testimonials-heading"
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
              {SECTION_CONFIG.headingPrimary}{" "}
              <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-white bg-clip-text text-transparent">
                {SECTION_CONFIG.headingAccent}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              {SECTION_CONFIG.subtitle}
            </p>
          </div>

          {/* Navigation Controls Cluster */}
          <div className="flex items-center gap-2.5 self-start md:self-end shrink-0">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume auto-play" : "Pause auto-play"}
              title={isPaused ? "Resume auto-play" : "Pause auto-play"}
              className="p-3 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.1] text-zinc-400 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
              {isPaused ? (
                <FiPlay className="w-4 h-4 text-emerald-400" />
              ) : (
                <FiPause className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Previous testimonial"
              className="p-3 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.1] text-zinc-300 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
              <FiChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Next testimonial"
              className="p-3 rounded-full border border-white/10 bg-white hover:bg-amber-300 text-zinc-950 transition-colors cursor-pointer shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* ==================== 2. ASYMMETRIC 12-COLUMN SPLIT STAGE ==================== */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT 8 COLUMNS: FEATURED QUOTE & VERIFIED IMPACT CARD */}
          <div className="lg:col-span-8 relative rounded-3xl border border-white/10 bg-[#0d0d12]/95 p-7 sm:p-10 lg:p-12 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.75)] flex flex-col justify-between overflow-hidden">
            {/* Oversized Decorative Quote Mark */}
            <RiDoubleQuotesL
              aria-hidden="true"
              className="absolute top-6 right-8 w-20 h-20 text-white/[0.03] pointer-events-none"
            />

            {/* Top Row: 5-Star Rating + Verified Buyer Pill */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
              <div
                aria-label="5 out of 5 stars"
                className="flex items-center gap-1">
                {[...Array(5)].map((_, idx) => (
                  <FiStar
                    key={idx}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full">
                <FiCheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{activeReview.verifiedBadge}</span>
              </span>
            </div>

            {/* Animated Quote & Author Block */}
            <div
              aria-live="polite"
              className="min-h-[210px] sm:min-h-[190px] flex flex-col justify-between">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeReview.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-8">
                  <blockquote className="text-xl sm:text-2xl lg:text-[26px] font-light leading-relaxed tracking-tight text-zinc-300">
                    “{activeReview.quotePrefix}
                    <span className="font-semibold text-white">
                      {activeReview.quoteHighlight}
                    </span>
                    {activeReview.quoteSuffix}”
                  </blockquote>

                  {/* Author Identity + ROI Metric Badge */}
                  <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${activeReview.avatarGradient} text-zinc-950 text-sm font-extrabold shadow-md`}>
                        {activeReview.avatar}
                      </div>
                      <div>
                        <div className="font-bold text-base text-white">
                          {activeReview.name}
                        </div>
                        <div className="text-xs font-mono text-zinc-400">
                          {activeReview.role} •{" "}
                          <span className="text-zinc-200">
                            {activeReview.company}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Quantified Impact Pill */}
                    <div className="self-start sm:self-auto px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-amber-400/15 text-amber-300 flex items-center justify-center shrink-0">
                        <FiTrendingUp className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                          {activeReview.metricLabel}
                        </span>
                        <span className="text-sm font-extrabold font-mono text-amber-300">
                          {activeReview.metricValue}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Auto-Play Hairline Progress Bar */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/[0.05]">
              {!isPaused && (
                <motion.div
                  key={`progress-${activeIndex}`}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: SECTION_CONFIG.autoPlayMs / 1000,
                    ease: "linear",
                  }}
                  className="h-full bg-gradient-to-r from-amber-400 via-amber-300 to-white"
                />
              )}
            </div>
          </div>

          {/* RIGHT 4 COLUMNS: AGGREGATE SCORE & INTERACTIVE ROSTER */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            {/* Aggregate Rating Summary Card */}
            <div className="rounded-3xl border border-white/10 bg-[#0d0d12]/90 p-6 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white [font-variant-numeric:tabular-nums]">
                    {TRUST_SUMMARY.score}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    / {TRUST_SUMMARY.maxScore}
                  </span>
                </div>
                <p className="text-xs font-semibold text-zinc-200 mt-1">
                  {TRUST_SUMMARY.totalReviews}
                </p>
                <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
                  {TRUST_SUMMARY.platformLabel}
                </p>
              </div>

              <div className="flex flex-col items-end gap-1 shrink-0">
                <div className="flex gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className="w-3.5 h-3.5 fill-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-amber-400/10 text-amber-300 border border-amber-400/20">
                  Top Rated
                </span>
              </div>
            </div>

            {/* Interactive Author Roster Selector */}
            <div
              role="tablist"
              aria-label="Select customer review"
              className="flex-1 rounded-3xl border border-white/10 bg-[#0d0d12]/90 p-3 space-y-1.5 flex flex-col justify-center">
              {TESTIMONIALS_DATA.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => jumpToSlide(idx)}
                    className={`w-full text-left p-3 rounded-2xl transition-all flex items-center justify-between gap-3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      isSelected
                        ? "bg-white/[0.08] border border-amber-400/40 shadow-xs"
                        : "border border-transparent hover:bg-white/[0.04] opacity-65 hover:opacity-100"
                    }`}>
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.avatarGradient} text-zinc-950 text-xs font-extrabold flex items-center justify-center shrink-0`}>
                        {item.avatar}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-white truncate">
                          {item.name}
                        </div>
                        <div className="text-[11px] font-mono text-zinc-400 truncate">
                          {item.company}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0 ${
                        isSelected
                          ? "bg-amber-400 text-zinc-950 font-bold"
                          : "bg-white/[0.05] text-zinc-400"
                      }`}>
                      {item.metricValue}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
