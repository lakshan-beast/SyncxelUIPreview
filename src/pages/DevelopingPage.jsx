// import React from 'react';
// import { Link } from 'react-router-dom';

// export default function DevelopingPage() {
//   return (
//     <div className="min-h-screen text-slate-950 bg-white font-mono flex flex-col items-center justify-center p-6 text-center">
//       <div className="flex items-center gap-2 mb-4 bg-slate-500/10 border border-slate-500/20 px-3 py-1 rounded-full">
//         <span className="w-2 h-2 rounded-full bg-slate-500 animate-ping" />
//         <span className="text-xs text-slate-400 font-semibold font-mono">// Crafting Sandbox & Components</span>
//       </div>
      
//       <h1 className="text-2xl sm:text-3xl font-bold mb-2 font-exo">Module Under Active Development</h1>
//       <p className="text-sm text-slate-400 max-w-md mb-8 leading-tight font-baloo">
//         This preview module is currently being wired up or compiled in our build pipeline. Check back soon for live interactive sandboxes!
//       </p>

//       <div className="flex flex-wrap items-center justify-center gap-4 font-baloo">
//         <Link
//           to="/footers"
//           className="px-5 py-2.5 bg-slate-600 hover:bg-slate-500 text-white text-xs font-bold rounded-xl transition-colors">
//           View Active Footers
//         </Link>
//         <a
//           href="https://syncxel.vercel.app/components"
//           className="px-5 py-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 text-xs font-bold rounded-xl transition-colors">
//           &larr; Back to Main Site
//         </a>
//       </div>
//     </div>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineCodeBracket,
  HiOutlineCube,
  HiOutlineSparkles,
  HiOutlineArrowLeft,
  HiOutlineArrowPath,
  HiOutlineWrenchScrewdriver,
} from "react-icons/hi2";

export default function DevelopingPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080d19] px-5 py-16 text-white selection:bg-blue-500 selection:text-white">

      {/* BACKGROUND ATMOSPHERE */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.035)_1px,transparent_1px)] bg-[size:45px_45px]" />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080d19]/30 to-[#080d19]" />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">

        {/* STATUS */}
        <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-amber-400/20 bg-amber-400/[0.07] px-4 py-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
          </span>

          <span className="font-mono text-[10px] font-semibold tracking-wider text-amber-300 sm:text-xs">
            MODULE_STATUS // UNDER_DEVELOPMENT
          </span>
        </div>

        {/* ICON */}
        <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center">
          <div className="absolute inset-0 animate-pulse rounded-[2rem] border border-blue-400/20 bg-blue-500/[0.06] rotate-6" />

          <div className="absolute inset-2 rounded-[1.6rem] border border-slate-700/70 bg-slate-900/80 backdrop-blur-xl" />

          <HiOutlineCodeBracket className="relative z-10 h-12 w-12 text-blue-400" />

          <div className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10">
            <HiOutlineWrenchScrewdriver className="h-4 w-4 text-emerald-400" />
          </div>

          <div className="absolute -bottom-2 -left-2 flex h-8 w-8 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-400/10">
            <HiOutlineCube className="h-4 w-4 text-blue-300" />
          </div>
        </div>

        {/* HEADING */}
        <div className="mb-5 space-y-3">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.35em] text-blue-400">
            SyncXel Development Lab
          </p>

          <h1 className="font-exo text-3xl font-black tracking-tight text-white sm:text-5xl">
            Something Great
            <span className="block bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-300 bg-clip-text text-transparent">
              Is In Progress.
            </span>
          </h1>
        </div>

        {/* DESCRIPTION */}
        <p className="mx-auto mb-9 max-w-lg font-baloo text-sm leading-relaxed text-slate-400 sm:text-base">
          We're crafting this module with carefully designed components,
          refined interactions, and responsive layouts. The live preview
          experience will be available soon.
        </p>

        {/* PROGRESS CARD */}
        <div className="mx-auto mb-9 max-w-md rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-left shadow-2xl shadow-black/20 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HiOutlineSparkles className="h-4 w-4 text-blue-400" />
              <span className="font-mono text-xs font-semibold text-slate-200">
                BUILD_PROGRESS
              </span>
            </div>

            <span className="font-mono text-[10px] font-bold text-amber-400">
              IN_PROGRESS
            </span>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-slate-500">
            <span>DESIGNING & DEVELOPING</span>
            <span>COMING SOON</span>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/footers"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-baloo text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-500 sm:w-auto"
          >
            Explore Live Footers
            <HiOutlineArrowPath className="h-4 w-4" />
          </Link>

          <a
            href="https://syncxel.vercel.app/ui-packs"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 font-baloo text-xs font-bold text-slate-300 transition-all hover:border-slate-500 hover:bg-slate-800 sm:w-auto"
          >
            <HiOutlineArrowLeft className="h-4 w-4" />
            Back to SyncXel
          </a>
        </div>

        {/* FOOTER */}
        <div className="mt-16 border-t border-slate-800/80 pt-6">
          <p className="font-mono text-[10px] tracking-wider text-slate-600">
            <span className="text-blue-500">SYNCXEL</span>
            {" // "}BUILDING THE NEXT PIXEL
          </p>
        </div>
      </div>
    </div>
  );
}