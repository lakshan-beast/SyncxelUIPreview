// import { HiArrowLeft, HiShoppingBag } from "react-icons/hi2";

// export default function PreviewNavbar({
//   pack,
//   statusText = "build_passing",
//   onBack,
// }) {
//   const handleBack = () => {
//     if (onBack) {
//       onBack();
//       return;
//     }

//     window.location.href = "https://syncxel.vercel.app/components";
//   };

//   return (
//     <nav className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-4 shadow-sm backdrop-blur-md sm:px-8">
//       <button
//         type="button"
//         onClick={handleBack}
//         className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 font-mono text-xs text-slate-600 transition hover:bg-slate-200 hover:text-slate-900">
//         <HiArrowLeft className="h-4 w-4" />
//         <span>{"// back_to_syncxel"}</span>
//       </button>

//       <div className="flex items-center gap-3 sm:gap-4">
//         <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-mono text-[11px] text-emerald-600 md:flex">
//           <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
//           <span>{statusText}</span>
//         </div>

//         {pack?.checkoutUrl && (
//           <a
//             href={pack.checkoutUrl}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 font-mono text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800">
//             <HiShoppingBag className="h-4 w-4" />
//             <span>Get Pack ({pack.price})</span>
//           </a>
//         )}
//       </div>
//     </nav>
//   );
// }

// import {
//   HiArrowLeft,
//   HiArrowUpRight,
//   HiOutlineShoppingBag,
// } from "react-icons/hi2";

// export default function PreviewNavbar({
//   pack,
//   statusText = "Live Preview",
//   onBack,
// }) {
//   return (
//     <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85">
//       <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
//         <div className="flex items-center gap-3">
//           <a
//             href="https://syncxel.vercel.app/ui-packs"
//             aria-label="SyncXel home"
//             className="flex items-center gap-2.5">
//             <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
//               <span className="text-lg font-bold">S</span>
//             </span>
//             <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
//               SyncXel<span className="text-blue-600 dark:text-blue-400">.</span>
//             </span>
//           </a>

//           <span className="hidden h-6 w-px bg-slate-200 dark:bg-slate-800 sm:block" />

//           <span className="hidden text-sm font-medium text-slate-500 dark:text-slate-400 sm:block">
//             UI Library
//           </span>
//         </div>

//         <div className="flex items-center gap-3">
//           <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 dark:border-emerald-900/50 dark:bg-emerald-500/10 sm:flex">
//             <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
//             <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
//               {statusText}
//             </span>
//           </div>

//           {pack?.checkoutUrl && (
//             <a
//               href={pack.checkoutUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-400">
//               <HiOutlineShoppingBag className="text-base" />
//               <span>Get Pack</span>
//               <HiArrowUpRight className="text-sm" />
//             </a>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }

// import React from "react";
// import { LuArrowLeft, LuChevronsRight, LuShoppingBag } from "react-icons/lu";

// export default function PreviewNavbar({
//   pack,
//   statusText = "LIVE SANDBOX",
//   onBack,
// }) {
//   const handleBackClick = (e) => {
//     if (onBack) {
//       e.preventDefault();
//       onBack();
//     }
//   };

//   return (
//     <header className="sticky top-0 z-50 border-b border-[#1A1A1A]/12 bg-[#E4E2DF]/90 backdrop-blur-md">
//       <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:px-14">
//         {/* Left: Brand Lockup + Back to Main Site */}
//         <div className="flex items-center gap-3 sm:gap-4">
//           <a
//             href="https://syncxel.vercel.app/ui-packs"
//             onClick={handleBackClick}
//             className="group inline-flex items-center gap-2.5 select-none"
//             aria-label="Back to Syncxel Studio UI Packs">
//             <div className="w-9 h-9 rounded-xl bg-[#F3F1ED] border border-[#1A1A1A]/12 flex items-center justify-center shadow-2xs transition-transform duration-200 group-hover:scale-105">
//               <svg
//                 viewBox="0 0 44 30"
//                 className="w-5 h-4"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg">
//                 <path
//                   d="M15 3L27 15L15 27L3 15L15 3Z"
//                   stroke="#1A1A1A"
//                   strokeWidth="4.2"
//                 />
//                 <path
//                   d="M29 3L41 15L29 27L17 15L29 3Z"
//                   stroke="#F98B1D"
//                   strokeWidth="4.2"
//                 />
//                 <path d="M21 9L27 15" stroke="#1A1A1A" strokeWidth="4.4" />
//               </svg>
//             </div>

//             <div className="flex items-baseline gap-2">
//               <span className="text-base sm:text-lg font-bold tracking-tight text-[#1A1A1A]">
//                 Syncxel
//               </span>
//               <span className="font-mono text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#1A1A1A] text-[#F98B1D]">
//                 PREVIEW
//               </span>
//             </div>
//           </a>

//           <span className="hidden h-5 w-px bg-[#1A1A1A]/15 sm:block" />

//           <a
//             href="https://syncxel.vercel.app/ui-packs"
//             onClick={handleBackClick}
//             className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#1A1A1A]/12 bg-[#F3F1ED] hover:bg-[#1A1A1A] hover:text-white px-3 py-1.5 text-xs font-semibold text-[#1A1A1A]/80 transition-colors">
//             <LuArrowLeft className="w-3.5 h-3.5 text-[#F98B1D]" />
//             <span>All UI Packs</span>
//           </a>
//         </div>

//         {/* Right: Build Status + Lemon Squeezy Buy Button */}
//         <div className="flex items-center gap-2.5 sm:gap-3">
//           <div className="hidden md:inline-flex items-center gap-2 rounded-lg border border-[#1A1A1A]/12 bg-[#F3F1ED] px-3 py-1.5">
//             <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600" />
//             <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/75">
//               {statusText}
//             </span>
//           </div>

//           {pack?.checkoutUrl && (
//             <a
//               href={pack.checkoutUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="group inline-flex items-center gap-2.5 rounded-xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-mono text-xs font-bold uppercase tracking-wider pl-3.5 pr-1.5 py-1.5 transition-colors shadow-2xs">
//               <LuShoppingBag className="w-3.5 h-3.5" />
//               <span>GET PACK · {pack.price}</span>
//               <span className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#1A1A1A] transition-transform group-hover:translate-x-0.5">
//                 <LuChevronsRight className="w-4 h-4" />
//               </span>
//             </a>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }


import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowLeft,
  LuChevronsRight,
  LuShoppingBag,
  LuChevronDown,
} from "react-icons/lu";
import { UI_PACKS_META } from "../../data/packsRegistry";

export default function PreviewNavbar({ pack }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1A1A1A]/12 bg-[#E4E2DF]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:px-14">
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <a
            href="https://syncxel.vercel.app/ui-packs"
            className="group inline-flex items-center gap-2.5 select-none"
            aria-label="Back to Syncxel Studio UI Packs"
          >
            <div className="w-9 h-9 rounded-xl bg-[#F3F1ED] border border-[#1A1A1A]/12 flex items-center justify-center shadow-2xs transition-transform duration-200 group-hover:scale-105">
              <svg
                viewBox="0 0 44 30"
                className="w-5 h-4"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 3L27 15L15 27L3 15L15 3Z"
                  stroke="#1A1A1A"
                  strokeWidth="4.2"
                />
                <path
                  d="M29 3L41 15L29 27L17 15L29 3Z"
                  stroke="#F98B1D"
                  strokeWidth="4.2"
                />
                <path d="M21 9L27 15" stroke="#1A1A1A" strokeWidth="4.4" />
              </svg>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-base sm:text-lg font-bold tracking-tight text-[#1A1A1A]">
                Syncxel
              </span>
              <span className="font-pixel text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#1A1A1A] text-[#F98B1D]">
                SANDBOX
              </span>
            </div>
          </a>

          <span className="hidden h-5 w-px bg-[#1A1A1A]/15 md:block" />

          <a
            href="https://syncxel.vercel.app/ui-packs"
            className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-[#1A1A1A]/12 bg-[#F3F1ED] hover:bg-[#1A1A1A] hover:text-white px-3 py-1.5 text-xs font-semibold text-[#1A1A1A]/80 transition-colors"
          >
            <LuArrowLeft className="w-3.5 h-3.5 text-[#F98B1D]" />
            <span>Studio</span>
          </a>

          {/* Pack Switcher Dropdown (All 10 Packs) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A1A1A]/14 bg-[#F3F1ED] hover:bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#1A1A1A] transition-colors cursor-pointer"
            >
              <span className="max-w-[115px] sm:max-w-none truncate">
                {pack?.category || "Select Pack"}
              </span>
              <LuChevronDown
                className={`w-3.5 h-3.5 text-[#F98B1D] transition-transform ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {menuOpen && (
              <>
                <div
                  onClick={() => setMenuOpen(false)}
                  className="fixed inset-0 z-10"
                />
                <div className="absolute left-0 mt-2 w-64 rounded-2xl border border-[#1A1A1A]/15 bg-[#F3F1ED] p-2 shadow-xl z-20 max-h-[75vh] overflow-y-auto">
                  <span className="block px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/50">
                    SWITCH UI PACK ({UI_PACKS_META.length})
                  </span>
                  {UI_PACKS_META.map((item) => {
                    const isCurrent = item.id === pack?.id;
                    return (
                      <Link
                        key={item.id}
                        to={`/${item.slug}`}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                          isCurrent
                            ? "bg-[#1A1A1A] text-white"
                            : "text-[#1A1A1A]/85 hover:bg-[#E4E2DF]"
                        }`}
                      >
                        <span>{item.category}</span>
                        <span className="font-mono text-[10px] text-[#F98B1D] font-bold">
                          5 LIVE
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right: Lemon Squeezy Buy CTA */}
        {pack?.checkoutUrl && (
          <a
            href={pack.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden group sm:inline-flex items-center gap-2.5 rounded-xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-pixel text-[10px] sm:text-[11px] uppercase tracking-wider pl-3.5 pr-1.5 py-1.5 transition-colors shadow-2xs"
          >
            <LuShoppingBag className="w-3.5 h-3.5 hidden sm:block" />
            <span>GET PACK · {pack.price}</span>
            <span className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#1A1A1A] transition-transform group-hover:translate-x-0.5">
              <LuChevronsRight className="w-4 h-4" />
            </span>
          </a>
        )}
      </div>
    </header>
  );
}