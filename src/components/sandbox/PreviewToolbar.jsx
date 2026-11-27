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

import { HiComputerDesktop } from "react-icons/hi2";

export default function PreviewToolbar({ title }) {
  return (
    <div className="flex items-center gap-2 font-mono text-xs font-bold text-slate-700">
      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />

      <span>{title || "component_sandbox"}</span>

      <span className="ml-2 flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 font-medium text-slate-500">
        <HiComputerDesktop className="h-3.5 w-3.5" />
        Live Preview
      </span>
    </div>
  );
}
