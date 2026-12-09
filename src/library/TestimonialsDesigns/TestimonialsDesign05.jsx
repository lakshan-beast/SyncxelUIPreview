// // TestimonialsSpotlight.jsx
// import React from "react";
// import { FiStar, FiArrowLeft, FiArrowRight } from "react-icons/fi";
// import { motion, AnimatePresence } from "framer-motion";
// import { useState } from "react";

// const quotes = [
//   {
//     text: "We replaced three separate tools with this one pack. The ROI was immediate.",
//     name: "Daniel Reeves",
//     role: "CEO, Vertex",
//     initials: "DR",
//   },
//   {
//     text: "Every component feels like it was designed by a senior product team.",
//     name: "Aisha Khan",
//     role: "Head of Design, Nova",
//     initials: "AK",
//   },
//   {
//     text: "Our conversion rate went up 34% after redesigning with these blocks.",
//     name: "Marco Silva",
//     role: "Growth Lead, Pulse",
//     initials: "MS",
//   },
// ];

// export default function TestimonialsSpotlight() {
//   const [i, setI] = useState(0);
//   const q = quotes[i];
//   return (
//     <section className="relative overflow-hidden bg-neutral-950 py-28 px-6 text-white">
//       <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.12),transparent_65%)]" />
//       <div className="relative mx-auto max-w-3xl text-center">
//         <div className="mb-8 flex justify-center gap-1">
//           {[...Array(5)].map((_, s) => (
//             <FiStar
//               key={s}
//               className="fill-amber-400 text-amber-400"
//               size={18}
//             />
//           ))}
//         </div>
//         <AnimatePresence mode="wait">
//           <motion.blockquote
//             key={i}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.4 }}>
//             <p className="text-2xl leading-snug font-medium tracking-tight text-white md:text-4xl">
//               “{q.text}”
//             </p>
//             <footer className="mt-10 flex items-center justify-center gap-4">
//               <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold">
//                 {q.initials}
//               </div>
//               <div className="text-left">
//                 <p className="font-semibold">{q.name}</p>
//                 <p className="text-sm text-zinc-500">{q.role}</p>
//               </div>
//             </footer>
//           </motion.blockquote>
//         </AnimatePresence>
//         <div className="mt-12 flex justify-center gap-3">
//           <button
//             onClick={() => setI((i - 1 + quotes.length) % quotes.length)}
//             className="rounded-full border border-white/10 p-3 transition hover:bg-white/10">
//             <FiArrowLeft />
//           </button>
//           <button
//             onClick={() => setI((i + 1) % quotes.length)}
//             className="rounded-full border border-white/10 p-3 transition hover:bg-white/10">
//             <FiArrowRight />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Social Proof & Testimonials Pack (Editorial Spotlight)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Warm editorial light-mode executive spotlight with interactive logo tabs
 *   - Shared-layout Framer Motion spring indicator across company logos
 *   - Direction-aware quote transitions with highlighted ROI phrases
 *   - 3-column verified case-study KPI telemetry bar per customer story
 *   - Keyboard ArrowLeft/ArrowRight navigation & full WAI-ARIA accessibility
 * ============================================================================
 */

import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiStar,
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiLayers,
  FiZap,
  FiShield,
  FiGlobe,
  FiAward,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize section header, companies & case metrics
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Executive Spotlight",
  headingPrimary: "Proven impact at",
  headingAccent: "category-defining teams.",
  subtitle:
    "Select a partner logo below to inspect how engineering and design leaders scale conversion and velocity.",
};

const SPOTLIGHT_STORIES = [
  {
    id: "vertex",
    company: "VERTEX",
    logoIcon: FiLayers,
    accentColor: "text-indigo-600",
    accentBg: "bg-indigo-600",
    avatarGradient: "from-indigo-600 to-violet-600",
    quotePrefix:
      "We replaced three separate UI libraries with this single system. ",
    quoteHighlight: "The ROI was immediate — paying for itself within 72 hours",
    quoteSuffix: " of shipping our redesigned enterprise checkout.",
    author: "Daniel Reeves",
    role: "Chief Executive Officer, Vertex Cloud",
    initials: "DR",
    location: "San Francisco, CA",
    kpis: [
      { label: "Tools Consolidated", value: "3 → 1" },
      { label: "Payback Period", value: "72 Hrs" },
      { label: "Checkout Lift", value: "+28.4%" },
    ],
  },
  {
    id: "nova",
    company: "NOVA LABS",
    logoIcon: FiZap,
    accentColor: "text-emerald-600",
    accentBg: "bg-emerald-600",
    avatarGradient: "from-emerald-600 to-teal-600",
    quotePrefix: "Every component feels like it was crafted by a ",
    quoteHighlight: "senior product design team obsessed with micro-physics.",
    quoteSuffix:
      " Our engineering velocity doubled without sacrificing accessibility or Lighthouse scores.",
    author: "Aisha Khan",
    role: "VP of Product Design, Nova Labs",
    initials: "AK",
    location: "London, UK",
    kpis: [
      { label: "Sprint Velocity", value: "2.1x" },
      { label: "Lighthouse Score", value: "100 / 100" },
      { label: "Design QA Saved", value: "45 hrs/mo" },
    ],
  },
  {
    id: "pulse",
    company: "PULSE AI",
    logoIcon: FiGlobe,
    accentColor: "text-amber-600",
    accentBg: "bg-amber-600",
    avatarGradient: "from-amber-500 to-orange-600",
    quotePrefix: "Our trial-to-paid conversion rate ",
    quoteHighlight: "jumped 34% in the first three weeks",
    quoteSuffix:
      " after launching our new interactive pricing matrix and onboarding flow built with these blocks.",
    author: "Marco Silva",
    role: "Head of Growth, Pulse AI",
    initials: "MS",
    location: "Lisbon, PT",
    kpis: [
      { label: "Trial Conversion", value: "+34.2%" },
      { label: "Time to Ship", value: "4 Days" },
      { label: "Bounce Reduction", value: "-22%" },
    ],
  },
  {
    id: "kinetix",
    company: "KINETIX",
    logoIcon: FiShield,
    accentColor: "text-rose-600",
    accentBg: "bg-rose-600",
    avatarGradient: "from-rose-600 to-pink-600",
    quotePrefix: "Having clean, single-file React components with ",
    quoteHighlight: "zero dependency bloat and instant theme customization",
    quoteSuffix:
      " allowed us to white-label six enterprise client portals ahead of schedule.",
    author: "Elena Rostova",
    role: "Staff Frontend Architect, Kinetix",
    initials: "ER",
    location: "Berlin, DE",
    kpis: [
      { label: "Portals Deployed", value: "6 Live" },
      { label: "Bundle Overhead", value: "< 14 KB" },
      { label: "Client CSAT", value: "4.98 / 5" },
    ],
  },
];

const quoteSlideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 32 : -32,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir) => ({
    x: dir > 0 ? -32 : 32,
    opacity: 0,
  }),
};

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function TestimonialsSpotlight() {
  const [[activeIndex, direction], setSlideState] = useState([0, 1]);

  const total = SPOTLIGHT_STORIES.length;
  const currentStory = SPOTLIGHT_STORIES[activeIndex];

  // [HANDLER]: Navigate forward or backward with direction awareness
  const stepSlide = useCallback(
    (delta) => {
      setSlideState(([prev]) => {
        const next = (prev + delta + total) % total;
        return [next, delta];
      });
    },
    [total],
  );

  // [HANDLER]: Jump directly via company logo tab
  const selectStory = (targetIdx) => {
    if (targetIdx === activeIndex) return;
    setSlideState([targetIdx, targetIdx > activeIndex ? 1 : -1]);
  };

  // [HANDLER]: Keyboard Left/Right arrow navigation
  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepSlide(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepSlide(1);
    }
  };

  return (
    <section
      id="executive-spotlight"
      aria-labelledby="editorial-spotlight-heading"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="relative w-full bg-[#FAF9F6] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-stone-950 border-t border-stone-200/90 font-sans select-none overflow-hidden focus:outline-none">
      {/* Subtle Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#e7e5e4_1px,transparent_1px),linear-gradient(to_bottom,#e7e5e4_1px,transparent_1px)] bg-[size:48px_48px] opacity-35 pointer-events-none"
      />

      <div className="relative mx-auto max-w-5xl z-10">
        {/* ==================== 1. SECTION HEADER ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-3.5 py-1 text-xs font-mono font-semibold uppercase tracking-widest text-stone-700 shadow-2xs">
            <FiAward
              className="w-3.5 h-3.5 text-indigo-600"
              aria-hidden="true"
            />
            <span>{SECTION_CONFIG.eyebrow}</span>
          </span>

          <h2
            id="editorial-spotlight-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-stone-950 leading-[1.08]">
            {SECTION_CONFIG.headingPrimary}{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-stone-900 bg-clip-text text-transparent">
              {SECTION_CONFIG.headingAccent}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            {SECTION_CONFIG.subtitle}
          </p>
        </motion.div>

        {/* ==================== 2. INTERACTIVE COMPANY LOGO BAR ==================== */}
        <div
          role="tablist"
          aria-label="Select partner company story"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-8">
          {SPOTLIGHT_STORIES.map((story, idx) => {
            const LogoIcon = story.logoIcon;
            const isSelected = idx === activeIndex;

            return (
              <button
                key={story.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectStory(idx)}
                className={`relative py-3.5 px-4 rounded-2xl border transition-all flex items-center justify-center gap-2.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                  isSelected
                    ? "bg-white border-stone-300 text-stone-950 shadow-sm"
                    : "bg-white/55 hover:bg-white border-stone-200/80 text-stone-400 hover:text-stone-700"
                }`}>
                <LogoIcon
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    isSelected ? story.accentColor : "text-stone-400"
                  }`}
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-sm font-mono font-extrabold tracking-widest">
                  {story.company}
                </span>

                {isSelected && (
                  <motion.div
                    layoutId="editorial-spotlight-logo-bar"
                    className={`absolute bottom-0 left-6 right-6 h-[3px] rounded-full ${story.accentBg}`}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* ==================== 3. MAIN EDITORIAL SPOTLIGHT CARD ==================== */}
        <div className="rounded-[2rem] bg-white border border-stone-200/90 p-7 sm:p-12 lg:p-14 shadow-[0_24px_60px_rgba(28,25,23,0.06)] overflow-hidden">
          {/* Top Metadata Bar: 5-Star Rating + Counter */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-stone-100">
            <div className="flex items-center gap-3">
              <div
                aria-label="5 out of 5 stars"
                className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, sIdx) => (
                  <FiStar
                    key={sIdx}
                    className="w-4 h-4 fill-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-xs font-mono text-stone-400">
                Verified Enterprise Case Study
              </span>
            </div>

            <span className="text-xs font-mono font-semibold text-stone-500 bg-stone-100 px-3 py-1 rounded-full [font-variant-numeric:tabular-nums]">
              0{activeIndex + 1} / 0{total}
            </span>
          </div>

          {/* Animated Quote & Author Block */}
          <div aria-live="polite" className="py-8 sm:py-10">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.blockquote
                key={currentStory.id}
                custom={direction}
                variants={quoteSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-8">
                <p className="text-2xl sm:text-3xl lg:text-[34px] font-medium leading-[1.28] tracking-tight text-stone-700">
                  “{currentStory.quotePrefix}
                  <span className="font-extrabold text-stone-950 underline decoration-indigo-300 decoration-4 underline-offset-4">
                    {currentStory.quoteHighlight}
                  </span>
                  {currentStory.quoteSuffix}”
                </p>

                {/* Author Attribution + Previous/Next Controls */}
                <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-2">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${currentStory.avatarGradient} text-white text-sm font-extrabold shadow-md`}>
                      {currentStory.initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-base font-bold text-stone-950">
                          {currentStory.author}
                        </span>
                        <FiCheckCircle
                          className="w-4 h-4 text-indigo-600 shrink-0"
                          aria-label="Verified Executive"
                        />
                      </div>
                      <p className="text-xs sm:text-sm font-mono text-stone-500">
                        {currentStory.role} • {currentStory.location}
                      </p>
                    </div>
                  </div>

                  {/* Prev / Next Navigation Buttons */}
                  <div className="flex items-center gap-2.5 self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() => stepSlide(-1)}
                      aria-label="Previous customer story"
                      className="p-3.5 rounded-full border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700 hover:text-stone-950 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
                      <FiArrowLeft className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => stepSlide(1)}
                      aria-label="Next customer story"
                      className="p-3.5 rounded-full bg-stone-950 hover:bg-indigo-600 text-white transition-colors cursor-pointer shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
                      <FiArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </footer>

                {/* 3-Column Quantified Case-Study KPIs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-stone-100">
                  {currentStory.kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-2xl bg-stone-50/90 border border-stone-200/80 px-5 py-4 flex items-center justify-between sm:block">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 block">
                        {kpi.label}
                      </span>
                      <span className="text-xl sm:text-2xl font-extrabold text-stone-950 sm:mt-1 block [font-variant-numeric:tabular-nums]">
                        {kpi.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
