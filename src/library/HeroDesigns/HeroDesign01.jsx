// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function App() {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [activeModal, setActiveModal] = useState(null);
//   const [selectedImage, setSelectedImage] = useState(null);

//   // Handle scroll detection for glassmorphism navbar intensity
//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 40) {
//         setIsScrolled(true);
//       } else {
//         setIsScrolled(false);
//       }
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const portfolios = [
//     {
//       title: "Ethereal Silhouettes",
//       category: "High Fashion",
//       image:
//         "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
//     },
//     {
//       title: "Monochrome Solitude",
//       category: "Architectural Noir",
//       image:
//         "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
//     },
//     {
//       title: "Ephemeral Velvet",
//       category: "Portraiture",
//       image:
//         "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop",
//     },
//     {
//       title: "Alpine Silence",
//       category: "Landscape Noir",
//       image:
//         "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop",
//     },
//   ];

//   return (
//     <div className="bg-[#080808] text-[#f5f5f5] font-sans antialiased selection:bg-[#d4af37] selection:text-black min-h-screen">
//       {}
//       <nav
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-5 flex items-center justify-between ${
//           isScrolled
//             ? "bg-black/70 backdrop-blur-xl border-b border-white/10 shadow-2xl py-4"
//             : "bg-gradient-to-b from-black/80 via-black/40 to-transparent"
//         }`}>
//         {/* Left: Brand Name */}
//         <a href="#" className="group flex items-center space-x-3">
//           <span className="font-serif tracking-[0.3em] text-lg md:text-xl font-medium text-white group-hover:text-[#d4af37] transition-colors duration-300">
//             AURA LENS
//           </span>
//           <span className="hidden sm:inline-block w-8 h-[1px] bg-[#d4af37]/60"></span>
//           <span className="hidden sm:inline-block text-[10px] tracking-[0.4em] uppercase text-neutral-400">
//             Atelier
//           </span>
//         </a>

//         {/* Center: Desktop Links */}
//         <div className="hidden md:flex items-center space-x-10">
//           {["Portfolio", "Galleries", "Journal", "Contact"].map((item, idx) => (
//             <a
//               key={idx}
//               href={`#${item.toLowerCase()}`}
//               className="text-xs tracking-[0.25em] uppercase text-neutral-300 hover:text-white transition-all duration-300 relative py-1 group">
//               {item}
//               <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#d4af37] transition-all duration-300 group-hover:w-full"></span>
//             </a>
//           ))}
//         </div>

//         {/* Right: CTA and Mobile Toggle */}
//         <div className="flex items-center space-x-6">
//           <button
//             onClick={() => setActiveModal("book")}
//             className="hidden lg:inline-flex items-center px-6 py-2.5 rounded-full border border-white/20 text-xs tracking-[0.2em] uppercase text-white hover:bg-white hover:text-black transition-all duration-500 backdrop-blur-sm">
//             Book Session
//           </button>

//           {/* Custom Camera Lens / X Morphing Button */}
//           <button
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             className="md:hidden relative w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white focus:outline-none hover:border-[#d4af37] transition-colors"
//             aria-label="Toggle Menu">
//             <svg
//               width="24"
//               height="24"
//               viewBox="0 0 24 24"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg">
//               {/* Outer Camera Ring */}
//               <motion.circle
//                 cx="12"
//                 cy="12"
//                 r="9"
//                 stroke="currentColor"
//                 strokeWidth="1.5"
//                 animate={{
//                   scale: mobileMenuOpen ? 0.9 : 1,
//                   opacity: mobileMenuOpen ? 0.4 : 1,
//                 }}
//                 transition={{ duration: 0.3 }}
//               />
//               {/* Lens Aperture Blade 1 -> Becomes X Line 1 */}
//               <motion.path
//                 d="M12 6V18"
//                 stroke="currentColor"
//                 strokeWidth="1.5"
//                 strokeLinecap="round"
//                 animate={{
//                   rotate: mobileMenuOpen ? 45 : 0,
//                   pathLength: mobileMenuOpen ? 1 : 0.8,
//                 }}
//                 style={{ originX: "12px", originY: "12px" }}
//                 transition={{ duration: 0.4, ease: "easeInOut" }}
//               />
//               {/* Lens Aperture Blade 2 -> Becomes X Line 2 */}
//               <motion.path
//                 d="M6 12H18"
//                 stroke="currentColor"
//                 strokeWidth="1.5"
//                 strokeLinecap="round"
//                 animate={{
//                   rotate: mobileMenuOpen ? -45 : 0,
//                   opacity: mobileMenuOpen ? 1 : 0.7,
//                 }}
//                 style={{ originX: "12px", originY: "12px" }}
//                 transition={{ duration: 0.4, ease: "easeInOut" }}
//               />
//               {/* Center Aperture Iris Dot */}
//               <motion.circle
//                 cx="12"
//                 cy="12"
//                 r="2"
//                 fill="#d4af37"
//                 animate={{ scale: mobileMenuOpen ? 0 : 1 }}
//                 transition={{ duration: 0.2 }}
//               />
//             </svg>
//           </button>
//         </div>
//       </nav>

//       {}
//       <AnimatePresence>
//         {mobileMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
//             className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col justify-center px-8 md:hidden pt-24 pb-12">
//             <div className="flex flex-col space-y-8 items-center text-center">
//               <span className="text-[10px] tracking-[0.5em] text-[#d4af37] uppercase">
//                 Navigation
//               </span>
//               {["Portfolio", "Galleries", "Journal", "Contact"].map(
//                 (item, idx) => (
//                   <motion.a
//                     key={idx}
//                     href={`#${item.toLowerCase()}`}
//                     onClick={() => setMobileMenuOpen(false)}
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: idx * 0.1 + 0.1 }}
//                     className="font-serif text-3xl tracking-[0.2em] text-white hover:text-[#d4af37] transition-colors">
//                     {item}
//                   </motion.a>
//                 ),
//               )}
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.5 }}
//                 className="pt-6 w-full max-w-xs">
//                 <button
//                   onClick={() => {
//                     setMobileMenuOpen(false);
//                     setActiveModal("book");
//                   }}
//                   className="w-full py-4 rounded-full bg-[#d4af37] text-black font-medium tracking-[0.25em] text-xs uppercase hover:bg-white transition-colors">
//                   Book Session
//                 </button>
//               </motion.div>
//             </div>
//             <div className="mt-auto text-center text-neutral-500 text-[10px] tracking-[0.3em]">
//               © 2026 AURA LENS ATELIER. PARIS / TOKYO / NEW YORK
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {}
//       <header className="relative h-screen w-full flex items-center justify-center overflow-hidden">
//         {/* Background Moody Image with Gradient Vignette */}
//         <div className="absolute inset-0 z-0">
//           <img
//             src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2000&auto=format&fit=crop"
//             alt="Cinematic Moody Photography"
//             className="w-full h-full object-cover object-center scale-105 animate-pulse duration-[10000ms]"
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/50 to-black/70"></div>
//           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/40 to-[#080808]"></div>
//         </div>

//         {/* Hero Content */}
//         <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-16">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1, delay: 0.2 }}>
//             <span className="inline-block py-1.5 px-5 rounded-full bg-white/5 border border-white/10 text-[10px] md:text-xs tracking-[0.4em] uppercase text-[#d4af37] mb-6 backdrop-blur-md">
//               Exhibition No. 04 / The Silent Realm
//             </span>
//           </motion.div>

//           <motion.h1
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1, delay: 0.4 }}
//             className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.15em] font-normal text-white uppercase leading-[1.1] mb-8">
//             Light &amp;{" "}
//             <span className="italic font-light text-neutral-400">Shadow</span>
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1, delay: 0.6 }}
//             className="text-neutral-400 text-sm md:text-base tracking-[0.2em] max-w-xl mx-auto font-light mb-12">
//             Capturing the unspoken poetry between moments, sculpted by
//             uncompromising contrast and cinematic atmosphere.
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1, delay: 0.8 }}
//             className="flex flex-col sm:flex-row items-center justify-center gap-5">
//             <a
//               href="#portfolio"
//               className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-medium text-xs tracking-[0.25em] uppercase hover:bg-[#d4af37] transition-all duration-300 shadow-2xl">
//               Explore Galleries
//             </a>
//             <button
//               onClick={() => setActiveModal("book")}
//               className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 text-white font-medium text-xs tracking-[0.25em] uppercase hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
//               Inquire Availability
//             </button>
//           </motion.div>
//         </div>

//         {/* Scroll Indicator */}
//         <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 hidden md:flex flex-col items-center space-y-2">
//           <span className="text-[9px] tracking-[0.4em] uppercase text-neutral-500">
//             Scroll
//           </span>
//           <div className="w-[1px] h-10 bg-gradient-to-b from-[#d4af37] to-transparent animate-bounce"></div>
//         </div>
//       </header>

//       {}
//       <section id="portfolio" className="py-28 px-6 md:px-12 max-w-7xl mx-auto">
//         <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8">
//           <div>
//             <span className="text-[10px] tracking-[0.4em] text-[#d4af37] uppercase block mb-3">
//               Selected Works
//             </span>
//             <h2 className="font-serif text-3xl md:text-5xl tracking-[0.1em] text-white">
//               Curated Series
//             </h2>
//           </div>
//           <p className="text-neutral-400 text-xs tracking-[0.15em] max-w-xs mt-4 md:mt-0 font-light">
//             Each frame is treated as an archival fine-art piece, printed on
//             Japanese handmade cotton rag.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
//           {portfolios.map((item, index) => (
//             <div
//               key={index}
//               onClick={() => setSelectedImage(item)}
//               className="group relative cursor-pointer overflow-hidden rounded-2xl bg-neutral-900 border border-white/5 aspect-[4/5]">
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

//               <div className="absolute bottom-0 left-0 right-0 p-8 flex justify-between items-end transform translate-y-2 group-hover:translate-y-0 transition-transform">
//                 <div>
//                   <span className="text-[10px] tracking-[0.3em] uppercase text-[#d4af37] block mb-2">
//                     {item.category}
//                   </span>
//                   <h3 className="font-serif text-2xl md:text-3xl tracking-[0.1em] text-white">
//                     {item.title}
//                   </h3>
//                 </div>
//                 <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
//                   <svg
//                     width="14"
//                     height="14"
//                     viewBox="0 0 14 14"
//                     fill="none"
//                     xmlns="http://www.w3.org/2000/svg">
//                     <path
//                       d="M1 13L13 1M13 1H3M13 1V11"
//                       stroke="currentColor"
//                       strokeWidth="1.5"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                   </svg>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {}
//       <section
//         id="journal"
//         className="py-24 bg-neutral-950 border-t border-white/5 px-6 md:px-12">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center max-w-2xl mx-auto mb-16">
//             <span className="text-[10px] tracking-[0.4em] text-[#d4af37] uppercase block mb-3">
//               The Journal
//             </span>
//             <h2 className="font-serif text-3xl md:text-4xl tracking-[0.1em] text-white">
//               Behind the Lens
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {[
//               {
//                 title: "The Aesthetics of Shadows in Tokyo",
//                 date: "October 2026",
//                 read: "4 min read",
//               },
//               {
//                 title: "Analog Grain in the Digital Epoch",
//                 date: "September 2026",
//                 read: "6 min read",
//               },
//               {
//                 title: "Styling High Fashion for Monochrome",
//                 date: "August 2026",
//                 read: "5 min read",
//               },
//             ].map((art, idx) => (
//               <div
//                 key={idx}
//                 className="group p-8 rounded-2xl bg-black/40 border border-white/10 hover:border-[#d4af37]/50 transition-all duration-300 flex flex-col justify-between">
//                 <div>
//                   <div className="flex justify-between items-center text-[10px] tracking-[0.2em] text-neutral-400 mb-4">
//                     <span>{art.date}</span>
//                     <span>{art.read}</span>
//                   </div>
//                   <h3 className="font-serif text-xl tracking-[0.05em] text-white group-hover:text-[#d4af37] transition-colors mb-4">
//                     {art.title}
//                   </h3>
//                   <p className="text-neutral-400 text-xs tracking-wider font-light leading-relaxed mb-6">
//                     Exploring the philosophical intersections of minimalist
//                     negative space and dramatic chiaroscuro lighting techniques.
//                   </p>
//                 </div>
//                 <a
//                   href="#read"
//                   className="inline-flex items-center text-xs tracking-[0.2em] uppercase text-white group-hover:text-[#d4af37] transition-colors">
//                   Read Article <span className="ml-2">→</span>
//                 </a>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {}
//       <footer
//         id="contact"
//         className="py-24 px-6 md:px-12 bg-black border-t border-white/10 text-center">
//         <div className="max-w-3xl mx-auto">
//           <span className="text-[10px] tracking-[0.4em] text-[#d4af37] uppercase block mb-4">
//             Inquiries &amp; Commissions
//           </span>
//           <h2 className="font-serif text-4xl md:text-6xl tracking-[0.1em] text-white mb-6">
//             Let's Create Together
//           </h2>
//           <p className="text-neutral-400 text-sm tracking-[0.2em] font-light mb-10 max-w-lg mx-auto">
//             Available worldwide for editorial commissions, private portraiture,
//             and gallery exhibitions.
//           </p>
//           <button
//             onClick={() => setActiveModal("book")}
//             className="px-10 py-4 rounded-full bg-[#d4af37] text-black font-medium text-xs tracking-[0.3em] uppercase hover:bg-white transition-colors shadow-2xl">
//             Initiate Consultation
//           </button>

//           <div className="mt-20 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs tracking-[0.2em] text-neutral-500">
//             <span>© 2026 AURA LENS ATELIER</span>
//             <div className="flex space-x-6 mt-4 sm:mt-0">
//               <a href="#" className="hover:text-white transition-colors">
//                 Instagram
//               </a>
//               <a href="#" className="hover:text-white transition-colors">
//                 Behance
//               </a>
//               <a href="#" className="hover:text-white transition-colors">
//                 Vogue Portfolio
//               </a>
//             </div>
//           </div>
//         </div>
//       </footer>

//       {}
//       <AnimatePresence>
//         {activeModal && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
//             <motion.div
//               initial={{ scale: 0.95, y: 20 }}
//               animate={{ scale: 1, y: 0 }}
//               exit={{ scale: 0.95, y: 20 }}
//               className="bg-neutral-950 border border-white/10 rounded-2xl p-8 max-w-lg w-full relative shadow-2xl">
//               <button
//                 onClick={() => setActiveModal(null)}
//                 className="absolute top-6 right-6 text-neutral-400 hover:text-white text-lg">
//                 ✕
//               </button>

//               <span className="text-[10px] tracking-[0.4em] text-[#d4af37] uppercase block mb-2">
//                 Private Atelier
//               </span>
//               <h3 className="font-serif text-2xl tracking-[0.1em] text-white mb-6">
//                 Book Session / Inquire
//               </h3>

//               <form
//                 onSubmit={(e) => {
//                   e.preventDefault();
//                   setActiveModal(null);
//                   alert(
//                     "Inquiry sent successfully. Our studio manager will contact you within 24 hours.",
//                   );
//                 }}
//                 className="space-y-4">
//                 <div>
//                   <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-2">
//                     Full Name
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#d4af37]"
//                     placeholder="e.g., Alistair Vance"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-2">
//                     Email Address
//                   </label>
//                   <input
//                     type="email"
//                     required
//                     className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#d4af37]"
//                     placeholder="alistair@example.com"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-2">
//                     Project Scope / Session Type
//                   </label>
//                   <select className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#d4af37]">
//                     <option>High Fashion Editorial</option>
//                     <option>Architectural Noir</option>
//                     <option>Private Portraiture</option>
//                     <option>Exhibition Commission</option>
//                   </select>
//                 </div>
//                 <button
//                   type="submit"
//                   className="w-full mt-4 py-4 rounded-xl bg-white text-black font-medium text-xs tracking-[0.25em] uppercase hover:bg-[#d4af37] transition-colors">
//                   Submit Inquiry
//                 </button>
//               </form>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {}
//       <AnimatePresence>
//         {selectedImage && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setSelectedImage(null)}
//             className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-6 cursor-zoom-out">
//             <div className="relative max-w-4xl max-h-[90vh]">
//               <img
//                 src={selectedImage.image}
//                 alt={selectedImage.title}
//                 className="rounded-xl max-h-[80vh] object-contain mx-auto shadow-2xl"
//               />
//               <div className="text-center mt-4">
//                 <span className="text-[10px] tracking-[0.3em] uppercase text-[#d4af37] block mb-1">
//                   {selectedImage.category}
//                 </span>
//                 <h4 className="font-serif text-xl text-white tracking-[0.1em]">
//                   {selectedImage.title}
//                 </h4>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — High-Converting Hero Sections Pack (Design 01: SaaS Stage)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Flagship Obsidian SaaS hero with announcement badge & gradient typography
 *   - Dual conversion actions: Primary CTA + one-click copyable CLI command pill
 *   - Interactive Live Product Workspace Mockup (switchable Telemetry, Edge Mesh,
 *     and Live Stream Logs tabs + interactive "Ship Release" deploy simulator)
 *   - Verified builder avatar stack & monochrome enterprise logo trust strip
 *   - Iframe-safe anchor handling, ARIA accessibility & top-level config block
 * ============================================================================
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowRight,
  FiTerminal,
  FiCheck,
  FiCopy,
  FiActivity,
  FiGlobe,
  FiCpu,
  FiZap,
  FiShield,
  FiLayers,
  FiPlay,
  FiRefreshCw,
  FiStar,
} from "react-icons/fi";
import { RiSparklingFill } from "react-icons/ri";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize badge, headline, CLI & mockup metrics
// ============================================================================

const HERO_CONFIG = {
  announcementBadge: "SyncXel v4.0",
  announcementText: "Autonomous Edge Runtime is now live",
  announcementHref: "#changelog",
  headlineLine1: "Ship production apps",
  headlineAccent: "at the speed of thought.",
  subtitle:
    "The zero-config React & edge infrastructure platform built for high-velocity teams. Deploy globally in seconds with sub-20ms latency and built-in observability.",
  primaryCtaText: "Start Building Free",
  primaryCtaHref: "#signup",
  cliCommand: "npx create-syncxel@latest",
  socialProofScore: "4.98 / 5",
  socialProofCaption: "from 1,400+ engineering teams",
};

const WORKSPACE_TABS = [
  { id: "telemetry", label: "Overview & Revenue", icon: FiActivity },
  { id: "edge", label: "Global Edge Mesh", icon: FiGlobe },
  { id: "logs", label: "Live Request Stream", icon: FiTerminal },
];

const EDGE_CLUSTERS = [
  {
    region: "US-East (Virginia)",
    latency: "12ms",
    load: 94,
    status: "Optimal",
  },
  {
    region: "EU-Central (Frankfurt)",
    latency: "18ms",
    load: 88,
    status: "Optimal",
  },
  {
    region: "AP-Northeast (Tokyo)",
    latency: "24ms",
    load: 82,
    status: "Optimal",
  },
  {
    region: "AP-South (Singapore)",
    latency: "21ms",
    load: 86,
    status: "Optimal",
  },
];

const STREAM_LOGS = [
  {
    time: "14:22:08.11",
    method: "POST",
    path: "/v1/checkout/session",
    status: "200 OK",
    ms: "11ms",
  },
  {
    time: "14:22:08.49",
    method: "GET",
    path: "/v1/workspace/telemetry",
    status: "200 OK",
    ms: "8ms",
  },
  {
    time: "14:22:09.02",
    method: "POST",
    path: "/v1/edge/invalidate",
    status: "202 ACC",
    ms: "14ms",
  },
  {
    time: "14:22:09.76",
    method: "GET",
    path: "/v1/auth/passkey/verify",
    status: "200 OK",
    ms: "9ms",
  },
];

const TRUSTED_BRANDS = [
  { name: "VERTEX", icon: FiLayers },
  { name: "NEXAFLOW", icon: FiZap },
  { name: "ORBIT", icon: FiGlobe },
  { name: "KINETIX", icon: FiCpu },
  { name: "AEGIS", icon: FiShield },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function HeroSaasCommandStage() {
  const [copiedCli, setCopiedCli] = useState(false);
  const [ctaTriggered, setCtaTriggered] = useState(false);
  const [activeTab, setActiveTab] = useState("telemetry");
  const [deploying, setDeploying] = useState(false);
  const [releaseVersion, setReleaseVersion] = useState("v4.2.8");

  // [HANDLER]: Copy CLI command to clipboard
  const handleCopyCli = () => {
    navigator.clipboard?.writeText(HERO_CONFIG.cliCommand);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  // [HANDLER]: Iframe-safe primary CTA click
  const handlePrimaryCta = (e) => {
    if (HERO_CONFIG.primaryCtaHref.startsWith("#")) {
      e.preventDefault();
      setCtaTriggered(true);
      setTimeout(() => setCtaTriggered(false), 2400);

      const target = document.querySelector(HERO_CONFIG.primaryCtaHref);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  };

  // [HANDLER]: Simulate live release deployment inside product mockup
  const handleSimulateRelease = () => {
    if (deploying) return;
    setDeploying(true);
    setTimeout(() => {
      setDeploying(false);
      setReleaseVersion((prev) => {
        const patch = Number(prev.split(".")[2] || 8) + 1;
        return `v4.2.${patch}`;
      });
    }, 950);
  };

  return (
    <section
      id="hero"
      aria-labelledby="saas-hero-heading"
      className="relative w-full bg-[#050508] pt-20 pb-20 sm:pt-28 sm:pb-28 px-4 sm:px-6 lg:px-8 text-white overflow-hidden font-sans select-none">
      {/* Architectural Grid & Radial Spotlight Glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_55%,transparent_100%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-gradient-to-r from-violet-600/25 via-fuchsia-500/15 to-cyan-500/20 blur-[140px] pointer-events-none rounded-full"
      />

      <div className="relative mx-auto max-w-6xl z-10">
        {/* ==================== 1. HERO COPY & CONVERSION CLUSTER ==================== */}
        <div className="mx-auto max-w-3xl text-center space-y-6">
          {/* Announcement Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex justify-center">
            <a
              href={HERO_CONFIG.announcementHref}
              onClick={(e) => {
                if (HERO_CONFIG.announcementHref.startsWith("#"))
                  e.preventDefault();
              }}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] hover:bg-white/[0.08] hover:border-violet-400/40 px-3.5 py-1.5 text-xs backdrop-blur-xl transition-all">
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-white">
                <RiSparklingFill className="w-2.5 h-2.5" />
                {HERO_CONFIG.announcementBadge}
              </span>
              <span className="text-zinc-300 font-medium">
                {HERO_CONFIG.announcementText}
              </span>
              <FiArrowRight className="w-3.5 h-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
            </a>
          </motion.div>

          {/* Monumental Display Headline */}
          <motion.h1
            id="saas-hero-heading"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-4xl sm:text-6xl lg:text-[66px] font-extrabold tracking-tight text-white leading-[1.05]">
            {HERO_CONFIG.headlineLine1}{" "}
            <span className="block bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              {HERO_CONFIG.headlineAccent}
            </span>
          </motion.h1>

          {/* Value Proposition Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mx-auto max-w-2xl text-sm sm:text-lg text-zinc-400 leading-relaxed font-normal">
            {HERO_CONFIG.subtitle}
          </motion.p>

          {/* Dual Action Row: Primary CTA + Copyable CLI Command */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={HERO_CONFIG.primaryCtaHref}
              onClick={handlePrimaryCta}
              className={`w-full sm:w-auto px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-wide inline-flex items-center justify-center gap-2 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                ctaTriggered
                  ? "bg-emerald-400 text-zinc-950"
                  : "bg-white hover:bg-zinc-200 text-zinc-950 shadow-[0_0_35px_rgba(255,255,255,0.22)]"
              }`}>
              <span>
                {ctaTriggered
                  ? "Workspace Ready ✓"
                  : HERO_CONFIG.primaryCtaText}
              </span>
              {!ctaTriggered && (
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              )}
            </a>

            {/* Copyable Terminal Command Pill */}
            <button
              type="button"
              onClick={handleCopyCli}
              aria-label="Copy CLI installation command"
              className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 hover:border-white/25 text-xs sm:text-sm font-mono text-zinc-300 inline-flex items-center justify-between sm:justify-center gap-3 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
              <span className="flex items-center gap-2">
                <FiTerminal className="w-4 h-4 text-violet-400 shrink-0" />
                <span>{HERO_CONFIG.cliCommand}</span>
              </span>
              <span className="pl-2 border-l border-white/10 text-zinc-400">
                {copiedCli ? (
                  <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <FiCopy className="w-3.5 h-3.5" />
                )}
              </span>
            </button>
          </motion.div>

          {/* Social Proof Avatar Stack & Rating */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="pt-3 flex flex-wrap items-center justify-center gap-3 text-xs text-zinc-400">
            <div className="flex -space-x-2">
              {[
                { initials: "SM", bg: "bg-violet-500 text-white" },
                { initials: "JC", bg: "bg-cyan-400 text-zinc-950" },
                { initials: "PS", bg: "bg-fuchsia-500 text-white" },
                { initials: "DR", bg: "bg-emerald-400 text-zinc-950" },
              ].map((user) => (
                <span
                  key={user.initials}
                  className={`w-7 h-7 rounded-full ${user.bg} text-[10px] font-extrabold flex items-center justify-center ring-2 ring-[#050508]`}>
                  {user.initials}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, idx) => (
                <FiStar
                  key={idx}
                  className="w-3.5 h-3.5 fill-amber-400"
                  aria-hidden="true"
                />
              ))}
            </div>

            <span>
              <strong className="text-white font-semibold">
                {HERO_CONFIG.socialProofScore}
              </strong>{" "}
              {HERO_CONFIG.socialProofCaption}
            </span>
          </motion.div>
        </div>

        {/* ==================== 2. INTERACTIVE PRODUCT WORKSPACE STAGE ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-16 relative">
          {/* Ambient Backlight Behind App Window */}
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-r from-violet-500/20 via-fuchsia-500/15 to-cyan-500/20 blur-2xl opacity-70 pointer-events-none"
          />

          {/* Glass Browser / App Frame */}
          <div className="relative rounded-[1.75rem] p-[1px] bg-gradient-to-b from-white/20 via-white/10 to-white/[0.03] shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
            <div className="rounded-[calc(1.75rem-1px)] bg-[#0a0b10]/95 backdrop-blur-2xl overflow-hidden">
              {/* App Window Top Chrome Bar */}
              <div className="px-4 sm:px-6 py-3.5 bg-white/[0.025] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                {/* Traffic Lights + Domain Slug */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="hidden sm:inline-block text-[11px] font-mono text-zinc-500 bg-black/40 border border-white/[0.06] px-3 py-1 rounded-lg">
                    console.syncxel.cloud / production
                  </span>
                </div>

                {/* Interactive Workspace View Tabs */}
                <div
                  role="tablist"
                  aria-label="Preview product workspace views"
                  className="flex items-center gap-1 bg-black/50 p-1 rounded-xl border border-white/[0.07]">
                  {WORKSPACE_TABS.map((tab) => {
                    const IconComponent = tab.icon;
                    const isSelected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative px-3 py-1.5 rounded-lg text-[11px] font-mono flex items-center gap-1.5 transition-colors cursor-pointer ${
                          isSelected
                            ? "text-white font-semibold"
                            : "text-zinc-400 hover:text-zinc-200"
                        }`}>
                        {isSelected && (
                          <motion.div
                            layoutId="hero-mockup-tab-pill"
                            className="absolute inset-0 bg-white/12 border border-white/15 rounded-lg -z-10"
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 30,
                            }}
                          />
                        )}
                        <IconComponent className="w-3 h-3 text-violet-400" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Release Trigger Button */}
                <button
                  type="button"
                  onClick={handleSimulateRelease}
                  disabled={deploying}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-500/15 hover:bg-violet-500/25 border border-violet-400/30 text-[11px] font-mono text-violet-200 transition-colors cursor-pointer">
                  {deploying ? (
                    <>
                      <FiRefreshCw className="w-3 h-3 animate-spin text-cyan-300" />
                      <span>Deploying...</span>
                    </>
                  ) : (
                    <>
                      <FiPlay className="w-3 h-3 text-emerald-400" />
                      <span>Ship {releaseVersion}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Dynamic App Workspace Body */}
              <div className="p-5 sm:p-8 min-h-[270px]">
                <AnimatePresence mode="wait">
                  {/* TAB 1: TELEMETRY & REVENUE */}
                  {activeTab === "telemetry" && (
                    <motion.div
                      key="tab-telemetry"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                          {
                            label: "Net Monthly Volume",
                            value: "$148,920",
                            delta: "+28.4% vs last mo",
                            accent: "text-emerald-400",
                          },
                          {
                            label: "Global P95 Latency",
                            value: "14.2 ms",
                            delta: "35 Edge PoPs Active",
                            accent: "text-cyan-400",
                          },
                          {
                            label: "Active Release",
                            value: releaseVersion,
                            delta: "99.99% Uptime SLA",
                            accent: "text-violet-400",
                          },
                        ].map((stat) => (
                          <div
                            key={stat.label}
                            className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4 sm:p-5">
                            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 block">
                              {stat.label}
                            </span>
                            <span className="text-2xl sm:text-3xl font-extrabold text-white mt-1 block [font-variant-numeric:tabular-nums]">
                              {stat.value}
                            </span>
                            <span
                              className={`text-xs font-mono mt-1 block ${stat.accent}`}>
                              {stat.delta}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Vector Throughput Wave Visualization */}
                      <div className="rounded-2xl bg-black/50 border border-white/[0.06] p-4 sm:p-5">
                        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-3">
                          <span>Realtime Edge Throughput (req/sec)</span>
                          <span className="text-emerald-400">● Healthy</span>
                        </div>
                        <svg
                          viewBox="0 0 600 90"
                          className="w-full h-20 overflow-visible">
                          <defs>
                            <linearGradient
                              id="hero-stage-area"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1">
                              <stop
                                offset="0%"
                                stopColor="#8b5cf6"
                                stopOpacity="0.35"
                              />
                              <stop
                                offset="100%"
                                stopColor="#8b5cf6"
                                stopOpacity="0"
                              />
                            </linearGradient>
                          </defs>
                          <path
                            d="M0 72 Q 75 62, 150 48 T 300 34 T 450 20 T 600 10 L 600 90 L 0 90 Z"
                            fill="url(#hero-stage-area)"
                          />
                          <motion.path
                            initial={{ pathLength: 0.2 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.9, ease: "easeOut" }}
                            d="M0 72 Q 75 62, 150 48 T 300 34 T 450 20 T 600 10"
                            fill="none"
                            stroke="#a78bfa"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 2: GLOBAL EDGE MESH */}
                  {activeTab === "edge" && (
                    <motion.div
                      key="tab-edge"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {EDGE_CLUSTERS.map((node) => (
                        <div
                          key={node.region}
                          className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4 space-y-3">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-white font-semibold">
                              {node.region}
                            </span>
                            <span className="text-emerald-400">
                              {node.latency} • {node.status}
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
                              style={{ width: `${node.load}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {/* TAB 3: LIVE REQUEST STREAM */}
                  {activeTab === "logs" && (
                    <motion.div
                      key="tab-logs"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="rounded-2xl bg-black/65 border border-white/[0.07] p-4 font-mono text-xs space-y-2.5 overflow-x-auto">
                      {STREAM_LOGS.map((log, lIdx) => (
                        <div
                          key={lIdx}
                          className="flex items-center justify-between gap-4 py-1.5 border-b border-white/[0.04] last:border-none whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <span className="text-zinc-500">{log.time}</span>
                            <span className="px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 text-[10px]">
                              {log.method}
                            </span>
                            <span className="text-zinc-200">{log.path}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-emerald-400">
                              {log.status}
                            </span>
                            <span className="text-zinc-500">{log.ms}</span>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ==================== 3. ENTERPRISE TRUST LOGO BAR ==================== */}
        <div className="mt-14 pt-8 border-t border-white/[0.06] text-center space-y-5">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-500">
            Powering next-generation product teams worldwide
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {TRUSTED_BRANDS.map((brand) => {
              const BrandIcon = brand.icon;
              return (
                <div
                  key={brand.name}
                  className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-200 transition-colors">
                  <BrandIcon className="w-4 h-4" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-mono font-bold tracking-widest">
                    {brand.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
