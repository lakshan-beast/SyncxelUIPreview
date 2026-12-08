/**
 * ============================================================================
 * Syncxel Studio — Modern Navbar Component Pack (Design 03: SaaS Mega-Menu)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Architectural light-mode glass header with hairline borders
 *   - Interactive 2-column Mega-Menu with live hover-reactive feature preview
 *   - Built-in working Command Search modal (supports Cmd+K / Ctrl+K shortcut)
 *   - Responsive mobile drawer with smooth accordion submenus
 *   - Iframe-safe anchor handling, Escape key close & 5px custom scrollbar
 * ============================================================================
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiLayers,
  FiCpu,
  FiShield,
  FiZap,
  FiBarChart2,
  FiCode,
  FiChevronDown,
  FiSearch,
  FiArrowRight,
  FiX,
  FiMenu,
  FiBookOpen,
  FiLifeBuoy,
  FiTerminal,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize brand, mega-menu items & search index
// ============================================================================

const BRAND_CONFIG = {
  name: "Veltrix",
  badge: "v2.4",
  logoHref: "#top",
  secondaryCta: { label: "Sign in", href: "#signin" },
  primaryCta: { label: "Start free", href: "#signup" },
};

const MEGA_MENUS = {
  Product: {
    label: "Product",
    featuredTag: "Platform Overview",
    items: [
      {
        id: "workflows",
        title: "AI Workflow Engine",
        description: "Automate multi-step pipelines with zero latency.",
        href: "#workflows",
        icon: FiCpu,
        accentBg: "bg-indigo-50 text-indigo-600 border-indigo-200/70",
        preview: {
          badge: "New Release",
          heading: "Visual Node Orchestration",
          summary:
            "Build, test, and deploy autonomous agent workflows in minutes with real-time execution logs.",
          metric: "99.98% Uptime SLA",
          gradient: "from-indigo-600 via-violet-600 to-slate-900",
        },
      },
      {
        id: "analytics",
        title: "Realtime Telemetry",
        description: "Sub-second event tracking and funnel diagnostics.",
        href: "#analytics",
        icon: FiBarChart2,
        accentBg: "bg-sky-50 text-sky-600 border-sky-200/70",
        preview: {
          badge: "Live Metrics",
          heading: "Instant Product Intelligence",
          summary:
            "Query billions of user events without SQL bottlenecks or sampling delays.",
          metric: "< 45ms Query Speed",
          gradient: "from-sky-600 via-blue-700 to-slate-900",
        },
      },
      {
        id: "security",
        title: "Enterprise Vault",
        description: "SOC2 Type II compliance, SSO, and role permissions.",
        href: "#security",
        icon: FiShield,
        accentBg: "bg-emerald-50 text-emerald-600 border-emerald-200/70",
        preview: {
          badge: "Zero-Trust",
          heading: "Bank-Grade Access Control",
          summary:
            "Granular audit trails, SAML 2.0 SSO, and automated key rotation built in by default.",
          metric: "ISO 27001 Certified",
          gradient: "from-emerald-600 via-teal-700 to-slate-900",
        },
      },
      {
        id: "edge-api",
        title: "Global Edge SDK",
        description: "Type-safe client libraries for React, Next.js & Node.",
        href: "#sdk",
        icon: FiCode,
        accentBg: "bg-amber-50 text-amber-600 border-amber-200/70",
        preview: {
          badge: "Developer First",
          heading: "Ship in 4 Lines of Code",
          summary:
            "Full TypeScript autocomplete, webhook retries, and edge caching across 35+ regions.",
          metric: "3.2 kB Gzipped",
          gradient: "from-neutral-800 via-zinc-900 to-black",
        },
      },
    ],
  },
  Resources: {
    label: "Resources",
    featuredTag: "Learn & Build",
    items: [
      {
        id: "docs",
        title: "Documentation",
        description: "Guides, API references, and architecture blueprints.",
        href: "#docs",
        icon: FiBookOpen,
        accentBg: "bg-violet-50 text-violet-600 border-violet-200/70",
        preview: {
          badge: "API v2.4",
          heading: "Interactive API Playground",
          summary:
            "Test endpoints directly in your browser with auto-generated cURL and TypeScript snippets.",
          metric: "140+ Code Examples",
          gradient: "from-violet-600 via-indigo-700 to-slate-900",
        },
      },
      {
        id: "cli",
        title: "CLI & Templates",
        description: "Production starters for SaaS, AI apps, and dashboards.",
        href: "#templates",
        icon: FiTerminal,
        accentBg: "bg-zinc-100 text-zinc-800 border-zinc-200",
        preview: {
          badge: "Quickstart",
          heading: "npx create-veltrix-app",
          summary:
            "Bootstrap authentication, billing, and webhooks in under 60 seconds.",
          metric: "12+ Official Starters",
          gradient: "from-zinc-800 via-neutral-900 to-black",
        },
      },
      {
        id: "support",
        title: "24/7 Priority Desk",
        description: "Direct Slack channels with our core engineering team.",
        href: "#support",
        icon: FiLifeBuoy,
        accentBg: "bg-rose-50 text-rose-600 border-rose-200/70",
        preview: {
          badge: "Dedicated Support",
          heading: "Direct Engineer Access",
          summary:
            "Get architecture reviews and migration assistance from the team that built the platform.",
          metric: "14 Min Avg Response",
          gradient: "from-rose-600 via-pink-700 to-slate-900",
        },
      },
      {
        id: "changelog",
        title: "Product Changelog",
        description: "Weekly feature drops, performance upgrades & fixes.",
        href: "#changelog",
        icon: FiZap,
        accentBg: "bg-cyan-50 text-cyan-600 border-cyan-200/70",
        preview: {
          badge: "Updated Weekly",
          heading: "See What Shipped This Week",
          summary:
            "Explore our latest edge runtime improvements, UI components, and SDK updates.",
          metric: "48 Releases in 2026",
          gradient: "from-cyan-600 via-sky-700 to-slate-900",
        },
      },
    ],
  },
};

const DIRECT_LINKS = [
  { label: "Customers", href: "#customers" },
  { label: "Pricing", href: "#pricing" },
];

const QUICK_SEARCH_ITEMS = [
  { title: "AI Workflow Engine", category: "Product", href: "#workflows" },
  {
    title: "Realtime Telemetry & Analytics",
    category: "Product",
    href: "#analytics",
  },
  { title: "API Documentation & SDK", category: "Resources", href: "#docs" },
  {
    title: "Enterprise Security & SOC2",
    category: "Security",
    href: "#security",
  },
  {
    title: "Plans & Transparent Pricing",
    category: "Billing",
    href: "#pricing",
  },
  { title: "Customer Case Studies", category: "Company", href: "#customers" },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function SaaSMegaNavbar() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [hoveredFeature, setHoveredFeature] = useState(
    MEGA_MENUS.Product.items[0],
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState("Product");
  const [scrolled, setScrolled] = useState(false);

  // [STATE]: Command Search Modal (Cmd+K / Ctrl+K)
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef(null);

  // [EFFECT]: Track scroll position for subtle shadow & border refinement
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // [EFFECT]: Lock body scroll when mobile menu or command modal is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

  // [EFFECT]: Global keyboard shortcuts (Cmd/Ctrl + K to search, Escape to close)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        setActiveMenu(null);
        setMobileOpen(false);
      } else if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // [EFFECT]: Auto-focus search input when command modal opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    } else {
      setSearchQuery("");
    }
  }, [searchOpen]);

  // [HANDLER]: Open mega-menu and set default featured preview card
  const handleOpenMegaMenu = (menuKey) => {
    setActiveMenu(menuKey);
    if (MEGA_MENUS[menuKey]?.items?.length) {
      setHoveredFeature(MEGA_MENUS[menuKey].items[0]);
    }
  };

  // [HANDLER]: Iframe-safe anchor click handler (prevents preview reload loops)
  const handleAnchorClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setActiveMenu(null);
      setMobileOpen(false);
      setSearchOpen(false);

      if (href === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setActiveMenu(null);
      setMobileOpen(false);
      setSearchOpen(false);
    }
  };

  // Filtered search items
  const filteredSearchItems = QUICK_SEARCH_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <>
      {/* Scoped 5px Slim Scrollbar */}
      <style>{`
        .syncxel-saas-scroll::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        .syncxel-saas-scroll::-webkit-scrollbar-track {
          background: #FFFFFF;
        }
        .syncxel-saas-scroll::-webkit-scrollbar-thumb {
          background: #0A0A0A;
          border-radius: 9999px;
        }
      `}</style>

      {/* ==================== MAIN ARCHITECTURAL HEADER ==================== */}
      <header
        onMouseLeave={() => setActiveMenu(null)}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled || activeMenu
            ? "bg-white/95 backdrop-blur-xl border-b border-zinc-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
            : "bg-white/85 backdrop-blur-md border-b border-zinc-200/60"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[70px] flex items-center justify-between gap-4">
          {/* Left: Geometric Brand Mark + Navigation */}
          <div className="flex items-center gap-8">
            <a
              href={BRAND_CONFIG.logoHref}
              onClick={(e) => handleAnchorClick(e, BRAND_CONFIG.logoHref)}
              className="flex items-center gap-2.5 group rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 shrink-0">
              <div className="w-8 h-8 rounded-lg bg-zinc-950 text-white flex items-center justify-center shadow-sm group-hover:bg-indigo-600 transition-colors duration-300">
                <FiLayers className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="font-bold text-base sm:text-lg tracking-tight text-zinc-950">
                {BRAND_CONFIG.name}
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono font-medium px-1.5 py-0.5 rounded-md bg-zinc-100 text-zinc-600 border border-zinc-200/80">
                {BRAND_CONFIG.badge}
              </span>
            </a>

            {/* Desktop Primary Navigation */}
            <nav
              aria-label="Main Navigation"
              className="hidden lg:flex items-center gap-1">
              {Object.keys(MEGA_MENUS).map((menuKey) => {
                const isOpen = activeMenu === menuKey;
                return (
                  <button
                    key={menuKey}
                    type="button"
                    onMouseEnter={() => handleOpenMegaMenu(menuKey)}
                    onClick={() =>
                      isOpen ? setActiveMenu(null) : handleOpenMegaMenu(menuKey)
                    }
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                      isOpen
                        ? "text-zinc-950 bg-zinc-100/90"
                        : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/60"
                    }`}>
                    <span>{MEGA_MENUS[menuKey].label}</span>
                    <FiChevronDown
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-zinc-900" : ""
                      }`}
                    />
                  </button>
                );
              })}

              {DIRECT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onMouseEnter={() => setActiveMenu(null)}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right: Command Search Trigger + Auth CTAs + Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Quick Command Search Pill */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open command search"
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-zinc-100/90 hover:bg-zinc-200/70 border border-zinc-200/90 text-zinc-500 hover:text-zinc-800 text-xs transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
              <FiSearch
                className="w-3.5 h-3.5 text-zinc-500"
                aria-hidden="true"
              />
              <span className="hidden sm:inline text-zinc-500">Search...</span>
              <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono font-medium text-zinc-500 bg-white rounded border border-zinc-200 shadow-2xs">
                ⌘K
              </kbd>
            </button>

            <div className="hidden sm:block h-4 w-[1px] bg-zinc-200" />

            <a
              href={BRAND_CONFIG.secondaryCta.href}
              onClick={(e) =>
                handleAnchorClick(e, BRAND_CONFIG.secondaryCta.href)
              }
              className="hidden sm:inline-flex px-3.5 py-2 rounded-lg text-sm font-medium text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
              {BRAND_CONFIG.secondaryCta.label}
            </a>

            <a
              href={BRAND_CONFIG.primaryCta.href}
              onClick={(e) =>
                handleAnchorClick(e, BRAND_CONFIG.primaryCta.href)
              }
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white bg-zinc-950 hover:bg-indigo-600 transition-all duration-200 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
              <span>{BRAND_CONFIG.primaryCta.label}</span>
              <FiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            {/* Mobile Drawer Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="saas-mobile-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-2 rounded-lg border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
              {mobileOpen ? (
                <FiX className="w-5 h-5" aria-hidden="true" />
              ) : (
                <FiMenu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* ==================== DESKTOP 2-COLUMN MEGA MENU ==================== */}
        <AnimatePresence>
          {activeMenu && MEGA_MENUS[activeMenu] && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block border-t border-zinc-200/80 bg-white shadow-[0_24px_48px_rgba(0,0,0,0.08)]">
              <div className="max-w-7xl mx-auto px-8 py-7 grid grid-cols-12 gap-8">
                {/* Left 7 Columns: Interactive Feature Links */}
                <div className="col-span-7">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-3 px-3">
                    {MEGA_MENUS[activeMenu].featuredTag}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {MEGA_MENUS[activeMenu].items.map((item) => {
                      const IconComponent = item.icon;
                      const isHovered = hoveredFeature?.id === item.id;

                      return (
                        <a
                          key={item.id}
                          href={item.href}
                          onMouseEnter={() => setHoveredFeature(item)}
                          onFocus={() => setHoveredFeature(item)}
                          onClick={(e) => handleAnchorClick(e, item.href)}
                          className={`p-3.5 rounded-xl border transition-all duration-200 flex items-start gap-3.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                            isHovered
                              ? "bg-zinc-50 border-zinc-200/90 shadow-2xs"
                              : "bg-transparent border-transparent hover:bg-zinc-50"
                          }`}>
                          <div
                            className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105 ${item.accentBg}`}>
                            <IconComponent
                              className="w-4 h-4"
                              aria-hidden="true"
                            />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 transition-colors">
                                {item.title}
                              </span>
                              <FiArrowRight
                                aria-hidden="true"
                                className="w-3.5 h-3.5 text-indigo-600 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                              />
                            </div>
                            <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Right 5 Columns: Live Hover-Reactive Spotlight Card */}
                <div className="col-span-5">
                  {hoveredFeature && (
                    <motion.div
                      key={hoveredFeature.id}
                      initial={{ opacity: 0.7, scale: 0.99 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2 }}
                      className={`h-full rounded-2xl bg-gradient-to-br ${hoveredFeature.preview.gradient} p-6 text-white flex flex-col justify-between relative overflow-hidden shadow-lg`}>
                      {/* Subtle Architectural Grid Overlay */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"
                      />

                      <div className="relative z-10">
                        <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/15">
                          {hoveredFeature.preview.badge}
                        </span>
                        <h4 className="text-lg font-bold tracking-tight mt-4">
                          {hoveredFeature.preview.heading}
                        </h4>
                        <p className="text-xs text-white/80 mt-2 leading-relaxed">
                          {hoveredFeature.preview.summary}
                        </p>
                      </div>

                      <div className="relative z-10 pt-5 mt-5 border-t border-white/15 flex items-center justify-between">
                        <span className="text-xs font-mono text-white/90">
                          {hoveredFeature.preview.metric}
                        </span>
                        <a
                          href={hoveredFeature.href}
                          onClick={(e) =>
                            handleAnchorClick(e, hoveredFeature.href)
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:underline">
                          <span>Explore</span>
                          <FiArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==================== MOBILE ACCORDION DRAWER ==================== */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="saas-mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="syncxel-saas-scroll lg:hidden bg-white border-t border-zinc-200 px-4 sm:px-6 py-5 overflow-y-auto max-h-[calc(100vh-64px)]">
              <div className="divide-y divide-zinc-100">
                {Object.keys(MEGA_MENUS).map((menuKey) => {
                  const isExpanded = mobileAccordion === menuKey;
                  return (
                    <div key={menuKey} className="py-3">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileAccordion(isExpanded ? "" : menuKey)
                        }
                        aria-expanded={isExpanded}
                        className="w-full flex items-center justify-between py-1.5 text-sm font-semibold text-zinc-900 focus:outline-none">
                        <span>{MEGA_MENUS[menuKey].label}</span>
                        <FiChevronDown
                          className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-zinc-900" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden">
                            <div className="pt-2 pb-1 space-y-1.5">
                              {MEGA_MENUS[menuKey].items.map((item) => {
                                const IconComponent = item.icon;
                                return (
                                  <a
                                    key={item.id}
                                    href={item.href}
                                    onClick={(e) =>
                                      handleAnchorClick(e, item.href)
                                    }
                                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-zinc-50 transition-colors">
                                    <div
                                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${item.accentBg}`}>
                                      <IconComponent className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <div className="text-xs font-semibold text-zinc-900">
                                        {item.title}
                                      </div>
                                      <div className="text-[11px] text-zinc-500">
                                        {item.description}
                                      </div>
                                    </div>
                                  </a>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}

                {/* Direct Links */}
                <div className="py-3 flex flex-col space-y-2">
                  {DIRECT_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleAnchorClick(e, link.href)}
                      className="py-1.5 text-sm font-semibold text-zinc-900 hover:text-indigo-600 transition-colors">
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Mobile Auth CTAs */}
              <div className="pt-4 mt-2 border-t border-zinc-200 grid grid-cols-2 gap-3">
                <a
                  href={BRAND_CONFIG.secondaryCta.href}
                  onClick={(e) =>
                    handleAnchorClick(e, BRAND_CONFIG.secondaryCta.href)
                  }
                  className="py-2.5 rounded-xl border border-zinc-200 text-center text-xs font-semibold text-zinc-800 hover:bg-zinc-50 transition-colors">
                  {BRAND_CONFIG.secondaryCta.label}
                </a>
                <a
                  href={BRAND_CONFIG.primaryCta.href}
                  onClick={(e) =>
                    handleAnchorClick(e, BRAND_CONFIG.primaryCta.href)
                  }
                  className="py-2.5 rounded-xl bg-zinc-950 text-center text-xs font-semibold text-white hover:bg-indigo-600 transition-colors">
                  {BRAND_CONFIG.primaryCta.label}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ==================== COMMAND SEARCH MODAL (⌘K) ==================== */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick Command Search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-50 bg-zinc-950/40 backdrop-blur-xs flex items-start justify-center pt-20 sm:pt-28 px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white rounded-2xl border border-zinc-200 shadow-2xl overflow-hidden">
              {/* Search Input Header */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-100">
                <FiSearch className="w-4 h-4 text-zinc-400 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Jump to product, docs, or pricing..."
                  className="w-full text-sm text-zinc-900 placeholder:text-zinc-400 bg-transparent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-100 text-zinc-500 hover:text-zinc-800 cursor-pointer">
                  ESC
                </button>
              </div>

              {/* Filtered Results */}
              <div className="syncxel-saas-scroll max-h-72 overflow-y-auto p-2">
                {filteredSearchItems.length > 0 ? (
                  filteredSearchItems.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-zinc-100/90 transition-colors group">
                      <span className="text-sm font-medium text-zinc-800 group-hover:text-indigo-600">
                        {item.title}
                      </span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-100 text-zinc-500">
                        {item.category}
                      </span>
                    </a>
                  ))
                ) : (
                  <div className="py-8 text-center text-xs text-zinc-400">
                    No matching sections found for "{searchQuery}"
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
