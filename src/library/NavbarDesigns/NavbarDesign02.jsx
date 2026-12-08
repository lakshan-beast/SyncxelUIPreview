/**
 * ============================================================================
 * Syncxel Studio — Modern Navbar Component Pack (Design 02: Web3 / Crypto Hub)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Dual-tier architectural header (Network status bar + floating tab dock)
 *   - Interactive subtab popover dropdowns with Framer Motion spring transitions
 *   - Built-in interactive Wallet Connect modal & connected account state
 *   - Mobile accordion drawer (zero overlap on small screens)
 *   - Iframe-safe anchor navigation, Escape key support & 5px custom scrollbar
 * ============================================================================
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiHomeLine,
  RiWallet3Line,
  RiExchangeLine,
  RiBarChartBoxLine,
  RiUserLine,
  RiGasStationLine,
  RiArrowDownSLine,
  RiCloseLine,
  RiCheckLine,
  RiFileCopyLine,
  RiLogoutBoxRLine,
} from "react-icons/ri";
import { SiHivemq } from "react-icons/si";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize brand, network status & navigation tabs
// ============================================================================

const BRAND_CONFIG = {
  name: "CYPHER // NEXUS",
  networkStatus: "Mainnet • Operational",
  gasFee: "12 Gwei",
  logoHref: "#top",
};

const NAV_TABS = [
  {
    label: "Home",
    icon: RiHomeLine,
    subtabs: [
      {
        name: "Terminal Dashboard",
        desc: "Real-time asset telemetry",
        href: "#dashboard",
      },
      {
        name: "Global Feed",
        desc: "On-chain transaction streams",
        href: "#feed",
      },
      {
        name: "Ecosystem Hub",
        desc: "DApps & verified protocols",
        href: "#ecosystem",
      },
    ],
  },
  {
    label: "Wallet",
    icon: RiWallet3Line,
    subtabs: [
      {
        name: "Portfolio Overview",
        desc: "Net worth & token allocations",
        href: "#portfolio",
      },
      {
        name: "Bridge & Swap",
        desc: "Cross-chain liquidity routing",
        href: "#bridge",
      },
      {
        name: "Staking Vaults",
        desc: "Earn up to 14.5% APY",
        href: "#staking",
      },
    ],
  },
  {
    label: "Trade",
    icon: RiExchangeLine,
    subtabs: [
      {
        name: "Spot Markets",
        desc: "High-speed decentralized order book",
        href: "#spot",
      },
      {
        name: "Derivatives",
        desc: "Perpetual futures with leverage",
        href: "#derivatives",
      },
      {
        name: "Liquidity Pools",
        desc: "Provide liquidity & earn fees",
        href: "#pools",
      },
    ],
  },
  {
    label: "Analytics",
    icon: RiBarChartBoxLine,
    subtabs: [
      {
        name: "Gas Tracker",
        desc: "Live network fee estimations",
        href: "#gas",
      },
      {
        name: "TVL Metrics",
        desc: "Total value locked across chains",
        href: "#tvl",
      },
      {
        name: "Smart Audits",
        desc: "Verified contract security scores",
        href: "#audits",
      },
    ],
  },
  {
    label: "Profile",
    icon: RiUserLine,
    subtabs: [
      {
        name: "Decentralized ID",
        desc: "ENS & Web3 credentials",
        href: "#did",
      },
      {
        name: "Security & Keys",
        desc: "Hardware wallet & 2FA settings",
        href: "#security",
      },
      { name: "Governance DAO", desc: "Active voting proposals", href: "#dao" },
    ],
  },
];

const WALLET_PROVIDERS = [
  {
    id: "metamask",
    name: "MetaMask",
    tag: "Popular",
    badgeColor: "bg-amber-400",
  },
  {
    id: "walletconnect",
    name: "WalletConnect",
    tag: "QR Scan",
    badgeColor: "bg-cyan-400",
  },
  {
    id: "coinbase",
    name: "Coinbase Wallet",
    tag: "Browser",
    badgeColor: "bg-blue-400",
  },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function CryptoNavbar() {
  const [activeHoverTab, setActiveHoverTab] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedTab, setMobileExpandedTab] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  // [STATE]: Interactive Wallet Connection Demo State
  // Replace with wagmi / RainbowKit / ethers hooks in production
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [connectedAddress, setConnectedAddress] = useState(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  // [EFFECT]: Subtle header condensation on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // [EFFECT]: Lock body scroll when mobile drawer or wallet modal is active
  useEffect(() => {
    const shouldLock = mobileMenuOpen || walletModalOpen;
    document.body.style.overflow = shouldLock ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, walletModalOpen]);

  // [EFFECT]: Close active overlays on Escape key press (Accessibility)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveHoverTab(null);
        setMobileMenuOpen(false);
        setWalletModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // [HANDLER]: Safe anchor navigation (prevents iframe reload loops in previews)
  const handleAnchorClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setActiveHoverTab(null);
      setMobileMenuOpen(false);

      if (href === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const targetElement = document.querySelector(href);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setActiveHoverTab(null);
      setMobileMenuOpen(false);
    }
  };

  // [HANDLER]: Simulated wallet connect / copy actions
  const handleConnectWallet = () => {
    setConnectedAddress("0x71C9...9A4E");
    setWalletModalOpen(false);
    setMobileMenuOpen(false);
  };

  const handleCopyAddress = () => {
    if (!connectedAddress) return;
    navigator.clipboard?.writeText("0x71C9482B19F304E89A4E");
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 1800);
  };

  return (
    <>
      {/* Scoped 5px Slim Scrollbar for Mobile Drawer */}
      <style>{`
        .syncxel-crypto-scroll::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        .syncxel-crypto-scroll::-webkit-scrollbar-track {
          background: #04060b;
        }
        .syncxel-crypto-scroll::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 9999px;
        }
        .syncxel-crypto-scroll::-webkit-scrollbar-thumb:hover {
          background: #22d3ee;
        }
      `}</style>

      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 text-white select-none ${
          scrolled
            ? "bg-[#04060b]/95 backdrop-blur-2xl border-b border-cyan-500/25 shadow-[0_10px_35px_rgba(0,0,0,0.65)]"
            : "bg-[#04060b]/85 backdrop-blur-xl border-b border-cyan-500/15"
        }`}>
        {/* ==================== TOP BAR: STATUS, BRAND & WALLET ==================== */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 md:py-4 flex items-center justify-between gap-3 md:border-b md:border-white/[0.06] relative">
          {/* Left: Live Network Status (Desktop Only) */}
          <div className="hidden md:flex items-center space-x-2 text-[11px] font-mono text-cyan-400 bg-cyan-950/35 px-3.5 py-1.5 rounded-full border border-cyan-500/25">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{BRAND_CONFIG.networkStatus}</span>
          </div>

          {/* Center (Desktop) / Left (Mobile): Brand Logo */}
          <a
            href={BRAND_CONFIG.logoHref}
            onClick={(e) => handleAnchorClick(e, BRAND_CONFIG.logoHref)}
            className="md:absolute md:left-1/2 md:-translate-x-1/2 flex items-center space-x-2.5 group rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 shrink-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-emerald-400 p-[1px] shadow-[0_0_20px_rgba(56,189,248,0.35)] group-hover:rotate-12 transition-transform duration-500">
              <div className="w-full h-full bg-[#04060b] rounded-[11px] flex items-center justify-center">
                <SiHivemq
                  className="w-4 h-4 text-cyan-400"
                  aria-hidden="true"
                />
              </div>
            </div>
            <span className="font-bold text-sm sm:text-base md:text-lg tracking-[0.18em] sm:tracking-[0.24em] text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-cyan-400">
              {BRAND_CONFIG.name}
            </span>
          </a>

          {/* Right: Gas Fee, Wallet CTA & Mobile Menu Trigger */}
          <div className="flex items-center space-x-2.5 sm:space-x-3 shrink-0">
            <div className="hidden lg:flex items-center space-x-1.5 text-xs font-mono text-slate-400 bg-white/[0.03] px-3 py-1.5 rounded-lg border border-white/[0.06]">
              <RiGasStationLine className="text-cyan-400" aria-hidden="true" />
              <span>{BRAND_CONFIG.gasFee}</span>
            </div>

            {/* Wallet Button (Hidden on <640px to prevent brand overlap; available inside mobile drawer) */}
            {!connectedAddress ? (
              <motion.button
                type="button"
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 0 24px rgba(56,189,248,0.4)",
                }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setWalletModalOpen(true)}
                className="hidden sm:inline-flex items-center px-4 md:px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 shadow-lg shadow-cyan-500/20 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                Connect Wallet
              </motion.button>
            ) : (
              <div className="hidden sm:flex items-center gap-1.5 bg-slate-900/90 border border-cyan-500/35 rounded-xl pl-3 pr-1.5 py-1.5 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-cyan-300">{connectedAddress}</span>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  aria-label="Copy wallet address"
                  className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
                  {copiedAddress ? (
                    <RiCheckLine className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <RiFileCopyLine className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setConnectedAddress(null)}
                  aria-label="Disconnect wallet"
                  className="p-1 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
                  <RiLogoutBoxRLine className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="crypto-mobile-drawer"
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              className="md:hidden p-2.5 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-cyan-400 hover:border-cyan-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
              <div className="w-5 h-5 flex flex-col justify-between py-0.5">
                <span
                  className={`w-full h-0.5 bg-cyan-400 rounded-full transition-transform duration-300 ${
                    mobileMenuOpen ? "rotate-45 translate-y-[7px]" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-cyan-400 rounded-full transition-opacity duration-200 ${
                    mobileMenuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-cyan-400 rounded-full transition-transform duration-300 ${
                    mobileMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* ==================== BOTTOM BAR: FLOATING TAB DOCK (DESKTOP) ==================== */}
        <div className="hidden md:flex justify-center items-center py-2.5 relative">
          <nav
            aria-label="Protocol Navigation"
            className="flex items-center space-x-1.5 bg-[#080c18]/90 backdrop-blur-xl px-2.5 py-1.5 rounded-full border border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            onMouseLeave={() => setActiveHoverTab(null)}>
            {NAV_TABS.map((tab, idx) => {
              const IconComponent = tab.icon;
              const isOpen = activeHoverTab === idx;

              return (
                <div
                  key={tab.label}
                  className="relative"
                  onMouseEnter={() => setActiveHoverTab(idx)}>
                  <button
                    type="button"
                    onClick={() => setActiveHoverTab(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    className="relative px-4 lg:px-5 py-2 text-xs font-medium uppercase tracking-widest text-slate-300 hover:text-white rounded-full transition-colors flex items-center space-x-2 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                    {/* Shared Hover Pill */}
                    {isOpen && (
                      <motion.div
                        layoutId="crypto-nav-active-pill"
                        className="absolute inset-0 bg-cyan-500/10 border border-cyan-500/25 rounded-full"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}

                    <IconComponent
                      className="relative z-10 w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform"
                      aria-hidden="true"
                    />
                    <span className="relative z-10">{tab.label}</span>
                    <RiArrowDownSLine
                      aria-hidden="true"
                      className={`relative z-10 w-3.5 h-3.5 text-slate-500 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-cyan-400" : ""
                      }`}
                    />
                  </button>

                  {/* Subtabs Popover Dropdown */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.96 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 bg-[#090e1a]/95 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] p-2.5 z-50">
                        <div className="space-y-1">
                          {tab.subtabs.map((sub) => (
                            <a
                              key={sub.name}
                              href={sub.href}
                              onClick={(e) => handleAnchorClick(e, sub.href)}
                              className="block p-3 rounded-xl bg-transparent hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/30 transition-all group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                              <div className="flex items-center justify-between">
                                <span className="font-semibold text-xs text-slate-100 group-hover:text-cyan-300 transition-colors">
                                  {sub.name}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="text-[11px] font-mono text-cyan-400/70 group-hover:translate-x-1 transition-transform">
                                  →
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                                {sub.desc}
                              </p>
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>
        </div>

        {/* ==================== MOBILE ACCORDION DRAWER ==================== */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="crypto-mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="syncxel-crypto-scroll md:hidden bg-[#060a16] border-t border-cyan-500/20 px-4 sm:px-6 py-5 space-y-4 overflow-y-auto max-h-[calc(100vh-64px)]">
              {/* Network & Gas Status Strip */}
              <div className="flex items-center justify-between text-[11px] font-mono text-cyan-400 bg-cyan-950/30 px-3.5 py-2 rounded-xl border border-cyan-500/20">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {BRAND_CONFIG.networkStatus}
                </span>
                <span>{BRAND_CONFIG.gasFee}</span>
              </div>

              {/* Accordion Navigation Categories */}
              <div className="divide-y divide-white/[0.06]">
                {NAV_TABS.map((tab, idx) => {
                  const IconComponent = tab.icon;
                  const isExpanded = mobileExpandedTab === idx;

                  return (
                    <div key={tab.label} className="py-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpandedTab(isExpanded ? -1 : idx)
                        }
                        aria-expanded={isExpanded}
                        className="w-full flex items-center justify-between py-2 text-left text-sm font-bold uppercase tracking-wider text-slate-200 hover:text-cyan-300 transition-colors focus:outline-none">
                        <span className="flex items-center space-x-2.5 text-cyan-400">
                          <IconComponent
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
                          <span className="text-white">{tab.label}</span>
                        </span>
                        <RiArrowDownSLine
                          className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
                            isExpanded ? "rotate-180 text-cyan-400" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden">
                            <div className="pl-4 mt-1.5 mb-2 space-y-2 border-l border-cyan-500/25 ml-2">
                              {tab.subtabs.map((sub) => (
                                <a
                                  key={sub.name}
                                  href={sub.href}
                                  onClick={(e) =>
                                    handleAnchorClick(e, sub.href)
                                  }
                                  className="block py-1.5 px-2.5 rounded-lg hover:bg-cyan-500/10 transition-colors">
                                  <div className="text-xs font-semibold text-slate-100">
                                    {sub.name}
                                  </div>
                                  <div className="text-[11px] text-slate-400">
                                    {sub.desc}
                                  </div>
                                </a>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Mobile Wallet Connect Action */}
              <div className="pt-3 border-t border-white/10">
                {!connectedAddress ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setWalletModalOpen(true);
                    }}
                    className="w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 text-center shadow-lg cursor-pointer">
                    Connect Wallet
                  </button>
                ) : (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-cyan-500/30 text-xs font-mono">
                    <span className="flex items-center gap-2 text-cyan-300">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      {connectedAddress}
                    </span>
                    <button
                      type="button"
                      onClick={() => setConnectedAddress(null)}
                      className="text-rose-400 hover:underline text-[11px] uppercase">
                      Disconnect
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ==================== WALLET CONNECT MODAL ==================== */}
      <AnimatePresence>
        {walletModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Connect Web3 Wallet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWalletModalOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-[#090e1a] border border-cyan-500/30 rounded-2xl p-5 shadow-2xl text-white">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div>
                  <h3 className="text-sm font-bold tracking-wide text-white">
                    Connect Wallet
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Select a Web3 provider to continue
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWalletModalOpen(false)}
                  aria-label="Close wallet modal"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer">
                  <RiCloseLine className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 space-y-2.5">
                {WALLET_PROVIDERS.map((provider) => (
                  <button
                    key={provider.id}
                    type="button"
                    onClick={handleConnectWallet}
                    className="w-full flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] hover:bg-cyan-500/10 border border-white/[0.08] hover:border-cyan-500/40 transition-all group cursor-pointer">
                    <span className="flex items-center gap-3">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${provider.badgeColor}`}
                      />
                      <span className="text-xs font-semibold text-slate-100 group-hover:text-cyan-300">
                        {provider.name}
                      </span>
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/[0.06] text-slate-400">
                      {provider.tag}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
