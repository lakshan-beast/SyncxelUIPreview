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

import {
  HiArrowLeft,
  HiArrowUpRight,
  HiOutlineShoppingBag,
} from "react-icons/hi2";

export default function PreviewNavbar({
  pack,
  statusText = "Live Preview",
  onBack,
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <a
            href="https://syncxel.vercel.app/ui-packs"
            aria-label="SyncXel home"
            className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
              <span className="text-lg font-bold">S</span>
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              SyncXel<span className="text-blue-600 dark:text-blue-400">.</span>
            </span>
          </a>

          <span className="hidden h-6 w-px bg-slate-200 dark:bg-slate-800 sm:block" />

          <span className="hidden text-sm font-medium text-slate-500 dark:text-slate-400 sm:block">
            UI Library
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 dark:border-emerald-900/50 dark:bg-emerald-500/10 sm:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
              {statusText}
            </span>
          </div>

          {pack?.checkoutUrl && (
            <a
              href={pack.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-400">
              <HiOutlineShoppingBag className="text-base" />
              <span>Get Pack</span>
              <HiArrowUpRight className="text-sm" />
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
