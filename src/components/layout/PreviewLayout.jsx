// import {
//   HiCheckCircle,
//   HiCube,
//   HiShieldCheck,
// //   HiTerminal,
//   HiMiniShare,
//   HiArrowRight,
// } from "react-icons/hi2";
// import { HiTerminal } from "react-icons/hi";

// import PreviewNavbar from "./PreviewNavbar";

// export default function PreviewLayout({
//   pack,
//   children,
//   designCount = 5,
//   framework = "React + Tailwind",
//   responsiveLabel = "100% Responsive",
//   statusText = "build_passing",
//   copiedLink = false,
//   onShare,
//   onBack,
// }) {
//   if (!pack) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
//         <p className="text-sm font-medium text-slate-500">
//           Preview pack could not be found.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen w-full bg-slate-50 pb-24 font-baloo text-slate-900 selection:bg-slate-900 selection:text-white">
//       <PreviewNavbar pack={pack} statusText={statusText} onBack={onBack} />

//       <main className="mx-auto w-full px-4 pt-6 sm:px-8">
//         {/* PACK INFORMATION */}
//         <section className="relative mx-auto mb-5 max-w-7xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-10">
//           <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
//             <div className="space-y-3">
//               <div className="flex flex-wrap items-center gap-1.5">
//                 <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-[11px] font-medium text-slate-500">
//                   {`// bundle_id: ${pack.id}`}
//                 </span>

//                 <span className="rounded-full bg-slate-900 px-3 py-1 font-baloo text-[11px] font-bold text-white">
//                   {pack.sales || "PRO_EDITION"}
//                 </span>
//               </div>

//               <h1 className="font-exo text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
//                 {pack.title}
//               </h1>

//               <p className="max-w-2xl font-baloo text-sm leading-relaxed text-slate-500 sm:text-base">
//                 {pack.description}
//               </p>
//             </div>

//             <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
//               {onShare && (
//                 <button
//                   type="button"
//                   onClick={onShare}
//                   className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 font-baloo text-xs font-medium text-slate-700 transition hover:bg-slate-200">
//                   {copiedLink ? (
//                     <HiCheckCircle className="h-4 w-4 text-emerald-600" />
//                   ) : (
//                     <HiMiniShare className="h-4 w-4" />
//                   )}

//                   <span>{copiedLink ? "Link Copied!" : "Share Sandbox"}</span>
//                 </button>
//               )}

//               {pack.checkoutUrl && (
//                 <a
//                   href={pack.checkoutUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-baloo text-xs font-bold text-white transition hover:bg-slate-800">
//                   <span>Buy Pack ({pack.price})</span>
//                   <HiArrowRight className="h-4 w-4" />
//                 </a>
//               )}
//             </div>
//           </div>

//           {/* PACK METADATA */}
//           <div className="mt-8 grid grid-cols-2 gap-2 border-t border-slate-200 pt-5 text-xs font-baloo lg:grid-cols-4">
//             <MetadataItem
//               label="FRAMEWORK"
//               value={framework}
//               icon={<HiCube className="h-4 w-4" />}
//             />

//             <MetadataItem
//               label="TOTAL DESIGNS"
//               value={`${designCount} Variations`}
//               icon={<HiTerminal className="h-4 w-4" />}
//             />

//             <MetadataItem
//               label="MOBILE READY"
//               value={responsiveLabel}
//               icon={<HiShieldCheck className="h-4 w-4" />}
//               success
//             />

//             <MetadataItem label="PRICE TIER" value={pack.price} highlight />
//           </div>
//         </section>

//         {/* DESIGN PREVIEWS */}
//         <section className="mx-auto max-w-7xl pt-5">{children}</section>
//       </main>
//     </div>
//   );
// }

// function MetadataItem({
//   label,
//   value,
//   icon,
//   success = false,
//   highlight = false,
// }) {
//   return (
//     <div className="flex min-w-0 flex-col gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:p-4">
//       <span className="text-[10px] text-slate-400">{label}</span>

//       <span
//         className={`flex items-center justify-center gap-1.5 border-t border-slate-200 pt-2 text-center text-sm font-bold sm:text-lg ${
//           success || highlight ? "text-emerald-600" : "text-slate-900"
//         }`}>
//         {icon}
//         <span>{value}</span>
//       </span>
//     </div>
//   );
// }

import {
  HiArrowUpRight,
  HiCheckCircle,
  HiCube,
  HiShieldCheck,
  HiSquares2X2,
} from "react-icons/hi2";

import PreviewNavbar from "./PreviewNavbar";

export default function PreviewLayout({
  pack,
  children,
  designCount = 5,
  framework = "React + Tailwind CSS",
  responsiveLabel = "Fully Responsive",
  statusText = "Live Preview",
  copiedLink = false,
  onShare,
  onBack,
}) {
  if (!pack) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white dark:bg-slate-950">
        <p className="text-sm text-slate-500">Preview pack not found.</p>
      </main>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-white pb-20 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute -left-40 top-40 -z-0 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 top-[650px] -z-0 h-96 w-96 rounded-full bg-indigo-500/[0.06] blur-[120px]" />

      <PreviewNavbar pack={pack} statusText={statusText} onBack={onBack} />

      <main className="relative z-10 mx-auto max-w-7xl px-5 pt-12 sm:px-8 lg:px-12 lg:pt-16">
        {/* Pack introduction */}
        <section className="grid grid-cols-1 gap-8 border-b border-slate-200 pb-10 dark:border-slate-800 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-blue-500" />
              <span className="text-xs font-semibold tracking-[0.25em] text-blue-600 dark:text-blue-400">
                {pack.category || "UI COMPONENTS"}
              </span>
            </div>

            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[10px] text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                {pack.id}
              </span>
              {pack.sales && (
                <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                  {pack.sales}
                </span>
              )}
            </div>

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {pack.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-tight text-slate-600 dark:text-slate-400">
              {pack.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            {onShare && (
              <button
                type="button"
                onClick={onShare}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-800 dark:hover:text-blue-400">
                {copiedLink ? (
                  <HiCheckCircle className="text-emerald-500" />
                ) : null}
                {copiedLink ? "Copied!" : "Share Preview"}
              </button>
            )}

            {pack.checkoutUrl && (
              <a
                href={pack.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-400">
                Get Full Pack · {pack.price}
                <HiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            )}
          </div>
        </section>

        {/* Pack information */}
        <section className="grid grid-cols-2 gap-3 py-8 sm:grid-cols-4">
          <InfoItem icon={<HiCube />} label="BUILT WITH" value={framework} />
          <InfoItem
            icon={<HiSquares2X2 />}
            label="DESIGNS INCLUDED"
            value={`${designCount} Variations`}
          />
          <InfoItem
            icon={<HiShieldCheck />}
            label="RESPONSIVENESS"
            value={responsiveLabel}
          />
          <InfoItem label="PACK PRICE" value={pack.price} accent />
        </section>

        {/* Preview content */}
        <section className="pt-5">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="mb-2 block text-xs font-semibold tracking-[0.2em] text-blue-600 dark:text-blue-400">
                EXPLORE THE COLLECTION
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Live design previews<span className="text-blue-600">.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-tight text-slate-500 dark:text-slate-400 sm:text-right">
              Explore each variation and see how it adapts across different
              screen sizes.
            </p>
          </div>

          {children}
        </section>

        {/* Bottom note */}
        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-500 leading-tight">
            Need the complete source code? Get the full pack from SyncXel.
          </p>
          <a
            href="https://syncxel.vercel.app/ui-packs"
            className="inline-flex w-fit items-center gap-2 text-xs font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
            Explore more components
            <HiArrowUpRight />
          </a>
        </div>
      </main>
    </div>
  );
}

function InfoItem({ icon, label, value, accent = false }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 transition-colors dark:border-slate-800 dark:bg-slate-900/60 sm:p-5">
      <div className="mb-3 flex items-center gap-2 text-blue-600 dark:text-blue-400">
        {icon}
        <span className="text-[10px] font-semibold tracking-wider text-slate-400 dark:text-slate-500">
          {label}
        </span>
      </div>
      <p
        className={`text-sm font-semibold sm:text-base ${
          accent
            ? "text-blue-600 dark:text-blue-400"
            : "text-slate-900 dark:text-white"
        }`}>
        {value}
      </p>
    </div>
  );
}
