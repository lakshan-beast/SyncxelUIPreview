// /**
//  * ============================================================================
//  * Syncxel Studio — Modern Navbar Component Pack (Design 01: Luxury Editorial)
//  * ============================================================================
//  * Dependencies : react, framer-motion, react-icons
//  * Install      : npm install framer-motion react-icons
//  * Features     :
//  *   - Adaptive glassmorphic header on scroll
//  *   - Shared-layout magnetic hover pill navigation
//  *   - Custom animated SVG aperture menu toggle
//  *   - Fullscreen circular clip-path immersive drawer
//  *   - Full keyboard accessibility (Escape key close, ARIA attributes, focus rings)
//  * ============================================================================
//  */

// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { FiArrowUpRight } from "react-icons/fi";

// // ============================================================================
// // [1] CONFIGURATION & DATA — Customize brand text, links, and contact details
// // ============================================================================

// const BRAND_CONFIG = {
//   name: "Aura Lens",
//   tagline: "Fine Art Studio",
//   logoHref: "#",
//   ctaText: "Inquire",
//   ctaHref: "#inquire",
//   drawerCtaText: "Book Private Session",
//   copyright: "Aura Lens Studio © 2026",
//   footerNote: "Designed for Luxury Collections",
// };

// const NAV_LINKS = [
//   { name: "Portfolios", href: "#portfolios", indexLabel: "01" },
//   { name: "Galleries", href: "#galleries", indexLabel: "02" },
//   { name: "Journal", href: "#journal", indexLabel: "03" },
//   { name: "Contact", href: "#contact", indexLabel: "04" },
// ];

// const INQUIRY_DETAILS = {
//   heading: "Global Inquiries",
//   description:
//     "Available for destination weddings, high-end editorial campaigns, and private gallery exhibitions worldwide.",
//   email: "concierge@auralens.com",
// };

// const SOCIAL_LINKS = [
//   { name: "Instagram", href: "#instagram" },
//   { name: "Behance", href: "#behance" },
//   { name: "Vogue Portfolio", href: "#vogue" },
// ];

// // ============================================================================
// // [2] COMPONENT LOGIC
// // ============================================================================

// export default function LuxuryNavbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [hoveredIndex, setHoveredIndex] = useState(null);

//   // [EFFECT]: Update glass blur & border intensity on page scroll
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 30);
//     };

//     handleScroll(); // Check initial scroll position on mount
//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // [EFFECT]: Lock body scroll when drawer is open + clean up on unmount
//   useEffect(() => {
//     if (isOpen) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "";
//     }

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [isOpen]);

//   // [EFFECT]: Close drawer when pressing the Escape key (Accessibility)
//   useEffect(() => {
//     const handleKeyDown = (event) => {
//       if (event.key === "Escape" && isOpen) {
//         setIsOpen(false);
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [isOpen]);

//   return (
//     <>
//       {/* ==================== TOP STICKY HEADER ==================== */}
//       <header
//         className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
//           scrolled
//             ? "bg-[#0a0a0a]/80 backdrop-blur-2xl border-b border-white/[0.08] py-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
//             : "bg-transparent py-7"
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
//           {/* Brand Identity */}
//           <a
//             href={BRAND_CONFIG.logoHref}
//             className="group flex items-center gap-4 text-white rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/80"
//           >
//             {/* [CUSTOMIZE]: Brand pulse emblem */}
//             <div className="relative w-9 h-9 rounded-full border border-white/20 flex items-center justify-center overflow-hidden bg-neutral-900/60 group-hover:border-amber-400/60 transition-colors duration-500">
//               <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping absolute" />
//               <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
//             </div>

//             <div className="flex flex-col">
//               <span className="font-serif text-base md:text-lg tracking-[0.35em] font-light uppercase text-neutral-100 group-hover:text-amber-200 transition-colors duration-300">
//                 {BRAND_CONFIG.name}
//               </span>
//               <span className="text-[9px] tracking-[0.4em] text-neutral-400 uppercase font-sans">
//                 {BRAND_CONFIG.tagline}
//               </span>
//             </div>
//           </a>

//           {/* Desktop Center Navigation with Magnetic Pill Hover */}
//           <nav
//             aria-label="Primary Navigation"
//             className="hidden md:flex items-center p-1.5 rounded-full bg-neutral-900/45 backdrop-blur-xl border border-white/[0.07] relative"
//             onMouseLeave={() => setHoveredIndex(null)}
//           >
//             {NAV_LINKS.map((link, index) => (
//               <a
//                 key={link.name}
//                 href={link.href}
//                 onMouseEnter={() => setHoveredIndex(index)}
//                 onFocus={() => setHoveredIndex(index)}
//                 className="relative px-6 py-2 text-[11px] uppercase tracking-[0.25em] text-neutral-300 hover:text-white rounded-full transition-colors duration-300 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/80"
//               >
//                 {/* [MOTION]: Shared layout pill animation */}
//                 {hoveredIndex === index && (
//                   <motion.div
//                     layoutId="luxury-navbar-pill"
//                     className="absolute inset-0 bg-white/10 rounded-full backdrop-blur-md border border-white/10 shadow-inner"
//                     transition={{ type: "spring", stiffness: 380, damping: 30 }}
//                   />
//                 )}
//                 <span className="relative z-10">{link.name}</span>
//               </a>
//             ))}
//           </nav>

//           {/* Right Actions: CTA Button & Aperture Menu Trigger */}
//           <div className="flex items-center gap-4">
//             <a
//               href={BRAND_CONFIG.ctaHref}
//               className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-neutral-950 font-sans text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-amber-100 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_25px_rgba(251,191,36,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
//             >
//               <span>{BRAND_CONFIG.ctaText}</span>
//               <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
//             </a>

//             {/* Custom Camera Aperture / Lens Toggle Button */}
//             <button
//               type="button"
//               onClick={() => setIsOpen((prev) => !prev)}
//               aria-expanded={isOpen}
//               aria-controls="luxury-immersive-drawer"
//               aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
//               className="relative w-12 h-12 flex items-center justify-center rounded-full border border-white/20 bg-neutral-900/80 text-white backdrop-blur-md group hover:border-amber-400/80 transition-all duration-500 shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
//             >
//               <svg
//                 className="w-5 h-5 text-neutral-200 group-hover:text-amber-300 transition-colors"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.5"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 aria-hidden="true"
//               >
//                 {/* Outer Aperture Ring */}
//                 <motion.circle
//                   cx="12"
//                   cy="12"
//                   r="9"
//                   animate={
//                     isOpen
//                       ? { scale: 0.85, opacity: 0.3 }
//                       : { scale: 1, opacity: 1 }
//                   }
//                   transition={{ duration: 0.4 }}
//                 />

//                 {/* Inner Iris Core */}
//                 <motion.circle
//                   cx="12"
//                   cy="12"
//                   r="3.5"
//                   animate={
//                     isOpen
//                       ? { scale: 0, opacity: 0 }
//                       : { scale: [1, 1.25, 1], opacity: 1 }
//                   }
//                   transition={{ duration: 0.4 }}
//                 />

//                 {/* Close Icon Diagonal 1 */}
//                 <motion.path
//                   d="M6 6L18 18"
//                   initial={false}
//                   animate={
//                     isOpen
//                       ? { pathLength: 1, opacity: 1 }
//                       : { pathLength: 0, opacity: 0 }
//                   }
//                   transition={{ duration: 0.3, delay: 0.1 }}
//                 />

//                 {/* Close Icon Diagonal 2 */}
//                 <motion.path
//                   d="M18 6L6 18"
//                   initial={false}
//                   animate={
//                     isOpen
//                       ? { pathLength: 1, opacity: 1 }
//                       : { pathLength: 0, opacity: 0 }
//                   }
//                   transition={{ duration: 0.3, delay: 0.15 }}
//                 />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* ==================== FULLSCREEN IMMERSIVE DRAWER ==================== */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             id="luxury-immersive-drawer"
//             role="dialog"
//             aria-modal="true"
//             aria-label="Fullscreen Navigation Menu"
//             initial={{ opacity: 0, clipPath: "circle(0% at 90% 8%)" }}
//             animate={{ opacity: 1, clipPath: "circle(150% at 90% 8%)" }}
//             exit={{ opacity: 0, clipPath: "circle(0% at 90% 8%)" }}
//             transition={{ duration: 0.7, ease: [0.77, 0, 0.175, 1] }}
//             className="fixed inset-0 z-40 bg-[#070707] flex flex-col justify-between px-8 md:px-20 py-24 md:py-28 overflow-y-auto"
//           >
//             {/* Ambient Glow Accent */}
//             <div
//               aria-hidden="true"
//               className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none"
//             />

//             {/* Drawer Top Meta Bar */}
//             <div className="flex items-center justify-between border-b border-white/10 pb-6 max-w-7xl mx-auto w-full">
//               <span className="text-[10px] tracking-[0.4em] text-neutral-400 uppercase font-sans">
//                 Navigation Index
//               </span>
//               <span className="text-[10px] tracking-[0.4em] text-amber-400 uppercase font-sans">
//                 [ {BRAND_CONFIG.copyright} ]
//               </span>
//             </div>

//             {/* Drawer Main Grid */}
//             <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 my-auto py-12">
//               {/* Left Column: Staggered Editorial Links */}
//               <nav
//                 aria-label="Drawer Navigation"
//                 className="flex flex-col space-y-6 md:space-y-8"
//               >
//                 {NAV_LINKS.map((link, index) => (
//                   <motion.a
//                     key={link.name}
//                     href={link.href}
//                     onClick={() => setIsOpen(false)}
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{
//                       delay: index * 0.1 + 0.2,
//                       duration: 0.5,
//                       ease: [0.22, 1, 0.36, 1],
//                     }}
//                     className="group flex items-baseline gap-6 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
//                   >
//                     <span className="text-xs font-mono text-amber-400/60 tracking-widest">
//                       {link.indexLabel}
//                     </span>
//                     <span className="font-serif text-4xl md:text-6xl lg:text-7xl font-light text-neutral-200 group-hover:text-white group-hover:translate-x-4 transition-all duration-500 tracking-wider">
//                       {link.name}
//                     </span>
//                   </motion.a>
//                 ))}
//               </nav>

//               {/* Right Column: Studio Concierge & Booking CTA */}
//               <motion.div
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: 0.45, duration: 0.6 }}
//                 className="flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-16 space-y-8"
//               >
//                 <div>
//                   <h4 className="text-[11px] uppercase tracking-[0.3em] text-amber-400 mb-4 font-sans">
//                     {INQUIRY_DETAILS.heading}
//                   </h4>
//                   <p className="text-neutral-400 font-serif text-lg md:text-xl leading-relaxed mb-6">
//                     {INQUIRY_DETAILS.description}
//                   </p>
//                   <a
//                     href={`mailto:${INQUIRY_DETAILS.email}`}
//                     className="text-white text-sm tracking-[0.2em] uppercase border-b border-white/30 pb-1 hover:border-amber-400 hover:text-amber-300 transition-colors inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
//                   >
//                     {INQUIRY_DETAILS.email}
//                   </a>
//                 </div>

//                 <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4">
//                   <a
//                     href={BRAND_CONFIG.ctaHref}
//                     onClick={() => setIsOpen(false)}
//                     className="px-8 py-4 rounded-full bg-amber-400 text-neutral-950 font-sans text-xs uppercase tracking-[0.25em] font-medium text-center hover:bg-amber-300 transition-all shadow-lg shadow-amber-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
//                   >
//                     {BRAND_CONFIG.drawerCtaText}
//                   </a>
//                 </div>
//               </motion.div>
//             </div>

//             {/* Drawer Footer */}
//             <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-6 text-[10px] tracking-[0.3em] text-neutral-400 uppercase">
//               <p>{BRAND_CONFIG.footerNote}</p>
//               <div className="flex gap-6 mt-4 sm:mt-0">
//                 {SOCIAL_LINKS.map((social) => (
//                   <a
//                     key={social.name}
//                     href={social.href}
//                     className="hover:text-white transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
//                   >
//                     {social.name}
//                   </a>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Modern Navbar Component Pack (Design 01: Luxury Editorial)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Adaptive glassmorphic header with smooth scroll detection
 *   - Shared-layout magnetic hover pill navigation
 *   - Custom animated SVG camera aperture menu toggle
 *   - Fullscreen circular clip-path drawer (100% mobile-optimized)
 *   - Iframe-safe anchor handling & custom 5px slim scrollbar
 * ============================================================================
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize brand identity, links & contact info
// ============================================================================

const BRAND_CONFIG = {
  name: "Aura Lens",
  tagline: "Fine Art Studio",
  logoHref: "#top",
  ctaText: "Inquire",
  ctaHref: "#inquire",
  drawerCtaText: "Book Private Session",
  copyright: "Aura Lens Studio © 2026",
  footerNote: "Designed for Luxury Collections",
};

const NAV_LINKS = [
  { name: "Portfolios", href: "#portfolios", indexLabel: "01" },
  { name: "Galleries", href: "#galleries", indexLabel: "02" },
  { name: "Journal", href: "#journal", indexLabel: "03" },
  { name: "Contact", href: "#contact", indexLabel: "04" },
];

const INQUIRY_DETAILS = {
  heading: "Global Inquiries",
  description:
    "Available for destination weddings, high-end editorial campaigns, and private gallery exhibitions worldwide.",
  email: "concierge@auralens.com",
};

const SOCIAL_LINKS = [
  { name: "Instagram", href: "#instagram" },
  { name: "Behance", href: "#behance" },
  { name: "Vogue Portfolio", href: "#vogue" },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function LuxuryNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // [EFFECT]: Track page scroll for glassmorphic header transition
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // [EFFECT]: Lock background scroll when fullscreen drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // [EFFECT]: Close drawer on Escape key press (Keyboard Accessibility)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // [HANDLER]: Safe anchor navigation (prevents iframe reload bugs in previews)
  const handleAnchorClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setIsOpen(false);

      if (href === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const targetElement = document.querySelector(href);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Scoped 5px Slim Scrollbar for Drawer & Component */}
      <style>{`
        .syncxel-luxury-scroll::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        .syncxel-luxury-scroll::-webkit-scrollbar-track {
          background: #0a0a0a;
        }
        .syncxel-luxury-scroll::-webkit-scrollbar-thumb {
          background: #27272a;
          border-radius: 9999px;
        }
        .syncxel-luxury-scroll::-webkit-scrollbar-thumb:hover {
          background: #fbbf24;
        }
      `}</style>

      {/* ==================== TOP STICKY HEADER ==================== */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0a0a0a]/85 backdrop-blur-2xl border-b border-white/[0.08] py-3.5 md:py-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
            : "bg-[#0a0a0a]/75 py-5 md:py-7"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex items-center justify-between gap-3">
          {/* Brand Identity */}
          <a
            href={BRAND_CONFIG.logoHref}
            onClick={(e) => handleAnchorClick(e, BRAND_CONFIG.logoHref)}
            className="group flex items-center gap-3 sm:gap-4 text-white rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/80 shrink-0">
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/20 flex items-center justify-center overflow-hidden bg-neutral-900/60 group-hover:border-amber-400/60 transition-colors duration-500">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping absolute" />
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            </div>

            <div className="flex flex-col">
              <span className="font-serif text-sm sm:text-base md:text-lg tracking-[0.25em] sm:tracking-[0.35em] font-light uppercase text-neutral-100 group-hover:text-amber-200 transition-colors duration-300">
                {BRAND_CONFIG.name}
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.28em] sm:tracking-[0.4em] text-neutral-400 uppercase font-sans">
                {BRAND_CONFIG.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Center Navigation with Magnetic Pill Hover */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center p-1.5 rounded-full bg-neutral-900/50 backdrop-blur-xl border border-white/[0.07] relative"
            onMouseLeave={() => setHoveredIndex(null)}>
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
                onMouseEnter={() => setHoveredIndex(index)}
                onFocus={() => setHoveredIndex(index)}
                className="relative px-5 xl:px-6 py-2 text-[11px] uppercase tracking-[0.22em] text-neutral-300 hover:text-white rounded-full transition-colors duration-300 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/80">
                {hoveredIndex === index && (
                  <motion.div
                    layoutId="luxury-navbar-pill"
                    className="absolute inset-0 bg-white/10 rounded-full backdrop-blur-md border border-white/10 shadow-inner"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            ))}
          </nav>

          {/* Right Actions: CTA & Aperture Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <a
              href={BRAND_CONFIG.ctaHref}
              onClick={(e) => handleAnchorClick(e, BRAND_CONFIG.ctaHref)}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-neutral-950 font-sans text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-amber-100 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_25px_rgba(251,191,36,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
              <span>{BRAND_CONFIG.ctaText}</span>
              <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            {/* Custom Camera Aperture Toggle Button */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="luxury-immersive-drawer"
              aria-label={
                isOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="relative w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-white/20 bg-neutral-900/85 text-white backdrop-blur-md group hover:border-amber-400/80 transition-all duration-500 shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
              <svg
                className="w-5 h-5 text-neutral-200 group-hover:text-amber-300 transition-colors"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true">
                <motion.circle
                  cx="12"
                  cy="12"
                  r="9"
                  animate={
                    isOpen
                      ? { scale: 0.85, opacity: 0.3 }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.4 }}
                />
                <motion.circle
                  cx="12"
                  cy="12"
                  r="3.5"
                  animate={
                    isOpen
                      ? { scale: 0, opacity: 0 }
                      : { scale: [1, 1.25, 1], opacity: 1 }
                  }
                  transition={{ duration: 0.4 }}
                />
                <motion.path
                  d="M6 6L18 18"
                  initial={false}
                  animate={
                    isOpen
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.3, delay: 0.1 }}
                />
                <motion.path
                  d="M18 6L6 18"
                  initial={false}
                  animate={
                    isOpen
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.3, delay: 0.15 }}
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ==================== FULLSCREEN IMMERSIVE DRAWER ==================== */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="luxury-immersive-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen Navigation Menu"
            initial={{ opacity: 0, clipPath: "circle(0% at 90% 8%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 90% 8%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 90% 8%)" }}
            transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
            className="syncxel-luxury-scroll fixed inset-0 z-40 bg-[#070707] flex flex-col justify-between px-5 sm:px-8 md:px-20 pt-24 pb-8 md:py-28 overflow-y-auto overflow-x-hidden">
            {/* Ambient Glow Accent */}
            <div
              aria-hidden="true"
              className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] h-[320px] sm:h-[600px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none"
            />

            {/* Drawer Top Meta Bar (Mobile Stacked -> Desktop Row) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4 sm:pb-6 max-w-7xl mx-auto w-full">
              <span className="text-[10px] tracking-[0.25em] sm:tracking-[0.4em] text-neutral-400 uppercase font-sans">
                Navigation Index
              </span>
              <span className="text-[10px] tracking-[0.2em] sm:tracking-[0.35em] text-amber-400 uppercase font-sans">
                [ {BRAND_CONFIG.copyright} ]
              </span>
            </div>

            {/* Drawer Main Grid */}
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 my-auto py-8 sm:py-12">
              {/* Left Column: Staggered Editorial Links */}
              <nav
                aria-label="Drawer Navigation"
                className="flex flex-col space-y-4 sm:space-y-6 md:space-y-8">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: index * 0.08 + 0.15,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex items-baseline gap-4 sm:gap-6 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                    <span className="text-[11px] sm:text-xs font-mono text-amber-400/70 tracking-widest shrink-0">
                      {link.indexLabel}
                    </span>
                    <span className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-neutral-200 group-hover:text-white group-hover:translate-x-3 transition-all duration-300 tracking-wide sm:tracking-wider">
                      {link.name}
                    </span>
                  </motion.a>
                ))}
              </nav>

              {/* Right Column: Studio Concierge & Booking CTA */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-12 lg:pl-16 space-y-6">
                <div>
                  <h4 className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-amber-400 mb-3 font-sans">
                    {INQUIRY_DETAILS.heading}
                  </h4>
                  <p className="text-neutral-400 font-serif text-base sm:text-lg md:text-xl leading-relaxed mb-5">
                    {INQUIRY_DETAILS.description}
                  </p>
                  <a
                    href={`mailto:${INQUIRY_DETAILS.email}`}
                    className="text-white text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase border-b border-white/30 pb-1 hover:border-amber-400 hover:text-amber-300 transition-colors inline-block break-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                    {INQUIRY_DETAILS.email}
                  </a>
                </div>

                <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row gap-4">
                  <a
                    href={BRAND_CONFIG.ctaHref}
                    onClick={(e) => handleAnchorClick(e, BRAND_CONFIG.ctaHref)}
                    className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-full bg-amber-400 text-neutral-950 font-sans text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] font-semibold text-center hover:bg-amber-300 transition-all shadow-lg shadow-amber-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                    {BRAND_CONFIG.drawerCtaText}
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Drawer Footer (Mobile Centered Stack -> Desktop Row) */}
            <div className="max-w-7xl mx-auto w-full flex flex-col-reverse sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-5 sm:pt-6 text-[10px] tracking-[0.18em] sm:tracking-[0.28em] text-neutral-400 uppercase text-center sm:text-left">
              <p>{BRAND_CONFIG.footerNote}</p>
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    onClick={(e) => handleAnchorClick(e, social.href)}
                    className="hover:text-white transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
