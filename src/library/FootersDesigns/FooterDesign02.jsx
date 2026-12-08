// import {
//   FaInstagram,
//   FaWhatsapp,
//   FaEnvelope,
//   FaArrowUp,
//   FaArrowUpRightFromSquare,
//   FaFacebookF,
//   FaYoutube,
//   FaRegCopyright,
//   FaTiktok,
// } from "react-icons/fa6";

// export default function Footer() {
//   const scrollTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <footer
//       id="contact"
//       className="w-full bg-slate-950 text-white pt-24 pb-10 px-6 md:px-16 border-t border-[#1a1a1a]">
//       <div className="max-w-7xl mx-auto">
//         {/* 1. Top Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-start">
//           {/* Left Column: Heading */}
//           <div className="lg:col-span-7 space-y-4">
//             <span className="text-xs uppercase tracking-[0.2em] text-neutral-400 font-semibold block mb-2">
//               CONTACT
//             </span>
//             <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter uppercase leading-[0.95]">
//               LET’S COLLABORATE. <br />
//               <span className="text-neutral-600">BOOK YOUR STORY.</span>
//             </h2>
//           </div>

//           {/* Right Column: Short About & WhatsApp Button */}
//           <div className="lg:col-span-5 bg-dark p-8 rounded-2xl border-2 border-neutral-700/90 shadow-sm space-y-6">
//             <h3 className="text-xs uppercase tracking-widest text-neutral-300 font-bold">
//               About The Studio
//             </h3>
//             <p className="text-neutral-400 text-sm leading-relaxed">
//               Capturing precious milestones, romantic stories, and golden
//               childhood memories. Based in Kandy, Sri Lanka — available
//               island-wide to freeze your special moments in time.
//             </p>

//             <div className="pt-2">
//               <a
//                 href="https://wa.me/number?text=Hi%20Lakshan%2C%20I%27d%20like%20to%20inquire%20about%20a%20photoshoot%21"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="w-full bg-white text-black font-semibold py-3.5 px-6 rounded-full hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 text-sm tracking-wide group">
//                 <span>START A CONVERSATION</span>
//                 <FaArrowUpRightFromSquare className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
//               </a>
//             </div>
//           </div>
//         </div>

//         {/* 2. Middle Bar: Social Media Links & Live Location */}
//         <div className="flex flex-wrap items-center justify-between gap-12 py-8 border-y border-neutral-900">
//           <div className="flex flex-wrap items-center gap-8 text-sm  text-neutral-400">
//             <a
//               href="https://instagram.com"
//               target="_blank"
//               rel="noreferrer"
//               className="hover:text-white transition-colors flex items-center gap-2 text-base"
//               title="Instagram">
//               <FaInstagram className="text-lg" />
//               <span className="text-xs uppercase tracking-wider hidden sm:inline">
//                 Instagram
//               </span>
//             </a>

//             <a
//               href="https://wa.me/"
//               target="_blank"
//               rel="noreferrer"
//               className="hover:text-white transition-colors flex items-center gap-2 text-base"
//               title="WhatsApp">
//               <FaWhatsapp className="text-lg" />
//               <span className="text-xs uppercase tracking-wider hidden sm:inline">
//                 WhatsApp
//               </span>
//             </a>

//             <a
//               href="https://facebook.com"
//               target="_blank"
//               rel="noreferrer"
//               className="hover:text-white transition-colors flex items-center gap-2 text-base"
//               title="Facebook">
//               <FaFacebookF className="text-base" />
//               <span className="text-xs uppercase tracking-wider hidden sm:inline">
//                 Facebook
//               </span>
//             </a>
//             <a
//               href="https://youtube.com"
//               target="_blank"
//               rel="noreferrer"
//               className="hover:text-white transition-colors flex items-center gap-2 text-base"
//               title="YouTube">
//               <FaYoutube className="text-lg" />
//               <span className="text-xs uppercase tracking-wider hidden sm:inline">
//                 YouTube
//               </span>
//             </a>

//             <a
//               href="mailto:example@mail.com"
//               className="hover:text-white transition-colors flex items-center gap-2 text-base"
//               title="Email">
//               <FaEnvelope className="text-base" />
//               <span className="text-xs uppercase tracking-wider hidden sm:inline">
//                 Email
//               </span>
//             </a>

//             <a
//               href="https://tiktok.com"
//               className="hover:text-white transition-colors flex items-center gap-2 text-base"
//               title="TikTok">
//               <FaTiktok className="text-base" />
//               <span className="text-xs uppercase tracking-wider hidden sm:inline">
//                 TikTok
//               </span>
//             </a>
//           </div>

//           {/* Location & Availability Badge */}
//           <div className="text-xs text-neutral-400 font-body font-semibold tracking-wider flex items-center gap-3">
//             <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
//             KANDY, Sri Lanka 🇱🇰 — Available for 2026
//           </div>
//         </div>

//         {/* 3. Bottom Bar */}
//         <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-neutral-500 font-sans border-t border-neutral-900">
//           {/* Left: Copyrights Info */}
//           <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1 text-center text-xs">
//             <span>Copyright</span>
//             <FaRegCopyright className="text-xs" />
//             <span>{new Date().getFullYear()}</span>
//             <span className="font-semibold text-neutral-300">
//               SyncXel Web Solutions.
//             </span>
//             <span className="hidden sm:inline">All rights reserved.</span>
//           </div>

//           {/* Right: Back to Top Button */}
//           <button
//             type="button"
//             onClick={scrollTop}
//             className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors group cursor-pointer"
//             aria-label="Back to top">
//             <span className="text-[10px] font-mono tracking-widest uppercase">
//               BACK TO TOP
//             </span>
//             <div className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 transition-colors group-hover:border-neutral-700">
//               <FaArrowUp className="text-xs transition-transform group-hover:-translate-y-0.5" />
//             </div>
//           </button>
//         </div>
//       </div>
//     </footer>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Supreme Footer Component Pack (Design 02: Bold Agency)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - High-impact oversized display typography paired with an elevated studio card
 *   - Primary conversation CTA + interactive one-click "Copy Email" micro-feedback
 *   - Responsive social link bar with live location & availability status pill
 *   - Smooth scroll-to-top button, Framer Motion viewport reveals & A11y focus rings
 * ============================================================================
 */

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
  FaArrowUp,
  FaArrowUpRightFromSquare,
  FaFacebookF,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa6";
import { FiCheck, FiCopy } from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize agency headline, contact & social links
// ============================================================================

const STUDIO_CONFIG = {
  eyebrow: "Contact",
  headlinePrimary: "LET’S COLLABORATE.",
  headlineMuted: "BOOK YOUR STORY.",
  cardTitle: "About The Studio",
  cardDescription:
    "Crafting bold brand identities, flagship digital products, and visual stories for ambitious founders worldwide. Available for select Q2/Q3 commissions.",
  primaryCtaLabel: "START A CONVERSATION",
  primaryCtaHref:
    "https://wa.me/15550192834?text=Hi%2C%20I%27d%20like%20to%20discuss%20a%20new%20project!",
  email: "hello@monolithstudio.co",
  locationStatus: "NEW YORK / REMOTE — Available for 2026",
  copyrightHolder: "Monolith Creative Studio",
};

const SOCIAL_LINKS = [
  { name: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { name: "WhatsApp", href: "https://wa.me/15550192834", icon: FaWhatsapp },
  { name: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { name: "YouTube", href: "https://youtube.com", icon: FaYoutube },
  { name: "TikTok", href: "https://tiktok.com", icon: FaTiktok },
  { name: "Email", href: `mailto:${STUDIO_CONFIG.email}`, icon: FaEnvelope },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function AgencyShowcaseFooter() {
  const [copied, setCopied] = useState(false);

  // [HANDLER]: Copy studio email to clipboard with temporary confirmation state
  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(STUDIO_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // [HANDLER]: Smooth scroll back to top
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="w-full bg-[#070709] text-white pt-20 sm:pt-24 pb-10 px-6 md:px-12 lg:px-16 border-t border-neutral-800/80 font-sans select-none">
      <div className="max-w-7xl mx-auto">
        {/* ==================== 1. TOP DISPLAY & STUDIO CARD ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-16 sm:mb-20 items-start">
          {/* Left Column: Oversized Display Headline (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-neutral-400 font-semibold block">
              {STUDIO_CONFIG.eyebrow}
            </span>
            <h2 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tighter uppercase leading-[0.95]">
              {STUDIO_CONFIG.headlinePrimary} <br />
              <span className="text-neutral-600">
                {STUDIO_CONFIG.headlineMuted}
              </span>
            </h2>
          </motion.div>

          {/* Right Column: Studio Summary & Interactive Action Buttons (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.55,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 bg-[#0d0d11] p-6 sm:p-8 rounded-2xl border border-neutral-800 shadow-[0_20px_50px_rgba(0,0,0,0.5)] space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-300 font-bold">
                {STUDIO_CONFIG.cardTitle}
              </h3>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Open Inquiries
              </span>
            </div>

            <p className="text-neutral-400 text-sm leading-relaxed">
              {STUDIO_CONFIG.cardDescription}
            </p>

            {/* Primary CTA + One-Click Copy Email */}
            <div className="pt-1 space-y-3">
              <a
                href={STUDIO_CONFIG.primaryCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-white text-neutral-950 font-bold py-3.5 px-6 rounded-full hover:bg-neutral-200 transition-all flex items-center justify-center gap-2.5 text-xs sm:text-sm tracking-wider group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
                <span>{STUDIO_CONFIG.primaryCtaLabel}</span>
                <FaArrowUpRightFromSquare
                  aria-hidden="true"
                  className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy studio email address"
                className="w-full py-2.5 px-5 rounded-full bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white text-xs font-mono flex items-center justify-center gap-2 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
                {copied ? (
                  <>
                    <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">
                      Copied: {STUDIO_CONFIG.email}
                    </span>
                  </>
                ) : (
                  <>
                    <FiCopy className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{STUDIO_CONFIG.email}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>

        {/* ==================== 2. MIDDLE BAR: SOCIALS & LIVE STATUS ==================== */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-7 border-y border-neutral-800/80">
          <nav
            aria-label="Social Media Links"
            className="flex flex-wrap items-center gap-x-7 gap-y-4 text-neutral-400">
            {SOCIAL_LINKS.map((social) => {
              const IconComponent = social.icon;
              const isExternal = social.href.startsWith("http");

              return (
                <a
                  key={social.name}
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={social.name}
                  title={social.name}
                  className="hover:text-white transition-colors flex items-center gap-2 group rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
                  <IconComponent className="text-base sm:text-lg group-hover:scale-110 transition-transform" />
                  <span className="text-xs uppercase tracking-wider hidden sm:inline">
                    {social.name}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Location & Live Availability Pill */}
          <div className="text-xs text-neutral-300 font-mono tracking-wider flex items-center gap-2.5">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>{STUDIO_CONFIG.locationStatus}</span>
          </div>
        </div>

        {/* ==================== 3. BOTTOM BAR: COPYRIGHT & BACK TO TOP ==================== */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-neutral-500">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-neutral-300">
              {STUDIO_CONFIG.copyrightHolder}.
            </span>{" "}
            All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleScrollTop}
            aria-label="Scroll back to top"
            className="flex items-center gap-2.5 text-neutral-400 hover:text-white transition-colors group cursor-pointer rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
            <span className="text-[10px] font-mono tracking-widest uppercase">
              Back to Top
            </span>
            <div className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 transition-colors group-hover:border-neutral-600 group-hover:bg-neutral-800">
              <FaArrowUp
                aria-hidden="true"
                className="text-xs transition-transform group-hover:-translate-y-0.5"
              />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
