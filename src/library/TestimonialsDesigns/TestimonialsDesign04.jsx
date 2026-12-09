// // TestimonialsVideoCards.jsx
// import React from "react";
// import { FiPlay } from "react-icons/fi";
// import { motion } from "framer-motion";

// const videos = [
//   { name: "Sarah M.", role: "Founder, Lumen", duration: "2:14", gradient: "from-violet-600 to-indigo-600" },
//   { name: "James C.", role: "CTO, Nexaflow", duration: "1:47", gradient: "from-fuchsia-600 to-pink-600" },
//   { name: "Priya S.", role: "Designer, Orbit", duration: "3:02", gradient: "from-cyan-600 to-blue-600" },
// ];

// export default function TestimonialsVideoCards() {
//   return (
//     <section className="bg-neutral-950 py-24 px-6 text-white">
//       <div className="mx-auto max-w-6xl">
//         <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 text-center text-4xl font-bold tracking-tight md:text-5xl">
//           Hear it from <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">real users</span>
//         </motion.h2>
//         <div className="grid gap-6 md:grid-cols-3">
//           {videos.map((v, i) => (
//             <motion.div key={v.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} className="group cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
//               <div className={`relative flex h-52 items-center justify-center bg-gradient-to-br ${v.gradient}`}>
//                 <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/10" />
//                 <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur transition-transform group-hover:scale-110">
//                   <FiPlay className="ml-0.5 text-xl text-white" />
//                 </div>
//                 <span className="absolute right-4 bottom-4 rounded-full bg-black/60 px-2.5 py-1 text-xs backdrop-blur">{v.duration}</span>
//               </div>
//               <div className="p-6">
//                 <p className="font-semibold">{v.name}</p>
//                 <p className="text-sm text-zinc-500">{v.role}</p>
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
 * Syncxel Studio — Social Proof & Testimonials Pack (Design 03: Video Stories)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Cinema-grade founder video testimonial cards with animated audio waveforms
 *   - Self-contained Interactive Video Story Player (zero external MP4 dependencies)
 *   - Real-time scrubbing timeline, playback speed toggle (1x / 1.25x / 1.5x)
 *   - Live time-synced interactive transcript captions (click any line to seek)
 *   - Full keyboard support (Space to play/pause, Esc to close) & ARIA accessible
 * ============================================================================
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPlay,
  FiPause,
  FiX,
  FiCheckCircle,
  FiVolume2,
  FiSkipForward,
  FiFilm,
  FiTrendingUp,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize headings, video stories & transcripts
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Founder Video Stories",
  headingPrimary: "Hear it directly from",
  headingAccent: "real builders.",
  subtitle:
    "Click any founder story below to launch the interactive cinema player with time-synced highlights and key metrics.",
};

const SPEED_OPTIONS = [1, 1.25, 1.5];

const VIDEO_STORIES = [
  {
    id: "sarah-lumen",
    name: "Sarah Mitchell",
    role: "Founder & CEO, Lumen Labs",
    avatar: "SM",
    durationLabel: "01:48",
    durationSec: 108,
    metricBadge: "3.4x Faster Launch",
    teaserQuote:
      "“We replaced three weeks of custom UI sprints with a single afternoon of integration.”",
    backdropGradient: "from-violet-950 via-indigo-950 to-[#09090e]",
    accentGlow: "rgba(139, 92, 246, 0.35)",
    accentText: "text-violet-300",
    accentBg: "bg-violet-500",
    chapters: [
      {
        startSec: 0,
        label: "00:00 • The Bottleneck",
        caption:
          "Before switching, our small frontend team spent weeks rebuilding pricing tables, auth modals, and responsive navbars from scratch.",
      },
      {
        startSec: 36,
        label: "00:36 • Seamless Migration",
        caption:
          "Every component dropped straight into our Next.js codebase as a clean single file—no tangled CSS modules or version conflicts.",
      },
      {
        startSec: 72,
        label: "01:12 • Measurable ROI",
        caption:
          "We launched our v2 marketing site 3.4x faster and immediately saw a noticeable lift in demo bookings.",
      },
    ],
  },
  {
    id: "james-nexaflow",
    name: "James Carter",
    role: "CTO, Nexaflow",
    avatar: "JC",
    durationLabel: "01:30",
    durationSec: 90,
    metricBadge: "+42% Trial Signups",
    teaserQuote:
      "“The interactive Bento pricing and auth flows immediately elevated how enterprise buyers perceive us.”",
    backdropGradient: "from-fuchsia-950 via-rose-950 to-[#09090e]",
    accentGlow: "rgba(217, 70, 239, 0.32)",
    accentText: "text-fuchsia-300",
    accentBg: "bg-fuchsia-500",
    chapters: [
      {
        startSec: 0,
        label: "00:00 • Enterprise Credibility",
        caption:
          "Enterprise buyers judge your engineering quality within five seconds of landing on your homepage.",
      },
      {
        startSec: 30,
        label: "00:30 • Micro-Interactions",
        caption:
          "The spring physics, keyboard accessibility, and live telemetry cards gave our product an instant tier-one feel.",
      },
      {
        startSec: 60,
        label: "01:00 • Conversion Impact",
        caption:
          "Trial signups rose 42% in the first month after deploying the new interactive pricing and FAQ sections.",
      },
    ],
  },
  {
    id: "priya-orbit",
    name: "Priya Sharma",
    role: "Head of Design, Orbit",
    avatar: "PS",
    durationLabel: "02:00",
    durationSec: 120,
    metricBadge: "60+ Hrs Saved / Mo",
    teaserQuote:
      "“Finally a React UI library where typography, spacing, and dark/light contrast are dialed in.”",
    backdropGradient: "from-cyan-950 via-sky-950 to-[#09090e]",
    accentGlow: "rgba(34, 211, 238, 0.32)",
    accentText: "text-cyan-300",
    accentBg: "bg-cyan-400",
    chapters: [
      {
        startSec: 0,
        label: "00:00 • Design Fidelity",
        caption:
          "Most component libraries look generic out of the box and take hours of overrides to match a modern brand.",
      },
      {
        startSec: 40,
        label: "00:40 • Top-Level Configs",
        caption:
          "Having isolated configuration objects at the top of each file means designers and devs can iterate in minutes.",
      },
      {
        startSec: 80,
        label: "01:20 • Team Velocity",
        caption:
          "Our design systems team saves over 60 hours every month across client builds and internal launches.",
      },
    ],
  },
];

// ============================================================================
// [2] HELPER FUNCTIONS
// ============================================================================

function formatSeconds(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = Math.floor(totalSec % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

// ============================================================================
// [3] MAIN COMPONENT LOGIC
// ============================================================================

export default function TestimonialsVideoCards() {
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  const activeStory =
    activeStoryIndex !== null ? VIDEO_STORIES[activeStoryIndex] : null;

  // [HANDLER]: Open specific video story in cinema modal
  const handleOpenStory = (idx) => {
    setActiveStoryIndex(idx);
    setElapsedSec(0);
    setIsPlaying(true);
    setPlaybackSpeed(1);
  };

  // [HANDLER]: Close cinema modal
  const handleClosePlayer = () => {
    setActiveStoryIndex(null);
    setIsPlaying(false);
  };

  // [EFFECT]: Simulated real-time video playback progression
  useEffect(() => {
    if (!activeStory || !isPlaying) return;

    const intervalMs = Math.round(1000 / playbackSpeed);
    const timer = setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= activeStory.durationSec) {
          setIsPlaying(false);
          return activeStory.durationSec;
        }
        return prev + 1;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [activeStory, isPlaying, playbackSpeed]);

  // [EFFECT]: Keyboard shortcuts inside Cinema Player (Escape & Space)
  useEffect(() => {
    if (!activeStory) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClosePlayer();
      } else if (
        e.key === " " &&
        document.activeElement?.tagName !== "BUTTON"
      ) {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeStory]);

  // Determine currently active transcript chapter based on elapsed seconds
  const getCurrentChapterIndex = (story, currentSec) => {
    let idx = 0;
    for (let i = 0; i < story.chapters.length; i++) {
      if (currentSec >= story.chapters[i].startSec) {
        idx = i;
      }
    }
    return idx;
  };

  // [HANDLER]: Seek playback via progress bar click
  const handleTimelineSeek = (e) => {
    if (!activeStory) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickRatio = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / rect.width),
    );
    setElapsedSec(Math.round(clickRatio * activeStory.durationSec));
  };

  return (
    <section
      id="video-testimonials"
      aria-labelledby="video-stories-heading"
      className="relative w-full bg-[#050508] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-white overflow-hidden font-sans select-none border-t border-white/[0.07]">
      {/* Subtle Ambient Stage Glow */}
      <div
        aria-hidden="true"
        className="absolute top-16 left-1/2 -translate-x-1/2 w-[720px] h-[300px] bg-gradient-to-r from-violet-600/15 via-fuchsia-500/10 to-cyan-500/15 blur-[140px] pointer-events-none rounded-full"
      />

      <div className="mx-auto max-w-6xl relative z-10">
        {/* ==================== 1. SECTION HEADER ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-14 space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-mono font-medium tracking-widest text-violet-300 uppercase">
            <FiFilm className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SECTION_CONFIG.eyebrow}</span>
          </span>

          <h2
            id="video-stories-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
            {SECTION_CONFIG.headingPrimary}{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              {SECTION_CONFIG.headingAccent}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            {SECTION_CONFIG.subtitle}
          </p>
        </motion.div>

        {/* ==================== 2. THREE CINEMA STORY CARDS ==================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VIDEO_STORIES.map((story, idx) => (
            <motion.button
              key={story.id}
              type="button"
              onClick={() => handleOpenStory(idx)}
              aria-label={`Play video testimonial from ${story.name}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group text-left rounded-3xl border border-white/10 hover:border-white/25 bg-[#0b0b10] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
              {/* Top Cinema Stage Preview */}
              <div
                className={`relative h-64 w-full bg-gradient-to-br ${story.backdropGradient} p-5 flex flex-col justify-between overflow-hidden`}>
                {/* Architectural Grid Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"
                />

                {/* Top Row: ROI Metric Pill + Duration */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 border border-white/15 backdrop-blur-md text-[11px] font-mono text-white">
                    <FiTrendingUp className="w-3 h-3 text-emerald-400" />
                    <span>{story.metricBadge}</span>
                  </span>

                  <span className="px-2.5 py-1 rounded-full bg-black/60 border border-white/10 backdrop-blur-md text-[11px] font-mono text-zinc-200">
                    {story.durationLabel}
                  </span>
                </div>

                {/* Center Pulsing Cinema Play Trigger */}
                <div className="relative z-10 my-auto flex flex-col items-center justify-center">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/15 border border-white/30 backdrop-blur-xl text-white shadow-2xl transition-transform duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-zinc-950">
                    <FiPlay className="ml-0.5 text-2xl" aria-hidden="true" />
                  </div>
                  <span className="mt-2.5 text-[10px] font-mono uppercase tracking-widest text-white/75 opacity-0 group-hover:opacity-100 transition-opacity">
                    Watch Story
                  </span>
                </div>

                {/* Bottom Animated Audio Waveform Bars */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div aria-hidden="true" className="flex items-end gap-1 h-4">
                    {[45, 85, 60, 100, 50, 75, 40, 90, 65].map((barH, bIdx) => (
                      <span
                        key={bIdx}
                        style={{ height: `${barH}%` }}
                        className={`w-1 rounded-full ${story.accentBg} opacity-75 transition-all duration-300 group-hover:animate-pulse`}
                      />
                    ))}
                  </div>

                  <span className="text-[10px] font-mono text-white/70 flex items-center gap-1">
                    <FiVolume2 className="w-3 h-3" />
                    <span>CC Available</span>
                  </span>
                </div>
              </div>

              {/* Bottom Quote Teaser & Founder Metadata */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5 bg-[#0b0b10]">
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">
                  {story.teaserQuote}
                </p>

                <div className="pt-4 border-t border-white/[0.07] flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full ${story.accentBg} text-zinc-950 text-xs font-extrabold flex items-center justify-center shrink-0`}>
                    {story.avatar}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-bold text-white truncate">
                        {story.name}
                      </span>
                      <FiCheckCircle
                        className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs font-mono text-zinc-500 truncate">
                      {story.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* ==================== 3. INTERACTIVE CINEMA PLAYER MODAL ==================== */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClosePlayer}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 overflow-y-auto">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Video story by ${activeStory.name}`}
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-[#0d0d13] border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.9)] overflow-hidden">
              {/* Player Top Visual Stage */}
              <div
                className={`relative p-6 sm:p-8 bg-gradient-to-br ${activeStory.backdropGradient} border-b border-white/10`}>
                {/* Top Header Bar */}
                <div className="flex items-center justify-between gap-3 mb-8">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full ${activeStory.accentBg} text-zinc-950 text-xs font-extrabold flex items-center justify-center`}>
                      {activeStory.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white flex items-center gap-1.5">
                        <span>{activeStory.name}</span>
                        <FiCheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                      </div>
                      <div className="text-xs font-mono text-zinc-300">
                        {activeStory.role}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleClosePlayer}
                    aria-label="Close video player"
                    className="p-2.5 rounded-full bg-black/40 hover:bg-black/70 border border-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer">
                    <FiX className="w-4 h-4" />
                  </button>
                </div>

                {/* Live Synced Subtitle Display */}
                {(() => {
                  const chapterIdx = getCurrentChapterIndex(
                    activeStory,
                    elapsedSec,
                  );
                  const currentChapter = activeStory.chapters[chapterIdx];
                  return (
                    <div className="min-h-[115px] flex flex-col justify-center space-y-2.5 my-2">
                      <span
                        className={`text-[11px] font-mono uppercase tracking-wider ${activeStory.accentText}`}>
                        {currentChapter.label}
                      </span>
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={currentChapter.label}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.22 }}
                          className="text-base sm:text-xl font-medium text-white leading-relaxed">
                          “{currentChapter.caption}”
                        </motion.p>
                      </AnimatePresence>
                    </div>
                  );
                })()}

                {/* Interactive Timeline Scrubber & Controls */}
                <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
                  {/* Clickable Scrubber Bar */}
                  <div
                    role="slider"
                    aria-label="Video timeline"
                    aria-valuemin={0}
                    aria-valuemax={activeStory.durationSec}
                    aria-valuenow={elapsedSec}
                    tabIndex={0}
                    onClick={handleTimelineSeek}
                    className="w-full h-2 rounded-full bg-white/15 cursor-pointer overflow-hidden group">
                    <div
                      className={`h-full ${activeStory.accentBg} transition-all duration-200`}
                      style={{
                        width: `${
                          (elapsedSec / activeStory.durationSec) * 100
                        }%`,
                      }}
                    />
                  </div>

                  {/* Playback Buttons Row */}
                  <div className="flex items-center justify-between gap-3 text-xs font-mono">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          if (elapsedSec >= activeStory.durationSec) {
                            setElapsedSec(0);
                          }
                          setIsPlaying((prev) => !prev);
                        }}
                        aria-label={isPlaying ? "Pause story" : "Play story"}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-zinc-950 font-bold hover:bg-zinc-200 transition-colors cursor-pointer">
                        {isPlaying ? (
                          <>
                            <FiPause className="w-3.5 h-3.5" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <FiPlay className="w-3.5 h-3.5" />
                            <span>Play</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleOpenStory(
                            (activeStoryIndex + 1) % VIDEO_STORIES.length,
                          )
                        }
                        aria-label="Next founder story"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer">
                        <FiSkipForward className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Next Story</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Speed Toggle */}
                      <button
                        type="button"
                        onClick={() => {
                          const nextIdx =
                            (SPEED_OPTIONS.indexOf(playbackSpeed) + 1) %
                            SPEED_OPTIONS.length;
                          setPlaybackSpeed(SPEED_OPTIONS[nextIdx]);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-zinc-200 transition-colors cursor-pointer">
                        {playbackSpeed}x
                      </button>

                      <span className="text-zinc-300 [font-variant-numeric:tabular-nums]">
                        {formatSeconds(elapsedSec)} /{" "}
                        {activeStory.durationLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Clickable Transcript Chapters */}
              <div className="p-5 sm:p-6 bg-[#0a0a0f] space-y-2">
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2">
                  Jump to Chapter
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activeStory.chapters.map((chap, cIdx) => {
                    const isCurrent =
                      getCurrentChapterIndex(activeStory, elapsedSec) === cIdx;
                    return (
                      <button
                        key={chap.label}
                        type="button"
                        onClick={() => {
                          setElapsedSec(chap.startSec);
                          setIsPlaying(true);
                        }}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          isCurrent
                            ? "bg-white/[0.08] border-white/25 text-white"
                            : "bg-white/[0.02] border-white/[0.06] text-zinc-400 hover:border-white/15 hover:text-zinc-200"
                        }`}>
                        <div
                          className={`text-[10px] font-mono font-semibold ${
                            isCurrent ? activeStory.accentText : "text-zinc-500"
                          }`}>
                          {chap.label}
                        </div>
                        <p className="text-[11px] line-clamp-2 mt-1 leading-snug">
                          {chap.caption}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
