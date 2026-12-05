// import { HiComputerDesktop } from "react-icons/hi2";

// export default function PreviewToolbar({ title }) {
//   return (
//     <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-4 py-3">
//       <div className="flex items-center gap-2 font-mono text-xs font-bold text-slate-700">
//         <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
//         <span>{title || "component_sandbox"}</span>
//       </div>

//       <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
//         <HiComputerDesktop className="h-4 w-4" />
//         <span>Live Preview</span>
//       </div>
//     </div>
//   );
// }

// import { HiComputerDesktop } from "react-icons/hi2";

// export default function PreviewToolbar({ title }) {
//   return (
//     <div className="flex items-center gap-2 font-mono text-xs font-bold text-slate-700">
//       <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />

//       <span>{title || "component_sandbox"}</span>

//       <span className="ml-2 flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 font-medium text-slate-500">
//         <HiComputerDesktop className="h-3.5 w-3.5" />
//         Live Preview
//       </span>
//     </div>
//   );
// }

// import React from "react";
// import { LuMonitor } from "react-icons/lu";

// export default function PreviewToolbar({ title }) {
//   return (
//     <div className="flex items-center gap-2.5 font-mono text-xs font-bold text-[#1A1A1A]">
//       <div className="flex items-center gap-1.5 mr-1">
//         <span className="h-2.5 w-2.5 rounded-full bg-[#F98B1D]" />
//         <span className="h-2.5 w-2.5 rounded-full bg-[#1A1A1A]/20" />
//         <span className="h-2.5 w-2.5 rounded-full bg-[#1A1A1A]/20" />
//       </div>

//       <span>{title || "component_sandbox"}</span>

//       <span className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-[#1A1A1A]/12 bg-[#E4E2DF] px-2.5 py-1 text-[10px] font-semibold text-[#1A1A1A]/75">
//         <LuMonitor className="h-3 w-3 text-[#F98B1D]" />
//         <span>ISOLATED IFRAME</span>
//       </span>
//     </div>
//   );
// }

import React from "react";
import { LuMonitor, LuRotateCcw } from "react-icons/lu";

export default function PreviewToolbar({ title, onReplay }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs font-bold text-[#1A1A1A]">
      <div className="flex items-center gap-1.5 mr-1">
        <span className="h-2.5 w-2.5 rounded-full bg-[#F98B1D]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#1A1A1A]/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#1A1A1A]/20" />
      </div>

      <span>{title || "component_sandbox"}</span>

      <span className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[#1A1A1A]/12 bg-[#E4E2DF] px-2.5 py-1 text-[10px] font-semibold text-[#1A1A1A]/75">
        <LuMonitor className="h-3 w-3 text-[#F98B1D]" />
        <span>ISOLATED</span>
      </span>

      {onReplay && (
        <button
          type="button"
          onClick={onReplay}
          title="Replay entrance animations"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#1A1A1A]/14 bg-[#E4E2DF] hover:bg-[#1A1A1A] hover:text-white px-2.5 py-1 text-[10px] font-bold text-[#1A1A1A] transition-colors cursor-pointer"
        >
          <LuRotateCcw className="h-3 w-3 text-[#F98B1D]" />
          <span>REPLAY</span>
        </button>
      )}
    </div>
  );
}