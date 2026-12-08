

/**
 * ============================================================================
 * Syncxel Studio — Supreme Footer Component Pack (Design 01: Luxury Editorial)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Editorial dark-mode split architecture with subtle ambient glow
 *   - Working newsletter subscription with validation, loading & success states
 *   - Clean navigation index, animated underline social links & Back-to-Top button
 *   - Iframe-safe anchor handling, ARIA live regions & keyboard focus rings
 * ============================================================================
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowRight,
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiAlertCircle,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize studio brand, links & newsletter text
// ============================================================================

const BRAND_CONFIG = {
  name: "Aether",
  accentDot: ".",
  tagline:
    "Crafting uncompromising digital experiences, minimalist interfaces, and high-performance engineering systems for visionary brands worldwide.",
  statusText: "Available for Q2 Commissions",
  copyrightHolder: "Aether Studio",
};

const QUICK_NAV_LINKS = [
  { name: "Selected Work", href: "#work" },
  { name: "Capabilities", href: "#services" },
  { name: "Studio", href: "#about" },
  { name: "Journal", href: "#journal" },
];

const SOCIAL_LINKS = [
  { name: "X / Twitter", href: "#twitter" },
  { name: "Instagram", href: "#instagram" },
  { name: "LinkedIn", href: "#linkedin" },
  { name: "GitHub", href: "#github" },
];

const LEGAL_LINKS = [
  { name: "Privacy Policy", href: "#privacy" },
  { name: "Terms of Service", href: "#terms" },
  { name: "Cookie Settings", href: "#cookies" },
];

const NEWSLETTER_CONFIG = {
  eyebrow: "[ Stay Updated ]",
  heading: "Subscribe to our dispatch",
  description:
    "Receive curated design engineering notes, case studies, and early releases. Zero spam.",
  placeholder: "Enter your email address",
  buttonText: "Join",
  successMessage: "You're on the list. Welcome to the inner circle.",
  errorMessage: "Please enter a valid email address.",
};

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function LuxuryFooter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // 'idle' | 'loading' | 'success' | 'error'

  // [HANDLER]: Newsletter form submission with email validation
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    // Simulate async API call (Replace with Resend / Mailchimp / ConvertKit API)
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 5000);
    }, 900);
  };

  // [HANDLER]: Iframe-safe anchor click handler (prevents preview reload loops)
  const handleAnchorClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      if (href === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  // [HANDLER]: Smooth scroll back to top of page
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#09090b] text-zinc-300 border-t border-zinc-800/70 overflow-hidden font-sans select-none">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[560px] h-[240px] bg-gradient-to-tr from-amber-500/[0.06] via-indigo-500/[0.04] to-transparent blur-[120px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 sm:pt-20 pb-10 relative z-10">
        {/* ==================== TOP SPLIT ARCHITECTURE ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-14 border-b border-zinc-800/80">
          {/* Left Column: Brand Identity, Quick Index & Socials (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Brand Logo + Live Commission Badge */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <a
                href="#top"
                onClick={(e) => handleAnchorClick(e, "#top")}
                className="inline-flex items-center space-x-3 group rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-400 flex items-center justify-center text-zinc-950 font-bold shadow-lg shadow-white/5 group-hover:rotate-12 transition-transform duration-300">
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                  </svg>
                </div>
                <span className="text-xl font-semibold tracking-wider text-white uppercase font-mono">
                  {BRAND_CONFIG.name}
                  <span className="text-amber-400">{BRAND_CONFIG.accentDot}</span>
                </span>
              </a>

              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{BRAND_CONFIG.statusText}</span>
              </span>
            </div>

            {/* Brand Manifesto */}
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-md font-light">
              {BRAND_CONFIG.tagline}
            </p>

            {/* Primary Navigation Index */}
            <nav
              aria-label="Footer Directory"
              className="pt-1 flex flex-wrap gap-x-6 gap-y-2 border-t border-zinc-800/60"
            >
              {QUICK_NAV_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className="text-sm text-zinc-300 hover:text-amber-300 transition-colors duration-200 py-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Social Links with Animated Amber Underline */}
            <div className="pt-1 flex flex-wrap gap-x-7 gap-y-3">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors duration-300 relative group py-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <span>{link.name}</span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="w-3 h-3 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-amber-400 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Newsletter Subscription (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-10 lg:border-l lg:border-zinc-800/80 space-y-5"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400/90 mb-2 block">
                {NEWSLETTER_CONFIG.eyebrow}
              </span>
              <h3 className="text-xl md:text-2xl font-light text-white tracking-tight">
                {NEWSLETTER_CONFIG.heading}
              </h3>
              <p className="text-zinc-400 text-sm mt-1.5 font-light leading-relaxed max-w-md">
                {NEWSLETTER_CONFIG.description}
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="max-w-md space-y-3"
            >
              <div
                className={`relative flex items-center bg-zinc-900/90 border rounded-2xl p-1.5 transition-all duration-300 shadow-2xl ${
                  status === "error"
                    ? "border-rose-500/60 ring-2 ring-rose-500/15"
                    : "border-zinc-800 focus-within:border-amber-400/60 focus-within:ring-2 focus-within:ring-amber-400/10"
                }`}
              >
                <label htmlFor="luxury-footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="luxury-footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder={NEWSLETTER_CONFIG.placeholder}
                  className="w-full bg-transparent px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
                />

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={status === "loading"}
                  type="submit"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-zinc-100 hover:bg-amber-300 text-zinc-950 text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors duration-200 disabled:opacity-50 shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  {status === "loading" ? (
                    <span
                      aria-label="Submitting"
                      className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin"
                    />
                  ) : (
                    <>
                      <span>{NEWSLETTER_CONFIG.buttonText}</span>
                      <FiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                  )}
                </motion.button>
              </div>

              {/* Safe In-Flow Status Feedback (Never clips on mobile) */}
              <div aria-live="polite" className="min-h-[22px]">
                <AnimatePresence mode="wait">
                  {status === "success" && (
                    <motion.p
                      key="success"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-center gap-2 text-emerald-400 text-xs font-mono"
                    >
                      <FiCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{NEWSLETTER_CONFIG.successMessage}</span>
                    </motion.p>
                  )}

                  {status === "error" && (
                    <motion.p
                      key="error"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-center gap-2 text-rose-400 text-xs font-mono"
                    >
                      <FiAlertCircle
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{NEWSLETTER_CONFIG.errorMessage}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>

        {/* ==================== BOTTOM LEGAL & BACK-TO-TOP BAR ==================== */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 font-light gap-4">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {BRAND_CONFIG.copyrightHolder}. All
            rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {LEGAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="hover:text-zinc-200 transition-colors duration-200 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                {item.name}
              </a>
            ))}

            {/* Back-to-Top Action */}
            <button
              type="button"
              onClick={handleScrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-amber-300 font-mono text-[11px] uppercase tracking-wider pl-3 border-l border-zinc-800 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <span>Top</span>
              <FiArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}