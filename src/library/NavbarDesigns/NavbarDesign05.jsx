/**
 * ============================================================================
 * Syncxel Studio — Modern Navbar Component Pack (Design 05: Creative Studio)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Awwwards-inspired Floating Dynamic Island dock with scroll morphing
 *   - Interactive Live Studio Availability & Sprint Status popover
 *   - Shared-layout kinetic hover pill & project counter badge
 *   - Full-featured mobile & quick-index drawer with working [ESC] key close
 *   - Zero router lock-in (works in Next.js, Vite, Remix), iframe-safe & 5px scroll
 * ============================================================================
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowUpRight,
  FiCalendar,
  FiClock,
  FiLayers,
  FiPlus,
  FiX,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize studio info, availability & links
// ============================================================================

const STUDIO_CONFIG = {
  name: "KINETIC",
  suffix: "STUDIO",
  logoHref: "#top",
  availabilityBadge: "2 Slots Open",
  statusHeading: "Booking Q1 / Q2 Sprints",
  statusDescription:
    "Taking on select brand identity, WebGL, and React product engineering partnerships.",
  locationTime: "Colombo / London • GMT+5:30",
  ctaLabel: "Start a Project",
  ctaHref: "#start-project",
  email: "hello@kineticstudio.design",
};

const NAV_ITEMS = [
  { label: "Work", href: "#work", count: "14", index: "01" },
  { label: "Services", href: "#services", count: null, index: "02" },
  { label: "About", href: "#about", count: null, index: "03" },
  { label: "Lab", href: "#lab", count: "New", index: "04" },
];

const FEATURED_RELEASES = [
  {
    title: "Vesper Fragrance",
    category: "E-Commerce & 3D",
    year: "2026",
    href: "#vesper",
  },
  {
    title: "Monolith OS",
    category: "Design System",
    year: "2026",
    href: "#monolith",
  },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function CreativeStudioNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [statusOpen, setStatusOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // [EFFECT]: Condense floating island dock on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 28);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // [EFFECT]: Lock body scroll when drawer is open + clean up on unmount
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  // [EFFECT]: Close drawer or status popover when pressing Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setStatusOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // [HANDLER]: Iframe-safe anchor click handler (prevents recursive iframe reload)
  const handleAnchorClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setDrawerOpen(false);
      setStatusOpen(false);

      if (href === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setDrawerOpen(false);
      setStatusOpen(false);
    }
  };

  return (
    <>
      {/* Scoped 5px Slim Scrollbar */}
      <style>{`
        .syncxel-studio-scroll::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        .syncxel-studio-scroll::-webkit-scrollbar-track {
          background: #FFFFFF;
        }
        .syncxel-studio-scroll::-webkit-scrollbar-thumb {
          background: #0A0A0A;
          border-radius: 9999px;
        }
      `}</style>

      {/* ==================== FLOATING DYNAMIC ISLAND HEADER ==================== */}
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 w-full z-50 px-3 sm:px-6 transition-all duration-300 select-none ${
          scrolled ? "pt-3" : "pt-5"
        }`}>
        <nav
          aria-label="Primary Studio Navigation"
          className={`mx-auto transition-all duration-500 bg-[#0B0B0D]/92 backdrop-blur-2xl border border-white/[0.12] text-zinc-100 shadow-[0_16px_40px_rgba(0,0,0,0.55)] flex items-center justify-between gap-3 ${
            scrolled
              ? "max-w-4xl rounded-full px-3.5 sm:px-3 py-2"
              : "max-w-6xl rounded-2xl sm:rounded-full px-4 sm:px-6 py-3"
          }`}>
          {/* 1. Left: Kinetic Studio Monogram */}
          <a
            href={STUDIO_CONFIG.logoHref}
            onClick={(e) => handleAnchorClick(e, STUDIO_CONFIG.logoHref)}
            className="flex items-center gap-2.5 group rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 shrink-0">
            <div className="w-8 h-8 rounded-full bg-lime-300 text-zinc-950 flex items-center justify-center font-bold group-hover:rotate-90 transition-transform duration-300">
              <FiLayers className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-sm sm:text-base tracking-tight text-white">
                {STUDIO_CONFIG.name}
              </span>
              <span className="text-[10px] font-mono tracking-widest text-zinc-400">
                /{STUDIO_CONFIG.suffix}
              </span>
            </div>
          </a>

          {/* 2. Center: Kinetic Pill Navigation (Desktop) */}
          <div
            className="hidden md:flex items-center bg-white/[0.04] p-1 rounded-full border border-white/[0.07] relative"
            onMouseLeave={() => setHoveredIdx(null)}>
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="relative px-4 py-1.5 rounded-full text-xs font-medium text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300">
                {hoveredIdx === idx && (
                  <motion.div
                    layoutId="kinetic-studio-pill"
                    className="absolute inset-0 bg-white/[0.11] rounded-full border border-white/10"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                {item.count && (
                  <span
                    className={`relative z-10 text-[9px] font-mono px-1.5 py-0.2 rounded-full ${
                      item.count === "New"
                        ? "bg-lime-300 text-zinc-950 font-bold"
                        : "bg-white/10 text-zinc-300"
                    }`}>
                    {item.count}
                  </span>
                )}
              </a>
            ))}
          </div>

          {/* 3. Right: Availability Status Trigger, CTA & Drawer Button */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 relative">
            {/* Live Sprint Availability Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setStatusOpen((prev) => !prev)}
                aria-expanded={statusOpen}
                aria-label="Toggle studio availability details"
                className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.09] text-[11px] font-mono text-zinc-200 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-300 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-300" />
                </span>
                <span>{STUDIO_CONFIG.availabilityBadge}</span>
              </button>

              {/* Availability Popover Card */}
              <AnimatePresence>
                {statusOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 mt-3 w-72 rounded-2xl bg-[#111114] border border-white/15 p-4 shadow-2xl text-left z-50">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-lime-300">
                        <FiCalendar className="w-3 h-3" />
                        <span>Sprint Availability</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setStatusOpen(false)}
                        className="text-zinc-400 hover:text-white p-0.5 cursor-pointer">
                        <FiX className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h4 className="text-sm font-bold text-white mt-2">
                      {STUDIO_CONFIG.statusHeading}
                    </h4>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      {STUDIO_CONFIG.statusDescription}
                    </p>

                    <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                      <span className="flex items-center gap-1">
                        <FiClock className="w-3 h-3 text-lime-300" />
                        {STUDIO_CONFIG.locationTime}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Primary CTA Button */}
            <a
              href={STUDIO_CONFIG.ctaHref}
              onClick={(e) => handleAnchorClick(e, STUDIO_CONFIG.ctaHref)}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-lime-300 hover:bg-lime-200 text-zinc-950 font-semibold text-xs transition-all shadow-[0_0_20px_rgba(190,242,100,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <span>{STUDIO_CONFIG.ctaLabel}</span>
              <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            {/* Rotating Plus -> Close Menu Trigger */}
            <button
              type="button"
              onClick={() => {
                setDrawerOpen((prev) => !prev);
                setStatusOpen(false);
              }}
              aria-expanded={drawerOpen}
              aria-controls="kinetic-studio-drawer"
              aria-label={drawerOpen ? "Close studio menu" : "Open studio menu"}
              className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 flex items-center justify-center text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300">
              <motion.span
                animate={{ rotate: drawerOpen ? 45 : 0 }}
                transition={{ duration: 0.25 }}
                className="flex items-center justify-center">
                <FiPlus className="w-4 h-4" aria-hidden="true" />
              </motion.span>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* ==================== SLIDE-OVER STUDIO INDEX DRAWER ==================== */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm"
            />

            {/* Slide-Over Panel */}
            <motion.aside
              id="kinetic-studio-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Studio Navigation Index"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="syncxel-studio-scroll fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#0B0B0D] border-l border-white/15 p-6 sm:p-8 flex flex-col justify-between text-zinc-100 overflow-y-auto shadow-2xl">
              <div>
                {/* Drawer Header with working [ESC] button */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-lime-300">
                    Index // {STUDIO_CONFIG.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="text-[10px] font-mono uppercase px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.15] text-zinc-300 border border-white/10 transition-colors cursor-pointer">
                    [ESC]
                  </button>
                </div>

                {/* Primary Kinetic Links */}
                <nav aria-label="Drawer Links" className="mt-6 space-y-2">
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.06 + 0.08 }}
                      className="group flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] hover:bg-lime-300 hover:text-zinc-950 border border-white/[0.06] transition-all duration-200">
                      <div className="flex items-baseline gap-3">
                        <span className="text-[11px] font-mono text-zinc-500 group-hover:text-zinc-800">
                          {item.index}
                        </span>
                        <span className="text-2xl font-bold tracking-tight">
                          {item.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.count && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 group-hover:bg-zinc-950 group-hover:text-lime-300">
                            {item.count}
                          </span>
                        )}
                        <FiArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100" />
                      </div>
                    </motion.a>
                  ))}
                </nav>

                {/* Recent Case Studies Mini-Shelf */}
                <div className="mt-7 pt-6 border-t border-white/10">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-3">
                    Selected Drops
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {FEATURED_RELEASES.map((drop) => (
                      <a
                        key={drop.title}
                        href={drop.href}
                        onClick={(e) => handleAnchorClick(e, drop.href)}
                        className="p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] transition-colors">
                        <div className="text-[10px] font-mono text-lime-300">
                          {drop.year}
                        </div>
                        <div className="text-xs font-bold text-white mt-1">
                          {drop.title}
                        </div>
                        <div className="text-[11px] text-zinc-400 mt-0.5">
                          {drop.category}
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="pt-6 mt-6 border-t border-white/10 space-y-3">
                <a
                  href={STUDIO_CONFIG.ctaHref}
                  onClick={(e) => handleAnchorClick(e, STUDIO_CONFIG.ctaHref)}
                  className="w-full py-3.5 rounded-full bg-lime-300 hover:bg-lime-200 text-zinc-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors">
                  <span>{STUDIO_CONFIG.ctaLabel}</span>
                  <FiArrowUpRight className="w-4 h-4" />
                </a>

                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 pt-1">
                  <span className="flex items-center gap-1.5 text-lime-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime-300 animate-ping" />
                    {STUDIO_CONFIG.availabilityBadge}
                  </span>
                  <a
                    href={`mailto:${STUDIO_CONFIG.email}`}
                    className="hover:text-white transition-colors">
                    {STUDIO_CONFIG.email}
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
