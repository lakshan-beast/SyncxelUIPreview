// import {
//   HiDevicePhoneMobile,
//   HiDeviceTablet,
//   HiComputerDesktop,
// } from "react-icons/hi2";

// const viewports = [
//   {
//     id: "sm",
//     label: "Mobile",
//     width: "384px",
//     icon: HiDevicePhoneMobile,
//   },
//   {
//     id: "md",
//     label: "Tablet",
//     width: "768px",
//     icon: HiDeviceTablet,
//   },
//   {
//     id: "full",
//     label: "Desktop",
//     width: "100%",
//     icon: HiComputerDesktop,
//   },
// ];

// export default function ViewPortControl({ widthMode, setWidthMode }) {
//   return (
//     <div className="flex items-center gap-1 rounded-xl border border-slate-300/60 bg-slate-200/60 p-1">
//       {viewports.map(({ id, label, width, icon: Icon }) => (
//         <button
//           key={id}
//           type="button"
//           onClick={() => setWidthMode(id)}
//           title={`${label} View (${width})`}
//           aria-label={`${label} preview`}
//           aria-pressed={widthMode === id}
//           className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-mono font-medium transition-all cursor-pointer ${
//             widthMode === id
//               ? "bg-white text-slate-900 shadow-sm font-bold"
//               : "text-slate-600 hover:text-slate-900"
//           }`}>
//           <Icon className="h-4 w-4" />
//           <span className="hidden sm:inline">{label}</span>
//         </button>
//       ))}
//     </div>
//   );
// }

import React from "react";
import { LuSmartphone, LuTablet, LuMonitor } from "react-icons/lu";

const VIEWPORTS = [
  { id: "sm", label: "Mobile", width: "390px", icon: LuSmartphone },
  { id: "md", label: "Tablet", width: "768px", icon: LuTablet },
  { id: "full", label: "Desktop", width: "100%", icon: LuMonitor },
];

export default function ViewPortControl({ widthMode, setWidthMode }) {
  return (
    <div className="flex items-center gap-1 rounded-xl border border-[#1A1A1A]/12 bg-[#E4E2DF] p-1">
      {VIEWPORTS.map(({ id, label, width, icon: Icon }) => {
        const active = widthMode === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setWidthMode(id)}
            title={`${label} View (${width})`}
            aria-label={`${label} preview`}
            aria-pressed={active}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition-all cursor-pointer ${
              active
                ? "bg-[#1A1A1A] text-white font-bold shadow-2xs"
                : "text-[#1A1A1A]/70 hover:text-[#1A1A1A]"
            }`}
          >
            <Icon className={`h-3.5 w-3.5 ${active ? "text-[#F98B1D]" : ""}`} />
            <span className="hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </div>
  );
}