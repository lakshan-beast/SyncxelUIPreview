// import React, { useState, useEffect, useRef } from "react";
// import {
//   FaCrown,
//   FaGem,
//   FaChevronRight,
//   FaCompass,
//   FaKey,
//   FaExternalLinkAlt,
// } from "react-icons/fa";

// export default function UltraLuxuryCarHero() {
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [isHovered, setIsHovered] = useState(false);
//   const heroRef = useRef(null);

//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       if (heroRef.current) {
//         const rect = heroRef.current.getBoundingClientRect();
//         setMousePosition({
//           x: e.clientX - rect.left,
//           y: e.clientY - rect.top,
//         });
//       }
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, []);

//   return (
//     <div
//       ref={heroRef}
//       className="relative min-h-screen w-full bg-[#08090C] text-[#E5E5E5] overflow-hidden font-sans selection:bg-[#C5A059]/30 selection:text-[#F3E5AB]">
//       {/* Subtle Warm Ambient Gold Spotlight */}
//       <div
//         className="pointer-events-none absolute -inset-px opacity-30 transition-opacity duration-500"
//         style={{
//           background: `radial-gradient(900px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(197, 160, 89, 0.1), transparent 65%)`,
//         }}
//       />

//       {/* Minimalist Fine Grid / Pinstripe Pattern */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

//       {/* Ultra-Luxury Header */}
//       <header className="relative z-50 flex items-center justify-between px-8 lg:px-24 py-8 border-b border-[#C5A059]/10 backdrop-blur-md">
//         <div className="flex items-center gap-3 group cursor-pointer">
//           <div className="relative flex items-center justify-center w-11 h-11 rounded-none border border-[#C5A059]/40 bg-gradient-to-br from-[#C5A059]/10 to-transparent group-hover:border-[#C5A059] transition-colors duration-500">
//             <FaCrown className="w-5 h-5 text-[#C5A059] transition-transform duration-500 group-hover:scale-110" />
//           </div>
//           <span className="text-2xl font-serif tracking-[0.3em] font-light bg-gradient-to-r from-white via-[#F3E5AB] to-[#C5A059] bg-clip-text text-transparent">
//             VANDERBILT
//           </span>
//         </div>

//         <nav className="hidden md:flex items-center gap-12 text-xs font-medium tracking-[0.25em] uppercase text-[#A3A3A3]">
//           <a
//             href="#atelier"
//             className="hover:text-[#C5A059] transition-colors duration-300">
//             Atelier
//           </a>
//           <a
//             href="#bespoke"
//             className="hover:text-[#C5A059] transition-colors duration-300">
//             Bespoke
//           </a>
//           <a
//             href="#heritage"
//             className="hover:text-[#C5A059] transition-colors duration-300">
//             Heritage
//           </a>
//           <a
//             href="#commission"
//             className="hover:text-[#C5A059] transition-colors duration-300">
//             Commission
//           </a>
//         </nav>

//         <div className="flex items-center gap-5">
//           <button className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-none text-xs font-medium tracking-[0.2em] uppercase bg-transparent hover:bg-[#C5A059]/10 text-[#E5E5E5] border border-[#C5A059]/30 transition-all duration-300">
//             <span>Configurator</span>
//             <FaCompass className="w-3.5 h-3.5 text-[#C5A059]" />
//           </button>
//           <button className="relative group px-7 py-2.5 rounded-none text-xs font-semibold tracking-[0.2em] uppercase overflow-hidden bg-[#C5A059] text-[#08090C] transition-all duration-300 hover:bg-[#F3E5AB] hover:shadow-[0_0_30px_rgba(197,160,89,0.3)]">
//             <span className="relative z-10 flex items-center gap-2 font-bold">
//               Inquire
//               <FaExternalLinkAlt className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//             </span>
//           </button>
//         </div>
//       </header>

//       {/* Hero Content Section */}
//       <main className="relative z-10 max-w-7xl mx-auto px-6 lg:px-24 pt-20 pb-32 flex flex-col items-center lg:items-start">
//         {/* Bespoke Series Badge */}
//         <div className="inline-flex items-center gap-3 px-5 py-2 rounded-none bg-[#12141A]/85 border border-[#C5A059]/30 backdrop-blur-xl mb-8 shadow-2xl">
//           <span className="relative flex h-2 w-2">
//             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A059] opacity-75"></span>
//             <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C5A059]"></span>
//           </span>
//           <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#F3E5AB]">
//             Coachbuilt Series 2026 — Allocation Open
//           </span>
//         </div>

//         {/* Main Headline & Description */}
//         <div className="grid lg:grid-cols-12 gap-12 items-center w-full">
//           <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
//             <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-light tracking-wide leading-[1.15] mb-6">
//               SILENT GRACE. <br />
//               <span className="bg-gradient-to-r from-[#F3E5AB] via-[#C5A059] to-[#9A7B38] bg-clip-text text-transparent italic font-normal">
//                 Uncompromising
//               </span>{" "}
//               <br />
//               CRAFT.
//             </h1>

//             <p className="text-[#A3A3A3] text-sm sm:text-base lg:text-lg max-w-xl font-light leading-relaxed mb-10 tracking-wide font-sans">
//               The absolute zenith of bespoke automotive artistry. Hand-hammered
//               aluminum coachwork, peerless artisanal leatherwork, and effortless
//               silent propulsion.
//             </p>

//             {/* Action Buttons */}
//             <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
//               <button
//                 onMouseEnter={() => setIsHovered(true)}
//                 onMouseLeave={() => setIsHovered(false)}
//                 className="w-full sm:w-auto group relative px-8 py-4 rounded-none font-medium text-xs tracking-[0.25em] uppercase bg-[#C5A059] text-[#08090C] transition-all duration-300 hover:bg-[#F3E5AB] hover:shadow-[0_0_40px_rgba(197,160,89,0.3)] flex items-center justify-center gap-3">
//                 <span>Reserve Commission</span>
//                 <FaChevronRight
//                   className={`w-3.5 h-3.5 transition-transform duration-300 ${isHovered ? "translate-x-1" : ""}`}
//                 />
//               </button>

//               <button className="w-full sm:w-auto px-8 py-4 rounded-none font-medium text-xs tracking-[0.25em] uppercase bg-[#12141A]/60 hover:bg-[#1A1D24] text-[#E5E5E5] border border-white/10 hover:border-[#C5A059]/40 transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-3 group">
//                 <div className="w-5 h-5 rounded-none bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059]">
//                   <FaKey className="w-2.5 h-2.5" />
//                 </div>
//                 <span>Private Viewing</span>
//               </button>
//             </div>
//           </div>

//           {/* Bespoke Vehicle Showcase Card */}
//           <div className="lg:col-span-5 relative flex justify-center items-center">
//             <div className="relative w-full max-w-md aspect-[4/5] rounded-none bg-gradient-to-b from-[#12141A] to-[#0A0B0E] border border-[#C5A059]/20 p-8 shadow-2xl backdrop-blur-2xl group overflow-hidden">
//               {/* Subtle corner luxury ornament */}
//               <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#C5A059]/15 to-transparent pointer-events-none" />

//               <div className="relative z-10 flex flex-col justify-between h-full">
//                 <div className="flex justify-between items-start">
//                   <div>
//                     <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#C5A059] block mb-1">
//                       Commission #001
//                     </span>
//                     <h3 className="text-xl font-serif tracking-wider text-white">
//                       THE GRAND COUPE
//                     </h3>
//                   </div>
//                   <div className="p-2.5 rounded-none bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059]">
//                     <FaGem className="w-4 h-4" />
//                   </div>
//                 </div>

//                 {/* Elegant Vehicle Silhouette / Placeholder representation */}
//                 <div className="my-6 relative flex items-center justify-center py-10 border-y border-white/5">
//                   <div className="absolute inset-0 flex items-center justify-center opacity-10 font-serif text-6xl tracking-widest text-[#C5A059]">
//                     V12
//                   </div>
//                   <div className="relative text-center">
//                     <span className="text-xs uppercase tracking-[0.3em] text-[#A3A3A3] block mb-2">
//                       Handcrafted Atelier
//                     </span>
//                     <span className="text-2xl font-serif text-[#F3E5AB] tracking-widest">
//                       BESPOKE SPECIFICATION
//                     </span>
//                   </div>
//                 </div>

//                 {/* Card Specs Footer */}
//                 <div className="grid grid-cols-2 gap-4 pt-2">
//                   <div>
//                     <span className="text-[10px] text-[#737373] tracking-widest uppercase block">
//                       Crafting Hours
//                     </span>
//                     <span className="text-sm font-serif font-light text-white">
//                       450 Hours
//                     </span>
//                   </div>
//                   <div>
//                     <span className="text-[10px] text-[#737373] tracking-widest uppercase block">
//                       Global Allocation
//                     </span>
//                     <span className="text-sm font-serif font-light text-[#C5A059]">
//                       25 Units Only
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Bespoke Ticker / Stats */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full mt-24 pt-12 border-t border-[#C5A059]/15">
//           {[
//             { label: "Hand-Stitched Leather", value: "100%" },
//             { label: "Bespoke Color Palette", value: "Unlimited" },
//             { label: "Acoustic Insulation", value: "Zero dB" },
//             { label: "Atelier Heritage", value: "1924" },
//           ].map((stat, index) => (
//             <div key={index} className="flex flex-col">
//               <span className="text-2xl sm:text-3xl font-serif font-light tracking-wide text-[#F3E5AB] mb-1">
//                 {stat.value}
//               </span>
//               <span className="text-xs uppercase tracking-[0.2em] text-[#737373] font-medium">
//                 {stat.label}
//               </span>
//             </div>
//           ))}
//         </div>
//       </main>
//     </div>
//   );
// }

// import React, { useState, useEffect, useRef } from "react";
// import {
//   FaBolt,
//   FaTachometerAlt,
//   FaShieldAlt,
//   FaPlay,
//   FaChevronRight,
//   FaCompass,
//   FaFire,
// } from "react-icons/fa";

// export default function CinematicSupercarHero() {
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [mode, setMode] = useState("track");
//   const heroRef = useRef(null);

//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       if (heroRef.current) {
//         const rect = heroRef.current.getBoundingClientRect();
//         setMousePosition({
//           x: e.clientX - rect.left,
//           y: e.clientY - rect.top,
//         });
//       }
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, []);

//   const modeData = {
//     gt: {
//       speed: "340 km/h",
//       power: "1,200 HP",
//       torque: "1,450 Nm",
//       accel: "2.4s",
//       desc: "Optimized for cross-continental luxury touring with active damping.",
//     },
//     track: {
//       speed: "390 km/h",
//       power: "1,650 HP",
//       torque: "1,780 Nm",
//       accel: "1.9s",
//       desc: "Unleashed downforce, aggressive aero-vectoring, and rigid suspension.",
//     },
//     vmax: {
//       speed: "445 km/h",
//       power: "2,020 HP",
//       torque: "2,100 Nm",
//       accel: "1.7s",
//       desc: "Low-drag monocoque configuration for absolute top-speed velocity.",
//     },
//   };

//   const current = modeData[mode];

//   return (
//     <div
//       ref={heroRef}
//       className="relative min-h-screen w-full bg-[#060709] text-white overflow-hidden font-sans selection:bg-rose-500/30 selection:text-rose-200 flex flex-col justify-between px-6 lg:px-20 py-10">
//       {/* Cinematic Ambient Glow */}
//       <div
//         className="pointer-events-none absolute -inset-px opacity-30 transition-opacity duration-500"
//         style={{
//           background: `radial-gradient(1000px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(244, 63, 94, 0.15), transparent 65%)`,
//         }}
//       />

//       {/* Carbon Grid Texture */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

//       {/* Top Floating Hero Badge (No Navbar) */}
//       <div className="relative z-20 flex items-center justify-between w-full max-w-7xl mx-auto">
//         <div className="flex items-center gap-3">
//           <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-rose-500/20 to-rose-900/10 border border-rose-500/40 flex items-center justify-center shadow-[0_0_20px_rgba(244,63,94,0.3)]">
//             <FaFire className="w-4 h-4 text-rose-500 animate-pulse" />
//           </div>
//           <span className="text-xs font-mono tracking-[0.3em] uppercase text-zinc-400">
//             PROJECT // VULCAN // 2026
//           </span>
//         </div>

//         <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/80 border border-white/10 backdrop-blur-md">
//           <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
//           <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-rose-400">
//             Prototype Aerodynamics Active
//           </span>
//         </div>
//       </div>

//       {/* Central Immersive Hero Section */}
//       <main className="relative z-20 max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-10 items-center my-auto py-12">
//         {/* Left: Aggressive Supercar Typography & Mode Selector */}
//         <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
//           <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter uppercase leading-[0.95] mb-6">
//             APEX <br />
//             <span className="bg-gradient-to-r from-rose-400 via-rose-500 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_0_50px_rgba(244,63,94,0.3)]">
//               PREDATOR
//             </span>
//           </h1>

//           <p className="text-zinc-400 text-sm sm:text-base max-w-xl font-normal leading-relaxed mb-8 tracking-wide">
//             {current.desc}
//           </p>

//           {/* Interactive Mode Selector (GT / Track / VMAX) */}
//           <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-zinc-900/90 border border-white/10 backdrop-blur-xl mb-8 w-full max-w-md">
//             {[
//               { id: "gt", label: "Grand Tourer" },
//               { id: "track", label: "Track Attack" },
//               { id: "vmax", label: "VMAX Aero" },
//             ].map((m) => (
//               <button
//                 key={m.id}
//                 onClick={() => setMode(m.id)}
//                 className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
//                   mode === m.id
//                     ? "bg-gradient-to-r from-rose-500 to-amber-500 text-zinc-950 shadow-[0_0_25px_rgba(244,63,94,0.4)]"
//                     : "text-zinc-400 hover:text-white"
//                 }`}>
//                 {m.label}
//               </button>
//             ))}
//           </div>

//           {/* Action Triggers */}
//           <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
//             <button className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-xs tracking-[0.2em] uppercase bg-gradient-to-r from-rose-500 to-amber-500 text-zinc-950 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(244,63,94,0.4)] flex items-center justify-center gap-3">
//               <span>Secure Allocation</span>
//               <FaChevronRight className="w-3.5 h-3.5" />
//             </button>

//             <button className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-xs tracking-[0.2em] uppercase bg-zinc-900/60 hover:bg-zinc-800 text-zinc-200 border border-white/10 hover:border-rose-500/40 transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-3 group">
//               <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-rose-500 group-hover:text-zinc-950 transition-colors">
//                 <FaPlay className="w-2.5 h-2.5 fill-current ml-0.5" />
//               </div>
//               <span>Soundtrack Teaser</span>
//             </button>
//           </div>
//         </div>

//         {/* Right: Cinematic Supercar Visual & Live Telemetry HUD */}
//         <div className="lg:col-span-5 relative flex flex-col items-center">
//           <div className="relative w-full aspect-[4/3] rounded-3xl bg-gradient-to-b from-zinc-900/90 to-zinc-950 border border-white/10 overflow-hidden shadow-2xl group flex items-center justify-center">
//             {/* Ambient Underglow */}
//             <div className="absolute inset-0 bg-gradient-to-t from-[#060709] via-transparent to-transparent z-10" />
//             <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-4/5 h-28 bg-rose-500/20 rounded-full blur-3xl pointer-events-none group-hover:bg-rose-500/35 transition-all duration-500" />

//             {/* High-End Supercar Image */}
//             <img
//               src="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=1200&auto=format&fit=crop"
//               alt="Supercar Cinematic View"
//               className="relative z-0 w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 opacity-90"
//             />

//             {/* Floating Live Telemetry Badge */}
//             <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-lg bg-black/70 border border-rose-500/30 backdrop-blur-md flex items-center gap-2">
//               <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
//               <span className="text-[10px] font-mono tracking-widest text-rose-400 uppercase">
//                 Telemetry Linked
//               </span>
//             </div>
//           </div>

//           {/* Dynamic Specs Bar */}
//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full mt-4">
//             {[
//               { label: "Top Speed", value: current.speed },
//               { label: "Max Power", value: current.power },
//               { label: "Torque", value: current.torque },
//               { label: "0-100 km/h", value: current.accel },
//             ].map((item, idx) => (
//               <div
//                 key={idx}
//                 className="p-3.5 rounded-2xl bg-zinc-900/80 border border-white/10 backdrop-blur-xl flex flex-col justify-between hover:border-rose-500/40 transition-all duration-300">
//                 <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-medium mb-1">
//                   {item.label}
//                 </span>
//                 <span className="text-base font-extrabold tracking-tight font-mono text-white">
//                   {item.value}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </main>

//       {/* Bottom Minimalist Footer bar inside Hero */}
//       <footer className="relative z-20 max-w-7xl mx-auto w-full pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 tracking-wider">
//         <span>HANDCRAFTED IN MODENA // CARBON MONOCOQUE CHASSIS</span>
//         <span className="font-mono mt-2 sm:mt-0">
//           ALLOCATION LIMIT: 30 VEHICLES WORLDWIDE
//         </span>
//       </footer>
//     </div>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — High-Converting Hero Sections Pack (Design 04: Hypercar)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Flagship automotive / hardware hero with interactive GT / Track / VMAX modes
 *   - Zero external image dependencies: bespoke reactive Wind-Tunnel Aero Stage
 *     with live airflow velocity streams, active downforce & redline RPM gauges
 *   - Zero-rerender GPU radial crimson spotlight & Framer Motion layoutId switcher
 *   - Working V12 Acoustic Telemetry teaser toggle & chassis allocation feedback
 *   - Standardized on react-icons with isolated top-level configuration block
 * ============================================================================
 */

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPlay,
  FiPause,
  FiChevronRight,
  FiCheck,
  FiActivity,
  FiWind,
  FiZap,
  FiVolume2,
} from "react-icons/fi";
import { FaFireFlameCurved } from "react-icons/fa6";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize chassis branding, drive modes & limits
// ============================================================================

const HERO_CONFIG = {
  projectCode: "PROJECT // VULCAN // 2026",
  statusBadge: "Active Aero Telemetry Linked",
  headlineLine1: "APEX",
  headlineAccent: "PREDATOR",
  primaryCtaText: "Secure Allocation",
  primaryCtaHref: "#reserve-chassis",
  secondaryCtaText: "Acoustic Teaser",
  footerLeft: "HANDCRAFTED IN MODENA // CARBON MONOCOQUE CHASSIS",
  footerRight: "ALLOCATION LIMIT: 30 VEHICLES WORLDWIDE",
};

const DRIVE_MODES = [
  {
    id: "gt",
    tabLabel: "Grand Tourer",
    speed: "340 km/h",
    power: "1,200 HP",
    torque: "1,450 Nm",
    accel: "2.4s",
    downforceKg: 420,
    downforcePercent: 54,
    rpmLabel: "7,200 RPM",
    streamDuration: 2.2,
    accentHex: "#fb7185",
    description:
      "Calibrated for cross-continental luxury touring with adaptive magnetorheological damping and whispered cabin acoustics.",
  },
  {
    id: "track",
    tabLabel: "Track Attack",
    speed: "390 km/h",
    power: "1,650 HP",
    torque: "1,780 Nm",
    accel: "1.9s",
    downforceKg: 890,
    downforcePercent: 94,
    rpmLabel: "9,400 RPM",
    streamDuration: 1.2,
    accentHex: "#f43f5e",
    description:
      "Unleashes maximum active rear-wing downforce, aggressive torque-vectoring, and razor-sharp carbon-ceramic braking.",
  },
  {
    id: "vmax",
    tabLabel: "VMAX Aero",
    speed: "445 km/h",
    power: "2,020 HP",
    torque: "2,100 Nm",
    accel: "1.7s",
    downforceKg: 610,
    downforcePercent: 72,
    rpmLabel: "10,200 RPM",
    streamDuration: 0.75,
    accentHex: "#f59e0b",
    description:
      "Low-drag DRS monocoque configuration flattening every aero flap for pure straight-line terminal velocity.",
  },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function CinematicSupercarHero() {
  const heroRef = useRef(null);
  const [activeModeId, setActiveModeId] = useState("track");
  const [allocationReserved, setAllocationReserved] = useState(false);
  const [acousticActive, setAcousticActive] = useState(false);

  const currentMode =
    DRIVE_MODES.find((m) => m.id === activeModeId) || DRIVE_MODES[1];

  // [HANDLER]: Zero-rerender pointer spotlight tracking via CSS custom properties
  const handlePointerMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty("--rose-x", `${e.clientX - rect.left}px`);
    heroRef.current.style.setProperty("--rose-y", `${e.clientY - rect.top}px`);
  };

  // [HANDLER]: Iframe-safe allocation reservation feedback
  const handleReserveAllocation = (e) => {
    if (HERO_CONFIG.primaryCtaHref.startsWith("#")) {
      e.preventDefault();
      setAllocationReserved(true);
      setTimeout(() => setAllocationReserved(false), 2600);

      const target = document.querySelector(HERO_CONFIG.primaryCtaHref);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const telemetryCards = [
    { label: "Top Speed", value: currentMode.speed },
    { label: "Max Power", value: currentMode.power },
    { label: "Peak Torque", value: currentMode.torque },
    { label: "0–100 km/h", value: currentMode.accel },
  ];

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      id="hypercar-hero"
      aria-labelledby="hypercar-hero-heading"
      className="relative min-h-screen w-full bg-[#060709] text-white overflow-hidden font-sans selection:bg-rose-500/30 selection:text-rose-200 flex flex-col justify-between px-5 sm:px-8 lg:px-16 py-10 sm:py-12 select-none">
      {/* Dynamic Cursor-Tracking Crimson Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-75 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(850px circle at var(--rose-x, 55%) var(--rose-y, 40%), rgba(244, 63, 94, 0.14), transparent 65%)",
        }}
      />

      {/* Carbon Hairline Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"
      />

      {/* ==================== 1. TOP FLOATING TELEMETRY HEADER ==================== */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-20 flex items-center justify-between gap-3 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500/20 to-rose-950/30 border border-rose-500/40 flex items-center justify-center shadow-[0_0_20px_rgba(244,63,94,0.25)]">
            <FaFireFlameCurved className="w-4 h-4 text-rose-500" />
          </div>
          <span className="text-[11px] sm:text-xs font-mono tracking-[0.26em] uppercase text-zinc-400">
            {HERO_CONFIG.projectCode}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/85 border border-white/10 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-rose-400">
            {HERO_CONFIG.statusBadge}
          </span>
        </div>
      </motion.div>

      {/* ==================== 2. CENTRAL 12-COLUMN CONFIGURATOR STAGE ==================== */}
      <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center my-auto py-12">
        {/* LEFT 7 COLUMNS: AGGRESSIVE TYPOGRAPHY & DRIVE MODE SWITCHER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <h1
            id="hypercar-hero-heading"
            className="text-5xl sm:text-7xl xl:text-[84px] font-extrabold tracking-tighter uppercase leading-[0.94] mb-6">
            {HERO_CONFIG.headlineLine1}
            <span className="block bg-gradient-to-r from-rose-400 via-rose-500 to-amber-400 bg-clip-text text-transparent drop-shadow-[0_0_45px_rgba(244,63,94,0.28)]">
              {HERO_CONFIG.headlineAccent}
            </span>
          </h1>

          {/* Mode-Reactive Engineering Description */}
          <div className="min-h-[54px] mb-7 max-w-xl">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentMode.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="text-zinc-400 text-sm sm:text-base font-normal leading-relaxed">
                {currentMode.description}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Interactive Drive Mode Selector (GT / Track / VMAX) */}
          <div
            role="tablist"
            aria-label="Select vehicle drive mode"
            className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-zinc-900/90 border border-white/10 backdrop-blur-xl mb-8 w-full max-w-md">
            {DRIVE_MODES.map((modeItem) => {
              const isSelected = activeModeId === modeItem.id;
              return (
                <button
                  key={modeItem.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveModeId(modeItem.id)}
                  className={`relative flex-1 py-2.5 px-2 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                    isSelected
                      ? "text-zinc-950"
                      : "text-zinc-400 hover:text-white"
                  }`}>
                  {isSelected && (
                    <motion.div
                      layoutId="hypercar-drive-mode-pill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-rose-500 to-amber-400 shadow-[0_0_24px_rgba(244,63,94,0.4)] -z-10"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                    />
                  )}
                  {modeItem.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Primary & Secondary Action Triggers */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <a
              href={HERO_CONFIG.primaryCtaHref}
              onClick={handleReserveAllocation}
              className={`w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-xs tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                allocationReserved
                  ? "bg-emerald-400 text-zinc-950"
                  : "bg-gradient-to-r from-rose-500 to-amber-500 text-zinc-950 hover:scale-[1.02] shadow-[0_0_35px_rgba(244,63,94,0.35)]"
              }`}>
              <span>
                {allocationReserved
                  ? "Chassis #07/30 Reserved ✓"
                  : HERO_CONFIG.primaryCtaText}
              </span>
              {allocationReserved ? (
                <FiCheck className="w-4 h-4" />
              ) : (
                <FiChevronRight className="w-4 h-4" />
              )}
            </a>

            <button
              type="button"
              aria-pressed={acousticActive}
              onClick={() => setAcousticActive((prev) => !prev)}
              className={`w-full sm:w-auto px-7 py-4 rounded-xl font-bold text-xs tracking-[0.2em] uppercase border transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-3 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                acousticActive
                  ? "bg-rose-500/15 border-rose-400 text-rose-200"
                  : "bg-zinc-900/70 hover:bg-zinc-800/90 text-zinc-200 border-white/10 hover:border-rose-500/40"
              }`}>
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                  acousticActive
                    ? "bg-rose-500 text-zinc-950"
                    : "bg-white/10 group-hover:bg-rose-500 group-hover:text-zinc-950"
                }`}>
                {acousticActive ? (
                  <FiPause className="w-2.5 h-2.5" />
                ) : (
                  <FiPlay className="w-2.5 h-2.5 fill-current ml-0.5" />
                )}
              </span>
              <span>
                {acousticActive
                  ? `V12 Live (${currentMode.rpmLabel})`
                  : HERO_CONFIG.secondaryCtaText}
              </span>
            </button>
          </div>

          {/* Expandable V12 Acoustic Telemetry Equalizer Bar */}
          <AnimatePresence>
            {acousticActive && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: "auto", marginTop: 18 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className="w-full max-w-md overflow-hidden">
                <div className="rounded-2xl bg-zinc-900/90 border border-rose-500/30 px-4 py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-rose-300">
                    <FiVolume2 className="w-4 h-4 text-rose-400 animate-pulse" />
                    <span>6.5L NA V12 • {currentMode.rpmLabel}</span>
                  </div>

                  {/* Animated Frequency Bars */}
                  <div aria-hidden="true" className="flex items-end gap-1 h-4">
                    {[55, 95, 70, 100, 60, 85, 45, 90, 75, 65].map(
                      (heightPct, idx) => (
                        <motion.span
                          key={idx}
                          animate={{
                            height: ["30%", `${heightPct}%`, "40%"],
                          }}
                          transition={{
                            duration: 0.45 + (idx % 3) * 0.12,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="w-1 rounded-full bg-gradient-to-t from-rose-500 to-amber-400"
                        />
                      ),
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* RIGHT 5 COLUMNS: WIND-TUNNEL AERO STAGE & LIVE TELEMETRY */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative flex flex-col items-center">
          {/* Bespoke Vector Wind-Tunnel Stage (Zero external image dependency) */}
          <div className="relative w-full rounded-3xl bg-gradient-to-b from-zinc-900/95 to-[#08090d] border border-white/10 p-6 sm:p-7 overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.85)]">
            {/* Mode-Reactive Underglow */}
            <div
              aria-hidden="true"
              className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-4/5 h-32 rounded-full blur-3xl pointer-events-none transition-colors duration-500 opacity-30"
              style={{ backgroundColor: currentMode.accentHex }}
            />

            {/* Top HUD Status Bar */}
            <div className="relative z-10 flex items-center justify-between gap-2 mb-5">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono text-zinc-400">
                <FiWind className="w-3.5 h-3.5 text-rose-400" />
                <span>CFD WIND TUNNEL • {currentMode.tabLabel}</span>
              </div>

              <span className="px-2.5 py-1 rounded-lg bg-black/60 border border-rose-500/30 text-[10px] font-mono tracking-widest text-rose-300 uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                <span>Live HUD</span>
              </span>
            </div>

            {/* Interactive SVG Wind-Tunnel Silhouette & Airflow Lines */}
            <div className="relative my-3 py-4 flex items-center justify-center overflow-hidden rounded-2xl bg-black/50 border border-white/[0.06]">
              {/* Animated Horizontal Airflow Streamlines */}
              <svg
                viewBox="0 0 420 150"
                className="w-full h-36 sm:h-40 overflow-visible"
                aria-label="Aerodynamic wind tunnel visualization">
                <defs>
                  <linearGradient
                    id="hypercar-body-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%">
                    <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.9" />
                    <stop offset="55%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.9" />
                  </linearGradient>
                </defs>

                {/* Wind Tunnel Streamlines */}
                {[
                  { d: "M 10 38 Q 160 22, 260 28 T 410 24", delay: 0 },
                  { d: "M 10 58 Q 145 36, 250 40 T 410 38", delay: 0.25 },
                  { d: "M 10 124 L 410 124", delay: 0.1 },
                ].map((stream, sIdx) => (
                  <motion.path
                    key={`${currentMode.id}-stream-${sIdx}`}
                    d={stream.d}
                    fill="none"
                    stroke={currentMode.accentHex}
                    strokeOpacity={sIdx === 2 ? "0.25" : "0.45"}
                    strokeWidth="1.5"
                    strokeDasharray="18 14"
                    animate={{ strokeDashoffset: [64, 0] }}
                    transition={{
                      duration: currentMode.streamDuration,
                      repeat: Infinity,
                      ease: "linear",
                      delay: stream.delay,
                    }}
                  />
                ))}

                {/* Sleek Monocoque Hypercar Profile Wireframe */}
                <path
                  d="M 48 106 L 62 92 C 92 84, 134 62, 185 56 C 232 52, 275 62, 318 76 L 366 72 L 374 82 L 358 90 L 368 106 L 322 106 A 24 24 0 0 0 274 106 L 146 106 A 24 24 0 0 0 98 106 Z"
                  fill="rgba(255,255,255,0.03)"
                  stroke="url(#hypercar-body-grad)"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />

                {/* Cockpit Canopy Glass Line */}
                <path
                  d="M 152 68 C 182 58, 224 58, 256 70 L 218 76 L 152 74 Z"
                  fill="rgba(244, 63, 94, 0.14)"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="1.2"
                />

                {/* Front & Rear Aero Wheels */}
                <circle
                  cx="122"
                  cy="106"
                  r="19"
                  fill="#090a0f"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <circle
                  cx="122"
                  cy="106"
                  r="9"
                  fill="none"
                  stroke={currentMode.accentHex}
                  strokeWidth="1.8"
                />

                <circle
                  cx="298"
                  cy="106"
                  r="20"
                  fill="#090a0f"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <circle
                  cx="298"
                  cy="106"
                  r="9.5"
                  fill="none"
                  stroke={currentMode.accentHex}
                  strokeWidth="1.8"
                />
              </svg>
            </div>

            {/* Active Downforce & Redline Telemetry Bar */}
            <div className="mt-4 pt-3 border-t border-white/[0.07] space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-zinc-400 flex items-center gap-1.5">
                  <FiZap className="w-3.5 h-3.5 text-amber-400" />
                  <span>Active Downforce Load</span>
                </span>
                <span className="text-white font-bold [font-variant-numeric:tabular-nums]">
                  {currentMode.downforceKg} kg • {currentMode.rpmLabel}
                </span>
              </div>

              <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{ width: `${currentMode.downforcePercent}%` }}
                  transition={{ type: "spring", stiffness: 280, damping: 28 }}
                  className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-400"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Dynamic Telemetry Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full mt-4">
            {telemetryCards.map((item) => (
              <div
                key={item.label}
                className="p-3.5 rounded-2xl bg-zinc-900/85 border border-white/10 backdrop-blur-xl flex flex-col justify-between hover:border-rose-500/40 transition-colors">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                  {item.label}
                </span>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={`${currentMode.id}-${item.label}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="text-sm sm:text-base font-extrabold tracking-tight font-mono text-white [font-variant-numeric:tabular-nums]">
                    {item.value}
                  </motion.span>
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ==================== 3. BOTTOM CHASSIS SPECIFICATION FOOTER ==================== */}
      <footer className="relative z-20 max-w-7xl mx-auto w-full pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-zinc-500 font-mono tracking-wider">
        <span>{HERO_CONFIG.footerLeft}</span>
        <span className="text-zinc-400">{HERO_CONFIG.footerRight}</span>
      </footer>
    </section>
  );
}
