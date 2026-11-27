// import React, { useState } from "react";
// import ComponentPreviewSandbox from "../components/ComponentsPreviewSandbox";
// import TestimonialDesign01 from "../library/TestimonialsDesigns/TestimonialsDesign01";
// import TestimonialDesign02 from "../library/TestimonialsDesigns/TestimonialsDesign02";
// import TestimonialDesign03 from "../library/TestimonialsDesigns/TestimonialsDesign03";
// import TestimonialDesign04 from "../library/TestimonialsDesigns/TestimonialsDesign04";
// import TestimonialDesign05 from "../library/TestimonialsDesigns/TestimonialsDesign05";

// import { uiPacksData } from "../data/packs";
// import {
//   HiTerminal,
//   HiSparkles,
//   HiCheckCircle,
//   HiShoppingBag,
//   HiArrowRight,
//   HiShieldCheck,
//   HiCube,
// } from "react-icons/hi";
// import { HiMiniShare } from "react-icons/hi2";

// export default function TestimonialsPreviewPage() {
//   const [copiedLink, setCopiedLink] = useState(false);

//   const testimonialPack =
//     uiPacksData.find((p) => p.id === "testimonials-pack-01") || uiPacksData[0];

//   const handleBackToMain = () => {
//     window.location.href = "https://syncxel.vercel.app/components";
//   };

//   const handleCopyBundleLink = () => {
//     navigator.clipboard.writeText(window.location.href);
//     setCopiedLink(true);
//     setTimeout(() => setCopiedLink(false), 2000);
//   };

//   const handleBuyNow = () => {
//     if (testimonialPack?.checkoutUrl) {
//       window.open(testimonialPack.checkoutUrl, "_blank");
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
//           <span>{"// back_to_syncxel"}</span>
//         </button>

//         <div className="flex items-center gap-4">
//           <div className="hidden md:flex items-center gap-2 font-mono text-[11px] text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
//             <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
//             <span>build_passing // testimonials_sandbox</span>
//           </div>

//           <button
//             onClick={handleBuyNow}
//             className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-semibold px-4.5 py-2 rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer">
//             <HiShoppingBag className="w-4 h-4" />
//             <span>Get Pack ({testimonialPack.price})</span>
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
//                   {`// bundle_id: ${testimonialPack.id}`}
//                 </span>
//                 <span className="text-[11px] font-baloo font-bold px-3 py-1 bg-slate-900 text-white rounded-full">
//                   {testimonialPack.sales || "PRO_EDITION"}
//                 </span>
//               </div>

//               <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 font-exo">
//                 {testimonialPack.title}
//               </h1>

//               <p className="font-baloo text-sm sm:text-base text-slate-500 max-w-2xl leading-tight">
//                 {testimonialPack.description}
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
//                 <span>Buy Pack ({testimonialPack.price})</span>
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
//                 {testimonialPack.price}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* LIVE PREVIEWS */}
//         <div className="mb-12 pt-5">
//           <div className="flex items-center justify-between mb-3 px-2 font-mono text-xs text-slate-800 font-bold">
//             <span className="flex items-center gap-2">
//               <HiSparkles className="w-4 h-4" /> Testimonial Design 01 | Auto Carousel
//             </span>
//             <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
//               active
//             </span>
//           </div>
//           <ComponentPreviewSandbox title="testimonial_01">
//             <TestimonialDesign01 />
//           </ComponentPreviewSandbox>
//         </div>

//         <div className="mb-12">
//           <div className="flex items-center justify-between mb-3 px-2 font-mono text-xs text-slate-800 font-bold">
//             <span className="flex items-center gap-2">
//               <HiTerminal className="w-4 h-4" /> Testimonial Design 02 | Masonry Grid
//             </span>
//             <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
//               active
//             </span>
//           </div>
//           <ComponentPreviewSandbox title="testimonial_02">
//             <TestimonialDesign02 />
//           </ComponentPreviewSandbox>
//         </div>

//         <div className="mb-12">
//           <div className="flex items-center justify-between mb-3 px-2 font-mono text-xs text-slate-800 font-bold">
//             <span className="flex items-center gap-2">
//               <HiTerminal className="w-4 h-4" /> Testimonial Design 03 | Logo Marquee + Quotes
//             </span>
//             <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
//               active
//             </span>
//           </div>
//           <ComponentPreviewSandbox title="testimonial_03">
//             <TestimonialDesign03 />
//           </ComponentPreviewSandbox>
//         </div>

//         <div className="mb-12 pt-5">
//           <div className="flex items-center justify-between mb-3 px-2 font-mono text-xs text-slate-800 font-bold">
//             <span className="flex items-center gap-2">
//               <HiSparkles className="w-4 h-4" /> Testimonial Design 04 | Video Testimonial Cards
//             </span>
//             <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
//               active
//             </span>
//           </div>
//           <ComponentPreviewSandbox title="testimonial_04">
//             <TestimonialDesign04 />
//           </ComponentPreviewSandbox>
//         </div>

//         <div className="mb-12">
//           <div className="flex items-center justify-between mb-3 px-2 font-mono text-xs text-slate-800 font-bold">
//             <span className="flex items-center gap-2">
//               <HiTerminal className="w-4 h-4" /> Testimonial Design 05 | Spotlight Quote
//             </span>
//             <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
//               active
//             </span>
//           </div>
//           <ComponentPreviewSandbox title="testimonial_05">
//             <TestimonialDesign05 />
//           </ComponentPreviewSandbox>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import ComponentPreviewSandbox from "../components/sandbox/ComponentsPreviewSandbox";
import PreviewLayout from "../components/layout/PreviewLayout";

import TestimonialDesign01 from "../library/TestimonialsDesigns/TestimonialsDesign01";
import TestimonialDesign02 from "../library/TestimonialsDesigns/TestimonialsDesign02";
import TestimonialDesign03 from "../library/TestimonialsDesigns/TestimonialsDesign03";
import TestimonialDesign04 from "../library/TestimonialsDesigns/TestimonialsDesign04";
import TestimonialDesign05 from "../library/TestimonialsDesigns/TestimonialsDesign05";

import { uiPacksData } from "../data/packs";

export default function TestimonialsPreviewPage() {
  const [copiedLink, setCopiedLink] = useState(false);

  const testimonialPack = uiPacksData.find(
    (pack) => pack.id === "testimonials-pack-01",
  );

  const handleBackToMain = () => {
    window.location.href = "https://syncxel.vercel.app/ui-packs";
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch (error) {
      console.error("Unable to copy preview link:", error);
    }
  };

  const designs = [
    {
      id: "testimonial-01",
      title: "Testimonial Design 01 | Auto Carousel",
      component: <TestimonialDesign01 />,
    },
    {
      id: "testimonial-02",
      title: "Testimonial Design 02 | Masonry Grid",
      component: <TestimonialDesign02 />,
    },
    {
      id: "testimonial-03",
      title: "Testimonial Design 03 | Logo Marquee + Quotes",
      component: <TestimonialDesign03 />,
    },
    {
      id: "testimonial-04",
      title: "Testimonial Design 04 | Video Testimonial Cards",
      component: <TestimonialDesign04 />,
    },
    {
      id: "testimonial-05",
      title: "Testimonial Design 05 | Spotlight Quote",
      component: <TestimonialDesign05 />,
    },
  ];

  return (
    <PreviewLayout
      pack={testimonialPack}
      designCount={designs.length}
      statusText="build_passing // testimonials_sandbox"
      copiedLink={copiedLink}
      onShare={handleShare}
      onBack={handleBackToMain}>
      <div className="space-y-12">
        {designs.map((design, index) => (
          <section key={design.id} className="scroll-mt-24">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-blue-600">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h2 className="font-exo text-sm font-bold text-slate-800 sm:text-base">
                  {design.title}
                </h2>
              </div>

              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-700">
                LIVE PREVIEW
              </span>
            </div>

            <ComponentPreviewSandbox title={design.id.replace("-", "_")}>
              {design.component}
            </ComponentPreviewSandbox>
          </section>
        ))}
      </div>
    </PreviewLayout>
  );
}
