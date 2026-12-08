// import React from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import {
//   FaHeart,
//   FaRegCopyright,
//   FaCaretRight,
//   FaCoffee,
//   FaWhatsapp,
//   FaEnvelope,
// } from "react-icons/fa";
// import { IoMdMail } from "react-icons/io";
// import { SiGithub } from "react-icons/si";
// import { HiOutlineSparkles, HiOutlineArrowUpRight } from "react-icons/hi2";

// // --- Framer Motion Variants ---
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.15,
//       delayChildren: 0.1,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 30 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.8,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   },
// };

// export default function Footer() {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="relative bg-slate-950 pt-12 pb-6 px-4 sm:px-6 lg:px-8 border-t border-white/10 overflow-hidden rounded-t-3xl w-full text-slate-100">
//       <motion.div
//         className="max-w-7xl w-full mx-auto space-y-16 relative z-10"
//         variants={containerVariants}
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.1 }}>
//         {/* 1. TOP CTA BOX */}
//         <motion.div
//           variants={itemVariants}
//           className="relative rounded-3xl p-0.5 overflow-hidden group max-w-5xl mx-auto">
//           <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,#ffffff_0%,#475569_50%,#ffffff_100%)] opacity-20 animate-[spin_6s_linear_infinite] group-hover:opacity-75 transition-opacity" />

//           <div className="relative rounded-[calc(1.5rem-1px)] bg-slate-950/80 backdrop-blur-xl p-8 md:p-12 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 z-10">
//             <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-[100px] pointer-events-none" />
//             <div className="absolute -left-20 -top-20 w-60 h-60 bg-slate-500/10 rounded-full blur-[90px] pointer-events-none" />

//             <div className="space-y-3 max-w-xl text-center md:text-left z-10">
//               <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold shadow-xs">
//                 <HiOutlineSparkles className="w-5 h-5 animate-pulse text-white" />
//                 <span>Let's Build Something Great</span>
//               </div>

//               <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
//                 Ready to elevate your{" "}
//                 <span className="bg-gradient-to-r from-white via-slate-300 to-slate-500 bg-clip-text text-transparent">
//                   digital experience?
//                 </span>
//               </h2>

//               <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-baloo">
//                 Explore our production-ready UI components or hire us to build
//                 your custom web product with precision.
//               </p>
//             </div>

//             <div className="flex flex-col sm:flex-row md:flex-col items-center gap-3 w-full md:w-auto z-10 font-baloo">
//               <a
//                 href="#hire"
//                 className="w-full sm:w-auto text-center px-6 py-3.5 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-bold text-sm transition-all shadow-md hover:scale-[1.02] flex items-center justify-center space-x-2 group/btn active:scale-95">
//                 <span>Start a Project</span>
//                 <HiOutlineArrowUpRight className="w-5 h-5 ml-2 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
//               </a>

//               <a
//                 href="https://buymeacoffee.com/lakshansandeepa"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="w-full sm:w-auto md:w-full text-center px-5 py-3.5 rounded-xl bg-[#FFDD00] hover:bg-amber-400 text-amber-950 font-bold text-sm transition-all shadow-md hover:scale-[1.02] flex items-center justify-center space-x-2 active:scale-95">
//                 <FaCoffee className="w-5 h-5 text-amber-950" />
//                 <span>Buy Me a Coffee</span>
//               </a>
//             </div>
//           </div>
//         </motion.div>

//         {/* 2. MAIN FOOTER GRID (Brand Info + Link Columns) */}
//         <motion.div
//           variants={itemVariants}
//           className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-6">
//           {/* Brand Column */}
//           <div className="lg:col-span-5 space-y-4">
//             <Link
//               to="/"
//               className="flex items-center space-x-3 cursor-pointer group w-fit">
//               <div className="flex flex-col">
//                 <div className="flex items-center">
//                   <span className="text-2xl md:text-3xl font-black font-baloo uppercase text-white leading-none">
//                     Sync
//                   </span>
//                   <span className="text-2xl md:text-3xl font-black font-baloo uppercase bg-white text-slate-950 px-2 ml-1 rounded-md border border-white/20 shadow-xs leading-none">
//                     Xel
//                   </span>
//                 </div>
//                 <span className="text-[10px] font-baloo tracking-widest text-slate-400 uppercase mt-0.5">
//                   UI MATRIX V2.0
//                 </span>
//               </div>

//               <span className="px-2.5 py-0.5 text-[9px] font-extrabold text-white bg-white/10 border border-white/20 rounded-full tracking-wider uppercase">
//                 Beta
//               </span>
//             </Link>

//             <p className="text-xs sm:text-sm text-slate-400 max-w-lg leading-tight font-baloo">
//               Crafting production-ready UI components, design systems, and
//               custom web applications for developers and startups globally.
//             </p>

//             {/* Social Icons */}
//             <div className="flex items-center space-x-2 pt-2">
//               <a
//                 href="mailto:syncxelofficial@gmail.com"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all shadow-xs"
//                 title="Email">
//                 <FaEnvelope className="w-5 h-5" />
//               </a>
//               <a
//                 href="https://github.com/lakshan-beast/SyncXel"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all shadow-xs"
//                 title="GitHub Profile">
//                 <SiGithub className="w-5 h-5" />
//               </a>
//               <a
//                 href="https://wa.me/+94707046840"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all shadow-xs"
//                 title="Whatsapp Business Chat">
//                 <FaWhatsapp className="w-5 h-5" />
//               </a>
//             </div>
//           </div>
//         </motion.div>

//         <motion.div>
//           {/* Links Columns Grid */}
//           <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 font-baloo px-6">
//             {/* 1. Agency & Services */}
//             <div className="flex flex-col space-y-5">
//               <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white font-mono">
//                 agency
//               </h4>
//               <ul className="space-y-1 pl-1 text-xs sm:text-sm text-slate-400 flex flex-col">
//                 <li>
//                   <a
//                     href="/#features"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Platform Features
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="/#services"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Custom Web Apps
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="/#how-it-works"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Our Workflow
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="/#team"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Hire Engineers
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="/#contact-section"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Contact Us
//                   </a>
//                 </li>
//               </ul>
//             </div>

//             {/* 2. Governance & Legal */}
//             <div className="flex flex-col space-y-5">
//               <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white font-mono">
//                 governance
//               </h4>
//               <ul className="space-y-1 pl-1 text-xs sm:text-sm text-slate-400 flex flex-col">
//                 <li>
//                   <Link
//                     to="/components"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     UI Matrix Core
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/docs"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Documentation
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/legal"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Privacy & Terms
//                   </Link>
//                 </li>
//                 <li>
//                   <a
//                     href="https://github.com/lakshan-beast/SyncXel"
//                     target="_blank"
//                     rel="noreferrer"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Open Source Hub
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="/#faq"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     FAQ / Help
//                   </a>
//                 </li>
//               </ul>
//             </div>

//             {/* 3. Tech Stack & Resources (External Links) */}
//             <div className="flex flex-col space-y-5">
//               <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white font-mono">
//                 tech stack
//               </h4>
//               <ul className="space-y-1 pl-1 text-xs sm:text-sm text-slate-400 flex flex-col">
//                 <li>
//                   <a
//                     href="https://react.dev"
//                     target="_blank"
//                     rel="noreferrer"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     React.js Docs
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="https://tailwindcss.com"
//                     target="_blank"
//                     rel="noreferrer"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Tailwind CSS
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="https://www.framer.com/motion/"
//                     target="_blank"
//                     rel="noreferrer"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Framer Motion
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="https://vite.dev"
//                     target="_blank"
//                     rel="noreferrer"
//                     className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Vite Engine
//                   </a>
//                 </li>
//                 <a
//                   href="https://vercel.com"
//                   target="_blank"
//                   rel="noreferrer"
//                   className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                   <FaCaretRight className="text-slate-500 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                   Vercel Cloud
//                 </a>
//               </ul>
//             </div>
//           </div>
//         </motion.div>

//         {/* 3. BOTTOM COPYRIGHT BAR */}
//         <motion.div
//           variants={itemVariants}
//           className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4 font-baloo">
//           <p className="flex items-center flex-wrap justify-center gap-1 text-center">
//             <span>Copyright</span>
//             <FaRegCopyright className="w-3 h-3 inline mx-0.5" />
//             <span>{currentYear}</span>
//             <span className="font-semibold text-white">
//               SyncXel Web Solutions.
//             </span>
//             <span>All rights reserved.</span>
//           </p>

//           <div className="flex items-center gap-4">
//             <Link to="/legal" className="hover:text-white transition-colors">
//               Privacy & Terms
//             </Link>
//             <span className="text-slate-600">•</span>
//             <a
//               href="mailto:syncxelofficial@gmail.com"
//               className="hover:text-white flex items-center gap-1.5 transition-colors">
//               <IoMdMail className="w-3.5 h-3.5" />
//               <span>syncxelofficial@gmail.com</span>
//             </a>
//           </div>

//           {/* Sri Lanka Flag Badge */}
//           <div className="flex items-center space-x-1.5 bg-slate-900 px-3.5 py-1.5 rounded-full border border-white/10 text-slate-300">
//             <span>Handcrafted with</span>
//             <FaHeart className="w-3 h-3 text-slate-400 inline" />
//             <span>in</span>
//             <span className="inline-flex items-center gap-1.5 font-semibold text-white">
//               <img
//                 src="https://flagcdn.com/24x18/lk.png"
//                 alt="Sri Lanka Flag"
//                 className="w-4 h-3 object-cover rounded-xs shadow-xs"
//               />
//               <span>Sri Lanka</span>
//             </span>
//           </div>
//         </motion.div>
//       </motion.div>

//       {/* Giant Typography at Bottom
//       {/* Giant Typography at Bottom (Clean name with top-to-bottom fade) */}
//       <div
//         className="w-full text-center font-baloo font-[950] text-[15vw] leading-none mt-5 pointer-events-none relative -bottom-4 lg:-bottom-8 z-10 uppercase tracking-tighter select-none"
//         style={{
//           backgroundImage: `
//       linear-gradient(to bottom, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.01) 80%)
//     `,
//           WebkitBackgroundClip: "text",
//           WebkitTextFillColor: "transparent",
//         }}>
//         Sync
//         <span className="ml-4 lg:ml-12 tracking-wide">Xel.</span>
//       </div>
//     </footer>
//   );
// }

// import React from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import {
//   FaHeart,
//   FaRegCopyright,
//   FaCaretRight,
//   FaCoffee,
//   FaWhatsapp,
//   FaEnvelope,
// } from "react-icons/fa";
// import { IoMdMail } from "react-icons/io";
// import { SiGithub } from "react-icons/si";
// import { HiOutlineSparkles, HiOutlineArrowUpRight } from "react-icons/hi2";

// // --- Framer Motion Variants ---
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.15,
//       delayChildren: 0.1,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 30 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.8,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   },
// };

// export default function Footer() {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="relative bg-slate-950 pt-16 pb-8 px-4 sm:px-6 lg:px-8 border-t border-white/10 overflow-hidden rounded-t-3xl w-full text-slate-100 font-baloo">
//       <motion.div
//         className="max-w-7xl w-full mx-auto space-y-16 relative z-10"
//         variants={containerVariants}
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.1 }}>

//         {/* 1. TOP CTA BOX */}
//         <motion.div
//           variants={itemVariants}
//           className="relative rounded-3xl p-0.5 overflow-hidden group max-w-5xl mx-auto">
//           <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,#ffffff_0%,#475569_50%,#ffffff_100%)] opacity-20 animate-[spin_6s_linear_infinite] group-hover:opacity-75 transition-opacity" />

//           <div className="relative rounded-[calc(1.5rem-1px)] bg-slate-950/85 backdrop-blur-xl p-8 md:p-12 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 z-10">
//             <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-[100px] pointer-events-none" />
//             <div className="absolute -left-20 -top-20 w-60 h-60 bg-slate-500/10 rounded-full blur-[90px] pointer-events-none" />

//             <div className="space-y-3 max-w-xl text-center md:text-left z-10">
//               <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold shadow-xs">
//                 <HiOutlineSparkles className="w-4 h-4 animate-pulse text-white" />
//                 <span>Let's Build Something Great</span>
//               </div>

//               <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
//                 Ready to elevate your{" "}
//                 <span className="bg-gradient-to-r from-white via-slate-300 to-slate-500 bg-clip-text text-transparent">
//                   digital experience?
//                 </span>
//               </h2>

//               <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
//                 Explore our production-ready UI components or hire us to build
//                 your custom web product with precision.
//               </p>
//             </div>

//             <div className="flex flex-col sm:flex-row md:flex-col items-center gap-3 w-full md:w-auto z-10">
//               <a
//                 href="#hire"
//                 className="w-full sm:w-auto text-center px-6 py-3.5 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-bold text-sm transition-all shadow-md hover:scale-[1.02] flex items-center justify-center space-x-2 group/btn active:scale-95">
//                 <span>Start a Project</span>
//                 <HiOutlineArrowUpRight className="w-4 h-4 ml-1.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
//               </a>

//               <a
//                 href="https://buymeacoffee.com/lakshansandeepa"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="w-full sm:w-auto md:w-full text-center px-5 py-3.5 rounded-xl bg-[#FFDD00] hover:bg-amber-400 text-amber-950 font-bold text-sm transition-all shadow-md hover:scale-[1.02] flex items-center justify-center space-x-2 active:scale-95">
//                 <FaCoffee className="w-4 h-4 text-amber-950" />
//                 <span>Buy Me a Coffee</span>
//               </a>
//             </div>
//           </div>
//         </motion.div>

//         {/* 2. MAIN FOOTER GRID (Brand Info + Link Columns in a unified 12-col grid) */}
//         <motion.div
//           variants={itemVariants}
//           className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6 items-start">

//           {/* Brand Column (Span 5) */}
//           <div className="lg:col-span-5 space-y-4">
//             <Link
//               to="/"
//               className="flex items-center space-x-3 cursor-pointer group w-fit">
//               <div className="flex flex-col">
//                 <div className="flex items-center">
//                   <span className="text-2xl md:text-3xl font-black uppercase text-white leading-none">
//                     Sync
//                   </span>
//                   <span className="text-2xl md:text-3xl font-black uppercase bg-white text-slate-950 px-2 ml-1 rounded-md border border-white/20 shadow-xs leading-none">
//                     Xel
//                   </span>
//                 </div>
//                 <span className="text-[10px] tracking-widest text-slate-400 uppercase mt-1 font-mono">
//                   UI MATRIX V2.0
//                 </span>
//               </div>

//               <span className="px-2.5 py-0.5 text-[9px] font-extrabold text-white bg-white/10 border border-white/20 rounded-full tracking-wider uppercase">
//                 Beta
//               </span>
//             </Link>

//             <p className="text-xs sm:text-sm text-slate-400 max-w-lg leading-relaxed">
//               Crafting production-ready UI components, design systems, and
//               custom web applications for developers and startups globally.
//             </p>

//             {/* Social Icons */}
//             <div className="flex items-center space-x-2.5 pt-2">
//               <a
//                 href="mailto:syncxelofficial@gmail.com"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all shadow-xs"
//                 title="Email">
//                 <FaEnvelope className="w-4 h-4" />
//               </a>
//               <a
//                 href="https://github.com/lakshan-beast/SyncXel"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all shadow-xs"
//                 title="GitHub Profile">
//                 <SiGithub className="w-4 h-4" />
//               </a>
//               <a
//                 href="https://wa.me/+94707046840"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all shadow-xs"
//                 title="Whatsapp Business Chat">
//                 <FaWhatsapp className="w-4 h-4" />
//               </a>
//             </div>
//           </div>

//           {/* Links Columns Grid (Span 7) */}
//           <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">

//             {/* 1. Agency & Services */}
//             <div className="flex flex-col space-y-4">
//               <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white font-mono">
//                 agency
//               </h4>
//               <ul className="space-y-2 text-xs sm:text-sm text-slate-400 flex flex-col">
//                 <li>
//                   <a href="/#features" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Platform Features
//                   </a>
//                 </li>
//                 <li>
//                   <a href="/#services" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Custom Web Apps
//                   </a>
//                 </li>
//                 <li>
//                   <a href="/#how-it-works" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Our Workflow
//                   </a>
//                 </li>
//                 <li>
//                   <a href="/#team" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Hire Engineers
//                   </a>
//                 </li>
//                 <li>
//                   <a href="/#contact-section" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Contact Us
//                   </a>
//                 </li>
//               </ul>
//             </div>

//             {/* 2. Governance & Legal */}
//             <div className="flex flex-col space-y-4">
//               <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white font-mono">
//                 governance
//               </h4>
//               <ul className="space-y-2 text-xs sm:text-sm text-slate-400 flex flex-col">
//                 <li>
//                   <Link to="/components" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     UI Matrix Core
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/docs" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Documentation
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/legal" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Privacy & Terms
//                   </Link>
//                 </li>
//                 <li>
//                   <a href="https://github.com/lakshan-beast/SyncXel" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Open Source Hub
//                   </a>
//                 </li>
//                 <li>
//                   <a href="/#faq" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     FAQ / Help
//                   </a>
//                 </li>
//               </ul>
//             </div>

//             {/* 3. Tech Stack & Resources (Fixed invalid <a> tag list nesting) */}
//             <div className="flex flex-col space-y-4">
//               <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white font-mono">
//                 tech stack
//               </h4>
//               <ul className="space-y-2 text-xs sm:text-sm text-slate-400 flex flex-col">
//                 <li>
//                   <a href="https://react.dev" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     React.js Docs
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://tailwindcss.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Tailwind CSS
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://www.framer.com/motion/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Framer Motion
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://vite.dev" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Vite Engine
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://vercel.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5 group">
//                     <FaCaretRight className="text-slate-600 transition-transform group-hover:translate-x-0.5 shrink-0" />
//                     Vercel Cloud
//                   </a>
//                 </li>
//               </ul>
//             </div>

//           </div>
//         </motion.div>

//         {/* 3. BOTTOM COPYRIGHT BAR */}
//         <motion.div
//           variants={itemVariants}
//           className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">

//           <p className="flex items-center flex-wrap justify-center gap-1 text-center">
//             <span>Copyright</span>
//             <FaRegCopyright className="w-3 h-3 inline mx-0.5" />
//             <span>{currentYear}</span>
//             <span className="font-semibold text-white">
//               SyncXel Web Solutions.
//             </span>
//             <span>All rights reserved.</span>
//           </p>

//           <div className="flex items-center gap-4">
//             <Link to="/legal" className="hover:text-white transition-colors">
//               Privacy & Terms
//             </Link>
//             <span className="text-slate-600">•</span>
//             <a
//               href="mailto:syncxelofficial@gmail.com"
//               className="hover:text-white flex items-center gap-1.5 transition-colors">
//               <IoMdMail className="w-3.5 h-3.5" />
//               <span>syncxelofficial@gmail.com</span>
//             </a>
//           </div>

//           {/* Sri Lanka Flag Badge */}
//           <div className="flex items-center space-x-1.5 bg-slate-900 px-3.5 py-1.5 rounded-full border border-white/10 text-slate-300 shadow-sm">
//             <span>Handcrafted with</span>
//             <FaHeart className="w-3 h-3 text-red-500 inline" />
//             <span>in</span>
//             <span className="inline-flex items-center gap-1.5 font-semibold text-white">
//               <img
//                 src="https://flagcdn.com/24x18/lk.png"
//                 alt="Sri Lanka Flag"
//                 className="w-4 h-3 object-cover rounded-[2px] shadow-xs"
//               />
//               <span>Sri Lanka</span>
//             </span>
//           </div>
//         </motion.div>
//       </motion.div>

//       {/* Giant Typography at Bottom */}
//       <div
//         className="w-full text-center font-[950] text-[15vw] leading-none mt-5 pointer-events-none relative -bottom-4 lg:-bottom-8 z-10 uppercase tracking-tighter select-none"
//         style={{
//           backgroundImage: `linear-gradient(to bottom, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0.01) 85%)`,
//           WebkitBackgroundClip: "text",
//           WebkitTextFillColor: "transparent",
//         }}>
//         Sync
//         <span className="ml-4 lg:ml-12 tracking-wide">Xel.</span>
//       </div>
//     </footer>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Supreme Footer Component Pack (Design 03: SaaS Bento Mega)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Crisp light-mode architectural Bento + 4-column SaaS mega-footer
 *   - Interactive one-click CLI install command copy widget
 *   - Expandable live system uptime & service latency status monitor
 *   - Working language/region switcher dropdown & newsletter signup
 *   - Oversized subtle brand watermark, Escape key support & iframe-safe links
 * ============================================================================
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiTerminal,
  FiCopy,
  FiCheck,
  FiArrowUpRight,
  FiGlobe,
  FiChevronDown,
  FiActivity,
  FiLayers,
} from "react-icons/fi";
import { SiGithub, SiX, SiDiscord, SiYoutube } from "react-icons/si";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize brand, CLI command, columns & status
// ============================================================================

const BRAND_CONFIG = {
  name: "NEXUS",
  watermark: "NEXUS.",
  tagline:
    "Next-generation cloud infrastructure, edge compute, and developer workflows built for teams that ship fast.",
  cliCommand: "npx create-nexus-app@latest",
  copyrightHolder: "Nexus Technologies Inc.",
  logoHref: "#top",
};

const SYSTEM_SERVICES = [
  { name: "Edge Compute API", status: "Operational", latency: "14ms" },
  { name: "Global CDN Mesh", status: "Operational", latency: "9ms" },
  { name: "Auth & Identity", status: "Operational", latency: "19ms" },
];

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Edge Functions", href: "#edge", badge: null },
      { label: "AI Gateway", href: "#ai-gateway", badge: "New" },
      { label: "Vector Database", href: "#vector-db", badge: null },
      { label: "Realtime Analytics", href: "#analytics", badge: null },
      { label: "Enterprise Pricing", href: "#pricing", badge: null },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Documentation", href: "#docs", badge: null },
      { label: "API Reference", href: "#api", badge: "v3.2" },
      { label: "Starter Templates", href: "#templates", badge: null },
      { label: "CLI & SDKs", href: "#cli", badge: null },
      { label: "System Status", href: "#status", badge: null },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about", badge: null },
      { label: "Careers", href: "#careers", badge: "Hiring" },
      { label: "Engineering Blog", href: "#blog", badge: null },
      { label: "Customer Stories", href: "#customers", badge: null },
      { label: "Brand Assets", href: "#brand", badge: null },
    ],
  },
  {
    title: "Governance",
    links: [
      { label: "Privacy Policy", href: "#privacy", badge: null },
      { label: "Terms of Service", href: "#terms", badge: null },
      { label: "Security & SOC2", href: "#security", badge: null },
      { label: "DPA & GDPR", href: "#gdpr", badge: null },
      { label: "Cookie Preferences", href: "#cookies", badge: null },
    ],
  },
];

const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com", icon: SiGithub },
  { name: "X / Twitter", href: "https://x.com", icon: SiX },
  { name: "Discord", href: "https://discord.com", icon: SiDiscord },
  { name: "YouTube", href: "https://youtube.com", icon: SiYoutube },
];

const LANGUAGES = [
  { code: "EN", label: "English (US)" },
  { code: "JP", label: "日本語 (JP)" },
  { code: "DE", label: "Deutsch (DE)" },
  { code: "FR", label: "Français (FR)" },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function SaaSBentoFooter() {
  const [copiedCli, setCopiedCli] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0]);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // [EFFECT]: Close active popovers on Escape key press (Accessibility)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setStatusOpen(false);
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // [HANDLER]: Copy CLI command to clipboard
  const handleCopyCli = () => {
    navigator.clipboard?.writeText(BRAND_CONFIG.cliCommand);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  // [HANDLER]: Newsletter quick submit
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  // [HANDLER]: Iframe-safe anchor navigation (prevents preview reload loops)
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

  return (
    <footer className="relative bg-[#FAFAFA] text-zinc-900 border-t border-zinc-200/90 overflow-hidden font-sans select-none">
      {/* Subtle Architectural Dot Grid Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] [background-size:24px_24px] opacity-45 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-8 relative z-10">
        {/* ==================== 1. INTERACTIVE TOP BENTO STRIP ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-14">
          {/* Bento Card A: One-Click CLI Starter (5 Cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-zinc-200/90 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-800">
                <FiTerminal className="w-4 h-4 text-indigo-600" />
                <span>Deploy in seconds</span>
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-zinc-100 text-zinc-500">
                CLI v3.2
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyCli}
              aria-label="Copy CLI command"
              className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-900 text-zinc-100 font-mono text-xs transition-colors cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
              <span className="truncate">
                <span className="text-emerald-400 mr-2">$</span>
                {BRAND_CONFIG.cliCommand}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-white/10 text-zinc-300 group-hover:text-white shrink-0">
                {copiedCli ? (
                  <>
                    <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Bento Card B: Interactive System Telemetry (3 Cols) */}
          <div className="lg:col-span-3 bg-white rounded-2xl border border-zinc-200/90 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-4 relative">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-800">
                <FiActivity className="w-4 h-4 text-emerald-600" />
                <span>Network Health</span>
              </span>
              <span className="text-[11px] font-mono font-semibold text-emerald-600">
                99.99%
              </span>
            </div>

            <button
              type="button"
              onClick={() => setStatusOpen((prev) => !prev)}
              aria-expanded={statusOpen}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-emerald-50/80 hover:bg-emerald-100/70 border border-emerald-200/80 text-emerald-900 text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">
              <span className="flex items-center gap-2 truncate">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <span className="truncate">All Systems Operational</span>
              </span>
              <FiChevronDown
                className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                  statusOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Telemetry Breakdown Popover */}
            <AnimatePresence>
              {statusOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 right-0 bottom-full mb-2 bg-white border border-zinc-200 rounded-2xl p-3.5 shadow-xl z-30 space-y-2">
                  {SYSTEM_SERVICES.map((svc) => (
                    <div
                      key={svc.name}
                      className="flex items-center justify-between text-xs py-1 border-b border-zinc-100 last:border-0">
                      <span className="font-medium text-zinc-700">
                        {svc.name}
                      </span>
                      <span className="font-mono text-[11px] text-emerald-600">
                        {svc.latency} • OK
                      </span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bento Card C: Changelog Updates (4 Cols) */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-zinc-200/90 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-800">
                Product Changelog
              </span>
              <span className="text-[10px] font-mono text-zinc-400">
                Weekly digest
              </span>
            </div>

            {subscribed ? (
              <div className="py-2.5 px-3.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-medium flex items-center gap-2">
                <FiCheck className="w-4 h-4 shrink-0" />
                <span>Subscribed to release notes!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <label htmlFor="saas-footer-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="saas-footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full min-w-0 px-3.5 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-600 focus:bg-white transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-zinc-950 hover:bg-indigo-600 text-white text-xs font-semibold transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </motion.div>

        {/* ==================== 2. BRAND & 4-COLUMN DIRECTORY ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-zinc-200/90">
          {/* Brand Summary (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href={BRAND_CONFIG.logoHref}
              onClick={(e) => handleAnchorClick(e, BRAND_CONFIG.logoHref)}
              className="inline-flex items-center gap-2.5 group rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
              <div className="w-8 h-8 rounded-lg bg-zinc-950 text-white flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                <FiLayers className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="font-bold text-lg tracking-tight text-zinc-950">
                {BRAND_CONFIG.name}
              </span>
            </a>

            <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed max-w-xs">
              {BRAND_CONFIG.tagline}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="p-2.5 rounded-xl bg-white border border-zinc-200/90 text-zinc-500 hover:text-zinc-950 hover:border-zinc-400 transition-all shadow-2xs focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* 4 Navigation Columns (8 Cols) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-950">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => handleAnchorClick(e, link.href)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-zinc-500 hover:text-zinc-950 transition-colors group rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
                        <span>{link.label}</span>
                        {link.badge && (
                          <span
                            className={`text-[9px] font-mono font-semibold uppercase px-1.5 py-0.2 rounded ${
                              link.badge === "Hiring"
                                ? "bg-indigo-50 text-indigo-600 border border-indigo-200/80"
                                : link.badge === "New"
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80"
                                  : "bg-zinc-100 text-zinc-600 border border-zinc-200"
                            }`}>
                            {link.badge}
                          </span>
                        )}
                        <FiArrowUpRight
                          aria-hidden="true"
                          className="w-3 h-3 opacity-0 -translate-x-0.5 group-hover:opacity-60 group-hover:translate-x-0 transition-all"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ==================== 3. BOTTOM COPYRIGHT & LANGUAGE BAR ==================== */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {BRAND_CONFIG.copyrightHolder} All
            rights reserved.
          </p>

          {/* Interactive Language Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-label="Select region and language"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200/90 hover:border-zinc-300 text-zinc-700 text-xs font-medium shadow-2xs transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
              <FiGlobe className="w-3.5 h-3.5 text-zinc-500" />
              <span>{selectedLang.label}</span>
              <FiChevronDown
                className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 bottom-full mb-2 w-44 bg-white border border-zinc-200 rounded-xl shadow-lg p-1.5 z-30">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setSelectedLang(lang);
                        setLangOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-left transition-colors cursor-pointer ${
                        selectedLang.code === lang.code
                          ? "bg-zinc-950 text-white font-semibold"
                          : "text-zinc-700 hover:bg-zinc-100"
                      }`}>
                      <span>{lang.label}</span>
                      <span className="text-[10px] font-mono opacity-60">
                        {lang.code}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ==================== 4. GIANT ARCHITECTURAL WATERMARK ==================== */}
      <div
        aria-hidden="true"
        className="w-full text-center font-black text-[16vw] leading-[0.82] tracking-tighter uppercase pointer-events-none select-none overflow-hidden pt-2"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(24, 24, 27, 0.11) 0%, rgba(24, 24, 27, 0.01) 90%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
        {BRAND_CONFIG.watermark}
      </div>
    </footer>
  );
}
