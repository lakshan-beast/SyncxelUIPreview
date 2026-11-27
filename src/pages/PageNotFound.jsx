// // // export default function PageNotFound() {
// // //   return (
// // //     <div className="min-h-screen flex flex-col items-center justify-center font-mono text-xs text-neutral-400 bg-white space-y-2 select-none">
// // //       <span>{"[ERROR: 404] RESOURCE_COMPILATION_FAILED"}</span>
// // //       <span className="text-neutral-300">{"// unauthorized_access_blocked"}</span>
// // //     </div>
// // //   );
// // // }

// // export default function PageNotFound() {
// //   return (
// //     <div className="min-h-screen flex flex-col items-center justify-center font-mono bg-slate-50 p-4 select-none">
// //       <div className="bg-white border border-slate-200 px-8 py-8 rounded-3xl shadow-sm flex flex-col items-center text-center space-y-3 max-w-sm w-full">
// //         {/* Error Code Pill */}
// //         <span className="text-[10px] font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
// //           {"[ERROR: 404]"}
// //         </span>

// //         {/* Main Error Text */}
// //         <h1 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight pt-1">
// //           RESOURCE COMPILATION FAILED
// //         </h1>

// //         <p className="text-xs text-slate-500 pb-2">
// //           {"unauthorized_access_blocked"}
// //         </p>

// //         {/* Back Button */}
// //         <div className="pt-2 border-t border-slate-100 w-full flex justify-center">
// //           <a
// //             href="/"
// //             className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-sm cursor-pointer">
// //             {"return_to_dashboard()"}
// //           </a>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import React from "react";
// import { Link } from "react-router-dom";

// export default function DevelopingPage() {
//   return (
//     <div className="min-h-screen text-slate-950 bg-white font-mono flex flex-col items-center justify-center p-6 text-center">
//       <div className="flex items-center gap-2 mb-4 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
//         <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
//         <span className="text-xs text-amber-400 font-semibold">
//           // Crafting Sandbox & Components
//         </span>
//       </div>

//       <h1 className="text-2xl sm:text-3xl font-bold mb-2">
//         Module Under Active Development
//       </h1>
//       <p className="text-sm text-slate-400 max-w-md mb-8">
//         This preview module is currently being wired up or compiled in our build
//         pipeline. Check back soon for live interactive sandboxes!
//       </p>

//       <div className="flex flex-wrap items-center justify-center gap-4">
//         <Link
//           to="/footers"
//           className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-colors">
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
  HiOutlineExclamationTriangle,
  HiOutlineArrowLeft,
  HiOutlineHome,
  HiOutlineCommandLine,
} from "react-icons/hi2";

export default function PageNotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080d19] px-5 py-16 text-white selection:bg-blue-500 selection:text-white">
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/[0.09] blur-[120px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.035)_1px,transparent_1px)] bg-[size:45px_45px]" />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080d19]/30 to-[#080d19]" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-xl text-center">
        {/* ERROR STATUS */}
        <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-red-400/20 bg-red-400/[0.07] px-4 py-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-400" />
          </span>

          <span className="font-mono text-[10px] font-semibold tracking-wider text-red-300 sm:text-xs">
            SYSTEM_ERROR // RESOURCE_NOT_FOUND
          </span>
        </div>

        {/* ERROR ICON */}
        <div className="relative mx-auto mb-7 flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 rotate-45 rounded-[1.8rem] border border-red-400/20 bg-red-500/[0.06]" />

          <div className="absolute inset-2 rounded-[1.4rem] border border-slate-700/70 bg-slate-900/80 backdrop-blur-xl" />

          <HiOutlineExclamationTriangle className="relative z-10 h-11 w-11 text-red-400" />
        </div>

        {/* ERROR CODE */}
        <h1 className="font-exo text-7xl font-black tracking-tighter text-white sm:text-9xl">
          404
        </h1>

        <div className="mx-auto mt-3 mb-5 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />

        {/* MESSAGE */}
        <h2 className="mb-3 font-exo text-xl font-bold tracking-tight text-slate-100 sm:text-2xl">
          Resource Not Found
        </h2>

        <p className="mx-auto mb-8 max-w-md font-baloo text-sm leading-relaxed text-slate-400 sm:text-base">
          The page you're looking for doesn't exist, may have been moved, or is
          temporarily unavailable. Let's get you back on track.
        </p>

        {/* ERROR DETAILS */}
        <div className="mx-auto mb-9 max-w-md rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-left backdrop-blur-xl">
          <div className="mb-3 flex items-center gap-2">
            <HiOutlineCommandLine className="h-4 w-4 text-blue-400" />

            <span className="font-mono text-[10px] font-bold tracking-wider text-slate-300">
              ERROR_DETAILS
            </span>
          </div>

          <div className="space-y-2 font-mono text-[10px] sm:text-xs">
            <div className="flex justify-between gap-3">
              <span className="text-slate-500">STATUS_CODE</span>
              <span className="text-red-400">404_NOT_FOUND</span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-slate-500">RESOURCE</span>
              <span className="text-slate-300">UNAVAILABLE</span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-slate-500">ACCESS_STATUS</span>
              <span className="text-amber-400">REQUEST_FAILED</span>
            </div>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-baloo text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-500 sm:w-auto">
            <HiOutlineHome className="h-4 w-4" />
            Return to Homepage
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 font-baloo text-xs font-bold text-slate-300 transition-all hover:border-slate-500 hover:bg-slate-800 sm:w-auto">
            <HiOutlineArrowLeft className="h-4 w-4" />
            Go Back
          </button>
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
