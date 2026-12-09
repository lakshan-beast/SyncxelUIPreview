// import React from "react";
// import {
//   FiCheck,
//   FiHeart,
//   FiGift,
//   FiArrowRight,
//   FiClock,
//   FiImage,
// } from "react-icons/fi";
// import { HiSparkles } from "react-icons/hi2";
// import { motion } from "framer-motion";

// export default function ServicesPackages() {
//   const packages = [
//     {
//       id: "birthday",
//       title: "Birthday Celebrations",
//       tagline: "Freezing joy, laughter & milestone moments.",
//       price: "Starting from LKR 25,000",
//       icon: <FiGift className="w-5 h-5 text-amber-400" />,
//       popular: false,
//       features: [
//         "Up to 3 Hours Event Coverage",
//         "40+ High-Resolution Retouched Photos",
//         "Color-Graded Digital Gallery Access",
//         "Cake Smash & Party Setup Coverage",
//         "All Original Files Provided",
//       ],
//       ctaText: "Book Birthday Shoot",
//     },
//     {
//       id: "couple",
//       title: "Intimate Couple Session",
//       tagline: "Romantic, candid, and cinematic storytelling for two.",
//       price: "Starting from LKR 35,000",
//       icon: <FiHeart className="w-5 h-5 text-rose-400" />,
//       popular: true, // Highlights this card
//       features: [
//         "3 - 4 Hours Location Shooting",
//         "60+ High-Resolution Retouched Photos",
//         "Private Luxury Online Gallery",
//         "2 Outfit Changes Included",
//         "Cinematic Editorial Color Grading",
//         "Complimentary Desk Photo Frame",
//       ],
//       ctaText: "Book Couple Session",
//     },
//     {
//       id: "baby",
//       title: "Baby & Family Milestones",
//       tagline: "Gentle & patient sessions for your precious little ones.",
//       price: "Starting from LKR 30,000",
//       icon: <HiSparkles className="w-5 h-5 text-emerald-400" />,
//       popular: false,
//       features: [
//         "Flexible Timeline (No Rush for Babies)",
//         "40+ High-Resolution Retouched Photos",
//         "Infant-Safe Soft Lighting Environment",
//         "Parents & Sibling Portraits Included",
//         "Private Gallery with Download Access",
//       ],
//       ctaText: "Book Baby Shoot",
//     },
//   ];

//   return (
//     <section
//       id="services"
//       className="bg-neutral-950 text-white py-24 px-6 md:px-12 lg:px-24 overflow-hidden">
//       <div className="max-w-7xl mx-auto space-y-12">
//         {/* section header with framer motion */}
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8, ease: "easeOut" }}
//           className="text-center max-w-3xl mx-auto space-y-4">
//           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-400 font-body tracking-wider uppercase">
//             <FiClock className="w-3.5 h-3.5 text-neutral-300" />
//             <span>Investment & Packages</span>
//           </div>

//           <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
//             Tailored Experiences For Every Chapter.
//           </h2>

//           <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
//             Transparent collections designed to preserve your memories with
//             uncompromised artistic quality. Choose a package or request a custom
//             quote.
//           </p>
//         </motion.div>

//         {/* pricing cards grid */}
//         <div className="flex flex-col lg:flex-row items-center justify-center mt-2 pt-7 pb-10 gap-8 lg:gap-0">
//           {packages.map((pckg, index) => {
//             let positionStyles = "";
//             if (index === 0) {
//               positionStyles =
//                 "z-10 lg:-rotate-2 lg:translate-x-3 origin-bottom-right lg:hover:rotate-0 lg:hover:z-30 lg:hover:scale-105";
//             } else if (index === 1) {
//               positionStyles =
//                 "z-20 lg:rotate-0 lg:scale-105 lg:hover:z-30 lg:hover:scale-110";
//             } else if (index === 2) {
//               positionStyles =
//                 "z-10 lg:rotate-2 lg:-translate-x-3 origin-bottom-left lg:hover:rotate-0 lg:hover:z-30 lg:hover:scale-105";
//             }

//             return (
//               <motion.div
//                 key={pckg.id}
//                 initial={{ opacity: 0, y: 35 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{
//                   duration: 0.8,
//                   delay: index * 0.2,
//                   ease: "easeOut",
//                 }}
//                 className={`relative rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between w-full lg:w-[400px] min-h-[580px] ${positionStyles} ${
//                   pckg.popular
//                     ? "bg-neutral-900 border-2 border-rose-400 shadow-2xl shadow-rose-950/30"
//                     : "bg-neutral-900/40 border border-neutral-800 hover:border-neutral-600"
//                 }`}>
//                 {/* most popular badge */}
//                 {pckg.popular && (
//                   <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1 rounded-full bg-rose-500 text-white text-[10px] font-bold tracking-widest uppercase shadow-md">
//                     Most Requested
//                   </div>
//                 )}

//                 <div className="space-y-6 flex-1 flex flex-col justify-between">
//                   {/* header info */}
//                   <div className="space-y-4">
//                     <div className="w-10 h-10 rounded-2xl bg-neutral-950 border border-neutral-800 flex items-center justify-center">
//                       {pckg.icon}
//                     </div>
//                     <h3 className="text-2xl font-bold">{pckg.title}</h3>
//                     <p className="text-xs text-neutral-400 leading-relaxed font-body">
//                       {pckg.tagline}
//                     </p>

//                     {/* price display */}
//                     <div className="pt-2 border-t border-neutral-800/60">
//                       <span className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
//                         {pckg.price}
//                       </span>
//                     </div>

//                     {/* features deliverable list  */}
//                     <ul className="space-y-3.5 pt-2">
//                       {pckg.features.map((feature, idx) => (
//                         <li
//                           key={idx}
//                           className="flex items-start gap-3 text-xs text-neutral-300">
//                           <FiCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
//                           <span>{feature}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>

//                   {/* action button */}
//                   <div className="pt-6 border-t border-neutral-800/40">
//                     <a
//                       href="#contact"
//                       className={`w-full py-3.5 px-6 rounded-full font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer ${
//                         pckg.popular
//                           ? "bg-rose-500 text-white hover:bg-rose-600"
//                           : "bg-neutral-950 text-white border border-neutral-800 hover:bg-neutral-900 hover:border-neutral-700"
//                       }`}>
//                       <span>{pckg.ctaText}</span>
//                       <FiArrowRight className="w-4 h-4" />
//                     </a>
//                   </div>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>

//         {/* custom package banner */}
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8, delay: 0.4 }}
//           className="rounded-3xl bg-neutral-900/80 border border-neutral-800 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
//           <div className="space-y-2 text-center md:text-left">
//             <h4 className="text-xl font-bold flex items-center justify-center md:justify-start gap-2">
//               <FiImage className="text-amber-400" />
//               <span>Need Something Fully Customized?</span>
//             </h4>
//             <p className="text-neutral-400 text-xs md:text-sm max-w-xl">
//               Planning a multi-day event, travel shoot, or need custom album
//               prints? Let's design a bespoke collection tailored to your exact
//               vision.
//             </p>
//           </div>

//           <a
//             href="https://wa.me/9**********?text=Hi%20Lakshan%2C%20I%27d%20like%20to%20discuss%20a%20custom%20photography%20package."
//             target="_blank"
//             rel="noreferrer"
//             className="whitespace-nowrap bg-neutral-950 border border-neutral-700 hover:border-white text-white font-medium px-6 py-3.5 rounded-full text-xs tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer">
//             <span>Request Custom Quote</span>
//             <FiArrowRight className="w-4 h-4" />
//           </a>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Dynamic Pricing Tables Pack (Design 01: Studio Deck)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Interactive fanned card-deck layout with hover-straightening physics
 *   - Real-time multi-currency switcher (USD, EUR, GBP) with spring layout pill
 *   - Dynamic "Priority 48h Delivery" add-on toggle that recalculates pricing
 *   - Responsive laptop/mobile sizing (zero horizontal overflow) & iframe-safe links
 *   - Isolated top-level configuration block for instant rebranding
 * ============================================================================
 */

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiCheck,
  FiHeart,
  FiGift,
  FiArrowRight,
  FiClock,
  FiImage,
  FiZap,
} from "react-icons/fi";
import { RiSparklingLine } from "react-icons/ri";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize headings, currencies, packages & banner
// ============================================================================

const SECTION_CONFIG = {
  eyebrow: "Investment & Packages",
  heading: "Tailored Experiences For Every Chapter.",
  subtitle:
    "Transparent creative collections designed to preserve your milestones with uncompromised artistic direction. Toggle currency or rush delivery below.",
  rushAddonLabel: "Priority 48h Delivery (+25%)",
  rushMultiplier: 1.25,
};

const CURRENCIES = [
  { code: "USD", symbol: "$", rate: 1 },
  { code: "EUR", symbol: "€", rate: 0.92 },
  { code: "GBP", symbol: "£", rate: 0.79 },
];

const PACKAGES_DATA = [
  {
    id: "essential-session",
    title: "Essential Session",
    tagline:
      "Crisp editorial coverage for launches, portraits & intimate events.",
    basePriceUsd: 450,
    pricePrefix: "From",
    icon: FiGift,
    iconColor: "text-amber-400",
    popular: false,
    features: [
      "Up to 3 Hours On-Location Coverage",
      "45+ High-Resolution Retouched Stills",
      "Color-Graded Private Digital Gallery",
      "Creative Direction & Lighting Setup",
      "Full Commercial Print & Web Rights",
    ],
    ctaText: "Book Essential",
    href: "#contact",
  },
  {
    id: "signature-story",
    title: "Signature Story",
    tagline: "Full-scale cinematic storytelling with multi-look art direction.",
    basePriceUsd: 790,
    pricePrefix: "From",
    icon: FiHeart,
    iconColor: "text-rose-400",
    popular: true,
    popularBadge: "Most Requested",
    features: [
      "Up to 5 Hours Multi-Location Shoot",
      "90+ High-Resolution Retouched Stills",
      "Private Luxury Client Showcase Gallery",
      "3 Styled Wardrobe / Set Transitions",
      "Signature Editorial Color Grading",
      "Archival Fine-Art Print Box Included",
    ],
    ctaText: "Book Signature",
    href: "#contact",
  },
  {
    id: "editorial-campaign",
    title: "Brand & Editorial",
    tagline: "Dedicated production crew for campaigns, lookbooks & founders.",
    basePriceUsd: 1150,
    pricePrefix: "From",
    icon: RiSparklingLine,
    iconColor: "text-emerald-400",
    popular: false,
    features: [
      "Full-Day Studio or Location Production",
      "140+ Retouched Campaign Deliverables",
      "Dedicated Art Director & Lighting Tech",
      "Social Cutdowns & Vertical Reels Pack",
      "Priority Cloud Delivery & Backup Vault",
    ],
    ctaText: "Book Campaign",
    href: "#contact",
  },
];

const CUSTOM_BANNER_CONFIG = {
  heading: "Need Something Fully Customized?",
  description:
    "Planning a multi-day destination production, global brand rollout, or bespoke print edition? Let’s tailor a collection around your exact brief.",
  ctaText: "Request Custom Quote",
  ctaHref: "#custom-quote",
};

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function StudioDeckPricing() {
  const [selectedCurrency, setSelectedCurrency] = useState(CURRENCIES[0]);
  const [rushDelivery, setRushDelivery] = useState(false);
  const [selectedPkgId, setSelectedPkgId] = useState(null);

  // [HELPER]: Format dynamic price based on currency & priority add-on
  const formatPrice = (baseUsd) => {
    const multiplier = rushDelivery ? SECTION_CONFIG.rushMultiplier : 1;
    const finalAmount = Math.round(
      baseUsd * selectedCurrency.rate * multiplier,
    );
    return `${selectedCurrency.symbol}${finalAmount.toLocaleString()}`;
  };

  // [HANDLER]: Iframe-safe package selection & smooth section scroll
  const handlePackageSelect = (e, pkg) => {
    if (pkg.href.startsWith("#")) {
      e.preventDefault();
      setSelectedPkgId(pkg.id);
      setTimeout(() => setSelectedPkgId(null), 2600);

      const target = document.querySelector(pkg.href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  // [HANDLER]: Iframe-safe custom banner CTA
  const handleSafeAnchor = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="pricing"
      aria-labelledby="studio-deck-pricing-heading"
      className="relative bg-[#070709] text-white py-20 sm:py-28 px-4 sm:px-6 md:px-12 overflow-hidden font-sans select-none border-t border-white/[0.06]">
      {/* Subtle Ambient Rose/Amber Glow */}
      <div
        aria-hidden="true"
        className="absolute top-24 left-1/2 -translate-x-1/2 w-[680px] h-[300px] bg-gradient-to-r from-rose-500/[0.08] via-amber-500/[0.06] to-emerald-500/[0.07] blur-[140px] pointer-events-none rounded-full"
      />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* ==================== 1. HEADER & DYNAMIC CONTROLS ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 font-mono tracking-wider uppercase">
            <FiClock className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
            <span>{SECTION_CONFIG.eyebrow}</span>
          </div>

          <h2
            id="studio-deck-pricing-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            {SECTION_CONFIG.heading}
          </h2>

          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            {SECTION_CONFIG.subtitle}
          </p>

          {/* Interactive Controls Bar: Currency Switcher + Rush Delivery Toggle */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {/* Currency Switcher Pill */}
            <div
              role="group"
              aria-label="Select display currency"
              className="inline-flex items-center bg-neutral-900/90 p-1 rounded-full border border-neutral-800 relative">
              {CURRENCIES.map((curr) => {
                const isActive = selectedCurrency.code === curr.code;
                return (
                  <button
                    key={curr.code}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCurrency(curr)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-colors z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                      isActive
                        ? "text-neutral-950"
                        : "text-neutral-400 hover:text-white"
                    }`}>
                    {isActive && (
                      <motion.div
                        layoutId="studio-pricing-currency-pill"
                        className="absolute inset-0 bg-white rounded-full shadow-xs -z-10"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 30,
                        }}
                      />
                    )}
                    {curr.code} ({curr.symbol})
                  </button>
                );
              })}
            </div>

            {/* Priority 48h Turnaround Switch */}
            <button
              type="button"
              role="switch"
              aria-checked={rushDelivery}
              onClick={() => setRushDelivery((prev) => !prev)}
              className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border text-xs font-medium transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                rushDelivery
                  ? "bg-rose-500/15 border-rose-400/50 text-rose-200"
                  : "bg-neutral-900/90 border-neutral-800 text-neutral-400 hover:text-neutral-200"
              }`}>
              <FiZap
                className={`w-3.5 h-3.5 ${
                  rushDelivery ? "text-rose-400" : "text-neutral-500"
                }`}
                aria-hidden="true"
              />
              <span>{SECTION_CONFIG.rushAddonLabel}</span>
              <span
                className={`w-7 h-4 rounded-full p-0.5 transition-colors flex items-center ${
                  rushDelivery
                    ? "bg-rose-500 justify-end"
                    : "bg-neutral-700 justify-start"
                }`}>
                <span className="w-3 h-3 rounded-full bg-white block" />
              </span>
            </button>
          </div>
        </motion.div>

        {/* ==================== 2. FANNED PRICING CARD DECK ==================== */}
        <div className="flex flex-col lg:flex-row items-center justify-center pt-6 pb-8 gap-8 lg:gap-0">
          {PACKAGES_DATA.map((pkg, index) => {
            const IconComponent = pkg.icon;
            const isSelected = selectedPkgId === pkg.id;

            let deckTiltStyles = "";
            if (index === 0) {
              deckTiltStyles =
                "z-10 lg:-rotate-2 lg:translate-x-2 origin-bottom-right lg:hover:rotate-0 lg:hover:z-30 lg:hover:scale-[1.03]";
            } else if (index === 1) {
              deckTiltStyles =
                "z-20 lg:rotate-0 lg:scale-[1.04] lg:hover:z-30 lg:hover:scale-[1.07]";
            } else if (index === 2) {
              deckTiltStyles =
                "z-10 lg:rotate-2 lg:-translate-x-2 origin-bottom-left lg:hover:rotate-0 lg:hover:z-30 lg:hover:scale-[1.03]";
            }

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative rounded-3xl p-7 sm:p-8 transition-all duration-300 flex flex-col justify-between w-full max-w-md lg:max-w-none lg:w-[325px] xl:w-[385px] min-h-[550px] ${deckTiltStyles} ${
                  pkg.popular
                    ? "bg-[#121216] border-2 border-rose-400/90 shadow-[0_24px_60px_rgba(244,63,94,0.16)]"
                    : "bg-[#0d0d11]/90 border border-neutral-800 hover:border-neutral-600 shadow-xl"
                }`}>
                {/* Popular Ribbon Pill */}
                {pkg.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-5 py-1 rounded-full bg-rose-500 text-white text-[10px] font-mono font-bold tracking-widest uppercase shadow-md whitespace-nowrap">
                    {pkg.popularBadge}
                  </div>
                )}

                <div className="space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Package Icon */}
                    <div className="w-11 h-11 rounded-2xl bg-neutral-950 border border-neutral-800 flex items-center justify-center">
                      <IconComponent
                        className={`w-5 h-5 ${pkg.iconColor}`}
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {pkg.title}
                      </h3>
                      <p className="text-xs text-neutral-400 leading-relaxed mt-1.5">
                        {pkg.tagline}
                      </p>
                    </div>

                    {/* Dynamic Price Display */}
                    <div className="pt-3 border-t border-neutral-800/80 flex items-baseline gap-2">
                      <span className="text-xs font-mono uppercase text-neutral-500">
                        {pkg.pricePrefix}
                      </span>
                      <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                        {formatPrice(pkg.basePriceUsd)}
                      </span>
                      <span className="text-xs font-mono text-neutral-500">
                        / session
                      </span>
                    </div>

                    {/* Deliverables List */}
                    <ul className="space-y-3 pt-2">
                      {pkg.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-neutral-300">
                          <FiCheck
                            className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card CTA Button */}
                  <div className="pt-6 border-t border-neutral-800/60">
                    <a
                      href={pkg.href}
                      onClick={(e) => handlePackageSelect(e, pkg)}
                      className={`w-full py-3.5 px-6 rounded-full font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                        isSelected
                          ? "bg-emerald-500 text-neutral-950"
                          : pkg.popular
                            ? "bg-rose-500 text-white hover:bg-rose-600 shadow-lg shadow-rose-500/20"
                            : "bg-neutral-950 text-white border border-neutral-800 hover:bg-neutral-900 hover:border-neutral-600"
                      }`}>
                      <span>
                        {isSelected ? "Package Selected ✓" : pkg.ctaText}
                      </span>
                      {!isSelected && (
                        <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                      )}
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ==================== 3. BESPOKE CUSTOM QUOTE BANNER ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-3xl bg-[#0e0e12] border border-neutral-800 p-7 sm:p-9 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="text-lg sm:text-xl font-bold flex items-center justify-center md:justify-start gap-2.5 text-white">
              <FiImage className="text-amber-400 shrink-0" aria-hidden="true" />
              <span>{CUSTOM_BANNER_CONFIG.heading}</span>
            </h4>
            <p className="text-neutral-400 text-xs sm:text-sm max-w-xl leading-relaxed">
              {CUSTOM_BANNER_CONFIG.description}
            </p>
          </div>

          <a
            href={CUSTOM_BANNER_CONFIG.ctaHref}
            onClick={(e) => handleSafeAnchor(e, CUSTOM_BANNER_CONFIG.ctaHref)}
            className="whitespace-nowrap bg-white hover:bg-neutral-200 text-neutral-950 font-bold px-6 py-3.5 rounded-full text-xs tracking-wider uppercase transition-all inline-flex items-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
            <span>{CUSTOM_BANNER_CONFIG.ctaText}</span>
            <FiArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
