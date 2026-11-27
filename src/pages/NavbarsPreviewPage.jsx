// import React, { useState } from "react";
// import ComponentPreviewSandbox from "../components/ComponentsPreviewSandbox";
// import NavbarDesign01 from "../library/NavbarDesigns/NavbarDesign01";
// import NavbarDesign02 from "../library/NavbarDesigns/NavbarDesign02";
// import NavbarDesign03 from "../library/NavbarDesigns/NavbarDesign03";
// import NavbarDesign05 from "../library/NavbarDesigns/NavbarDesign05";
// import NavbarDesign04 from "../library/NavbarDesigns/NavbarDesign04";

// import { uiPacksData } from "../data/packs";

// import {
//   HiTerminal,
//   HiSparkles,
//   HiCheckCircle,
//   // HiMiniShare,
//   HiShoppingBag,
//   HiArrowRight,
//   HiShieldCheck,
//   HiCube,
// } from "react-icons/hi";
// import { HiMiniShare } from "react-icons/hi2";
// import { FaCircleCheck } from "react-icons/fa6";

// export default function NavbarPreviewPage() {
//   const [copiedLink, setCopiedLink] = useState(false);

//   const navbarPack =
//     uiPacksData.find((p) => p.id === "navbar-pack-01") || uiPacksData[0];

//   const handleBackToMain = () => {
//     window.location.href = "https://syncxel.vercel.app/components";
//   };

//   const handleCopyBundleLink = () => {
//     navigator.clipboard.writeText(window.location.href);
//     setCopiedLink(true);
//     setTimeout(() => setCopiedLink(false), 2000);
//   };

//   const handleBuyNow = () => {
//     if (navbarPack?.checkoutUrl) {
//       window.open(navbarPack.checkoutUrl, "_blank");
//     }
//   };

//   return (
//     <div className="w-full min-h-screen bg-slate-50 text-slate-900 font-baloo pb-24 selection:bg-slate-900 selection:text-white">
//       {/* TOP NAVIGATION BAR */}
//       <nav className="w-full bg-white/80 backdrop-blur-md border-b border-slate-200 h-16 px-4 sm:px-8 flex justify-between items-center z-50 sticky top-0 shadow-xs">
//         <button
//           onClick={handleBackToMain}
//           className="font-mono text-xs text-slate-600 hover:text-slate-900 border border-slate-200 px-3.5 py-2 rounded-xl bg-slate-100 transition-all cursor-pointer flex items-center space-x-2">
//           <span>&larr;</span>
//           <span>Back to SyncXel</span>
//         </button>

//         <div className="flex items-center gap-4">
//           <div className="hidden md:flex items-center gap-2 font-mono text-[11px] text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
//             <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
//             <span>build_passing // navbar_sandbox</span>
//           </div>

//           <button
//             onClick={handleBuyNow}
//             className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-semibold px-4.5 py-2 rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer">
//             <HiShoppingBag className="w-4 h-4" />
//             <span>Get Pack ({navbarPack.price})</span>
//           </button>
//         </div>
//       </nav>

//       <div className="w-full mx-auto px-4 sm:px-8 pt-2">
//         {/* HERO HEADER CARD */}
//         <div className="max-w-7xl mx-auto bg-white border border-slate-200 rounded-3xl p-5 sm:p-10 mb-5 shadow-sm relative overflow-hidden">
//           <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
//             <div className="space-y-2">
//               <div className="flex flex-wrap items-center gap-1.5">
//                 <span className="text-[11px] font-mono font-medium px-3 py-1 bg-slate-100 text-slate-400/80 rounded-full border border-slate-200">
//                   {`// bundle_id: ${navbarPack.id}`}
//                 </span>
//                 <span className="text-[11px] font-baloo font-bold px-3 py-1 bg-slate-900 text-white rounded-full">
//                   {navbarPack.sales || "PRO_EDITION"}
//                 </span>
//               </div>

//               <div className="px-2.5 py-0.5 flex items-center justify-start gap-3 bg-emerald-300/20 text-emerald-400 border  border-emerald-400 rounded-2xl animate-pulse w-fit"><FaCircleCheck className="animate-ping" />All's Production Ready</div>

//               <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 font-exo">
//                 {navbarPack.title}
//               </h1>

//               <p className="font-baloo text-sm sm:text-base text-slate-500 max-w-2xl leading-tight">
//                 {navbarPack.description}
//               </p>
//             </div>

//             <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
//               <button
//                 onClick={handleCopyBundleLink}
//                 className="px-4.5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-baloo font-medium border border-slate-200 cursor-pointer flex items-center justify-center gap-2">
//                 {copiedLink ? (
//                   <HiCheckCircle className="w-4 h-4 text-emerald-600" />
//                 ) : (
//                   <HiMiniShare className="w-4 h-4" />
//                 )}
//                 <span>{copiedLink ? "Link Copied!" : "Share Sandbox"}</span>
//               </button>

//               <button
//                 onClick={handleBuyNow}
//                 className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-baloo font-bold cursor-pointer flex items-center justify-center gap-2">
//                 <span>Buy Pack ({navbarPack.price})</span>
//                 <HiArrowRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>

//           {/* METADATA GRID */}
//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mt-4 pt-2 border-t border-slate-200 text-xs font-baloo">
//             <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col gap-1">
//               <span className="text-slate-400 text-[10px]">FRAMEWORK</span>
//               <span className="font-bold text-slate-900 flex items-center justify-center gap-1.5 text-lg text-center border-t border-t-slate-200">
//                 <HiCube className="w-4 h-4" /> React + Tailwind
//               </span>
//             </div>
//             <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col gap-1">
//               <span className="text-slate-400 text-[10px]">TOTAL DESIGNS</span>
//               <span className="font-bold text-slate-900 flex items-center justify-center gap-1.5 text-lg text-center border-t border-t-slate-200">
//                 <HiTerminal className="w-4 h-4" /> 03 Variations
//               </span>
//             </div>
//             <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col gap-1">
//               <span className="text-slate-400 text-[10px]">MOBILE READY</span>
//               <span className="font-bold text-emerald-600 flex items-center justify-center gap-1.5 text-lg text-center border-t border-t-slate-200">
//                 <HiShieldCheck className="w-4 h-4" /> 100% Responsive
//               </span>
//             </div>
//             <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col gap-1">
//               <span className="text-slate-400 text-[10px]">PRICE TIER</span>
//               <span className="font-bold text-emerald-600 text-2xl text-center border-t border-t-slate-200">
//                 {navbarPack.price}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* LIVE PREVIEWS */}
//         <div className="mb-12 pt-8">
//           <div className="flex items-center justify-between mb-3 px-2 font-mono text-xs text-slate-800 font-bold">
//             <span className="flex items-center gap-2">
//               <HiSparkles className="w-4 h-4" /> Navbar Design 01
//             </span>
//             <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
//               active
//             </span>
//           </div>
//           <ComponentPreviewSandbox title="navbar_01">
//             <NavbarDesign01 />
//           </ComponentPreviewSandbox>
//         </div>

//         <div className="mb-12">
//           <div className="flex items-center justify-between mb-3 px-2 font-mono text-xs text-slate-800 font-bold">
//             <span className="flex items-center gap-2">
//               <HiTerminal className="w-4 h-4" /> Navbar Design 05 | Resturant /
//               Food Theme
//             </span>
//             <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
//               active
//             </span>
//           </div>
//           <ComponentPreviewSandbox title="navbar_05">
//             <NavbarDesign05 />
//           </ComponentPreviewSandbox>
//         </div>

//         <div className="mb-12">
//           <div className="flex items-center justify-between mb-3 px-2 font-mono text-xs text-slate-800 font-bold">
//             <span className="flex items-center gap-2">
//               <HiTerminal className="w-4 h-4" /> Navbar Design 03
//             </span>
//             <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
//               active
//             </span>
//           </div>
//           <ComponentPreviewSandbox title="navbar_03">
//             <NavbarDesign03 />
//           </ComponentPreviewSandbox>
//         </div>

//         <div className="mb-12">
//           <div className="flex items-center justify-between mb-3 px-2 font-mono text-xs text-slate-800 font-bold">
//             <span className="flex items-center gap-2">
//               <HiTerminal className="w-4 h-4" /> Navbar Design 04
//             </span>
//             <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
//               active
//             </span>
//           </div>
//           <ComponentPreviewSandbox title="navbar_04">
//             <NavbarDesign04 />
//           </ComponentPreviewSandbox>
//         </div>

//          <div className="mb-12">
//           <div className="flex items-center justify-between mb-3 px-2 font-mono text-xs text-slate-800 font-bold">
//             <span className="flex items-center gap-2">
//               <HiTerminal className="w-4 h-4" /> Navbar Design 02
//             </span>
//             <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
//               active
//             </span>
//           </div>
//           <ComponentPreviewSandbox title="navbar_04">
//             <NavbarDesign02 />
//           </ComponentPreviewSandbox>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useState } from "react";

// import PreviewLayout from "../components/layout/PreviewLayout";
// import ComponentPreviewSandbox from "../components/sandbox/ComponentsPreviewSandbox";

// import NavbarDesign01 from "../library/NavbarDesigns/NavbarDesign01";
// import NavbarDesign02 from "../library/NavbarDesigns/NavbarDesign02";
// import NavbarDesign03 from "../library/NavbarDesigns/NavbarDesign03";
// import NavbarDesign04 from "../library/NavbarDesigns/NavbarDesign04";
// import NavbarDesign05 from "../library/NavbarDesigns/NavbarDesign05";

// import { uiPacksData } from "../data/packs";

// import { HiSparkles } from "react-icons/hi2";
// import { HiTerminal } from "react-icons/hi";

// const navbarDesigns = [
//   {
//     id: "navbar_01",
//     title: "Navbar Design 01",
//     component: NavbarDesign01,
//     icon: HiSparkles,
//   },
//   {
//     id: "navbar_05",
//     title: "Navbar Design 05 | Restaurant / Food Theme",
//     component: NavbarDesign05,
//     icon: HiTerminal,
//   },
//   {
//     id: "navbar_03",
//     title: "Navbar Design 03",
//     component: NavbarDesign03,
//     icon: HiTerminal,
//   },
//   {
//     id: "navbar_04",
//     title: "Navbar Design 04",
//     component: NavbarDesign04,
//     icon: HiTerminal,
//   },
//   {
//     id: "navbar_02",
//     title: "Navbar Design 02",
//     component: NavbarDesign02,
//     icon: HiTerminal,
//   },
// ];

// export default function NavbarPreviewPage() {
//   const [copiedLink, setCopiedLink] = useState(false);

//   const navbarPack = uiPacksData.find((pack) => pack.id === "navbar-pack-01");

//   const handleCopyBundleLink = async () => {
//     try {
//       await navigator.clipboard.writeText(window.location.href);
//       setCopiedLink(true);

//       window.setTimeout(() => {
//         setCopiedLink(false);
//       }, 2000);
//     } catch (error) {
//       console.error("Failed to copy preview link:", error);
//     }
//   };

//   if (!navbarPack) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-slate-50">
//         <p className="text-sm text-slate-500">
//           Navbar pack information is unavailable.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <PreviewLayout
//       pack={navbarPack}
//       designCount={navbarDesigns.length}
//       statusText="build_passing // navbar_sandbox"
//       copiedLink={copiedLink}
//       onShare={handleCopyBundleLink}>
//       {navbarDesigns.map(
//         ({ id, title, component: Design, icon: Icon }, index) => (
//           <div key={id} className="mb-12">
//             <div className="mb-3 flex items-center justify-between gap-3 px-2 font-mono text-xs font-bold text-slate-800">
//               <span className="flex min-w-0 items-center gap-2">
//                 <Icon className="h-4 w-4 shrink-0" />
//                 <span>{title}</span>
//               </span>

//               <span className="shrink-0 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] text-emerald-700">
//                 {index === 0 ? "featured" : "active"}
//               </span>
//             </div>

//             <ComponentPreviewSandbox title={id}>
//               <Design />
//             </ComponentPreviewSandbox>
//           </div>
//         ),
//       )}
//     </PreviewLayout>
//   );
// }

import { useState } from "react";

import PreviewLayout from "../components/layout/PreviewLayout";
import ComponentPreviewSandbox from "../components/sandbox/ComponentsPreviewSandbox";

import NavbarDesign01 from "../library/NavbarDesigns/NavbarDesign01";
import NavbarDesign02 from "../library/NavbarDesigns/NavbarDesign02";
import NavbarDesign03 from "../library/NavbarDesigns/NavbarDesign03";
import NavbarDesign04 from "../library/NavbarDesigns/NavbarDesign04";
import NavbarDesign05 from "../library/NavbarDesigns/NavbarDesign05";

import { uiPacksData } from "../data/packs";

const navbarDesigns = [
  { id: "navbar_01", title: "Navbar Design 01", component: NavbarDesign01 },
  {
    id: "navbar_05",
    title: "Navbar Design 05 — Restaurant / Food Theme",
    component: NavbarDesign05,
  },
  { id: "navbar_03", title: "Navbar Design 03", component: NavbarDesign03 },
  { id: "navbar_04", title: "Navbar Design 04", component: NavbarDesign04 },
  { id: "navbar_02", title: "Navbar Design 02", component: NavbarDesign02 },
];

export default function NavbarPreviewPage() {
  const [copiedLink, setCopiedLink] = useState(false);

  const navbarPack = uiPacksData.find((pack) => pack.id === "navbar-pack-01");

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch (error) {
      console.error("Unable to copy preview link:", error);
    }
  };

  return (
    <PreviewLayout
      pack={navbarPack}
      designCount={navbarDesigns.length}
      statusText="Navbar Collection"
      copiedLink={copiedLink}
      onShare={handleCopyLink}>
      <div className="space-y-10">
        {navbarDesigns.map(({ id, title, component: Design }, index) => (
          <article key={id}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-xs font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
                  {title}
                </h3>
              </div>

              <span className="rounded-full border border-slate-200 px-3 py-1 text-[10px] font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                Live Component
              </span>
            </div>

            <ComponentPreviewSandbox title={id}>
              <Design />
            </ComponentPreviewSandbox>
          </article>
        ))}
      </div>
    </PreviewLayout>
  );
}
