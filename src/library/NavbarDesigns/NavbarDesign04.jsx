/**
 * ============================================================================
 * Syncxel Studio — Modern Navbar Component Pack (Design 04: E-Commerce Store)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Swiss industrial-minimalist storefront header (Warm Stone & Signal Orange)
 *   - Dismissible announcement bar with smooth cycling promos
 *   - Visual Product Mega-Menu with self-contained SVG hardware renders & Quick-Add
 *   - Full working Slide-Over Shopping Bag drawer (qty +/-, free shipping bar, subtotal)
 *   - Live instant product search overlay, mobile drawer & 5px slim scrollbar
 * ============================================================================
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiMenu,
  FiX,
  FiChevronDown,
  FiPlus,
  FiMinus,
  FiTrash2,
  FiArrowRight,
  FiCheckCircle,
} from "react-icons/fi";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize store brand, promos, products & links
// ============================================================================

const STORE_CONFIG = {
  brandName: "MONO // LAB",
  freeShippingThreshold: 250,
  currency: "$",
  logoHref: "#top",
  promos: [
    "Complimentary Express Shipping on orders over $250",
    "New Release: Studio Monitor MK-II — Limited First Batch",
    "2-Year International Hardware Warranty included on all gear",
  ],
};

const STORE_PRODUCTS = [
  {
    id: "prod-headphones",
    name: "Studio ANC-01",
    category: "Audio",
    price: 189,
    tag: "Bestseller",
    swatch: "#18181b",
    href: "#anc-01",
    visualType: "headphones",
  },
  {
    id: "prod-macropad",
    name: "Tactile Deck R2",
    category: "Workspace",
    price: 129,
    tag: "New",
    swatch: "#ea580c",
    href: "#tactile-deck",
    visualType: "macropad",
  },
  {
    id: "prod-speaker",
    name: "FieldCube Mini",
    category: "Audio",
    price: 149,
    tag: "Restocked",
    swatch: "#52525b",
    href: "#fieldcube",
    visualType: "speaker",
  },
  {
    id: "prod-charger",
    name: "GaN Core 140W",
    category: "Power",
    price: 79,
    tag: "Essential",
    swatch: "#d4d4d8",
    href: "#gan-core",
    visualType: "charger",
  },
];

const NAV_LINKS = [
  { label: "New Arrivals", href: "#new-arrivals" },
  { label: "Audio", href: "#audio" },
  { label: "Workspace", href: "#workspace" },
  { label: "Journal", href: "#journal" },
];

// ============================================================================
// [2] SELF-CONTAINED VECTOR HARDWARE RENDERS (Zero external broken images)
// ============================================================================

function ProductIllustration({ type }) {
  switch (type) {
    case "headphones":
      return (
        <svg viewBox="0 0 80 64" className="w-16 h-12" fill="none">
          <path
            d="M18 36V28C18 15.85 27.85 6 40 6C52.15 6 62 15.85 62 28V36"
            stroke="#18181b"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="12" y="32" width="12" height="22" rx="6" fill="#18181b" />
          <rect x="56" y="32" width="12" height="22" rx="6" fill="#18181b" />
          <circle cx="18" cy="43" r="2" fill="#ea580c" />
          <circle cx="62" cy="43" r="2" fill="#ea580c" />
        </svg>
      );
    case "macropad":
      return (
        <svg viewBox="0 0 80 64" className="w-16 h-12" fill="none">
          <rect x="14" y="12" width="52" height="40" rx="8" fill="#18181b" />
          <rect x="21" y="19" width="10" height="10" rx="2.5" fill="#ea580c" />
          <rect x="35" y="19" width="10" height="10" rx="2.5" fill="#3f3f46" />
          <rect x="49" y="19" width="10" height="10" rx="2.5" fill="#3f3f46" />
          <rect x="21" y="33" width="10" height="10" rx="2.5" fill="#3f3f46" />
          <rect x="35" y="33" width="24" height="10" rx="2.5" fill="#f4f4f5" />
        </svg>
      );
    case "speaker":
      return (
        <svg viewBox="0 0 80 64" className="w-16 h-12" fill="none">
          <rect x="20" y="10" width="40" height="44" rx="8" fill="#27272a" />
          <circle cx="40" cy="24" r="5" fill="#71717a" />
          <circle
            cx="40"
            cy="40"
            r="9"
            fill="#18181b"
            stroke="#ea580c"
            strokeWidth="2"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 64" className="w-16 h-12" fill="none">
          <rect x="22" y="14" width="36" height="36" rx="7" fill="#18181b" />
          <rect x="30" y="23" width="8" height="3" rx="1.5" fill="#ea580c" />
          <rect x="30" y="30" width="8" height="3" rx="1.5" fill="#a1a1aa" />
          <circle cx="48" cy="28" r="2.5" fill="#22c55e" />
        </svg>
      );
  }
}

// ============================================================================
// [3] MAIN COMPONENT LOGIC
// ============================================================================

export default function StorefrontNavbar() {
  const [promoVisible, setPromoVisible] = useState(true);
  const [promoIndex, setPromoIndex] = useState(0);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState(null);

  // [STATE]: Interactive Shopping Bag initialized with 1 sample item
  const [cartItems, setCartItems] = useState([
    { ...STORE_PRODUCTS[0], quantity: 1 },
  ]);

  const searchInputRef = useRef(null);

  // [EFFECT]: Auto-cycle top promo announcements every 4.5 seconds
  useEffect(() => {
    if (!promoVisible) return;
    const interval = setInterval(() => {
      setPromoIndex((prev) => (prev + 1) % STORE_CONFIG.promos.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [promoVisible]);

  // [EFFECT]: Lock body scroll when Cart Drawer or Mobile Menu is active
  useEffect(() => {
    const shouldLock = cartOpen || mobileMenuOpen;
    document.body.style.overflow = shouldLock ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, mobileMenuOpen]);

  // [EFFECT]: Escape key closes all overlays & drawers (Accessibility)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setShopMenuOpen(false);
        setSearchOpen(false);
        setCartOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // [EFFECT]: Focus search input when search overlay opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    } else {
      setSearchQuery("");
    }
  }, [searchOpen]);

  // [HANDLER]: Iframe-safe anchor navigation
  const handleAnchorClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setShopMenuOpen(false);
      setSearchOpen(false);
      setMobileMenuOpen(false);

      if (href === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setShopMenuOpen(false);
      setSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  // [HANDLER]: Cart operations (Add, Increment/Decrement, Remove)
  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });

    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1100);
  };

  const handleUpdateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Derived Cart Totals
  const totalCartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const remainingForFreeShipping = Math.max(
    0,
    STORE_CONFIG.freeShippingThreshold - cartSubtotal,
  );
  const shippingProgress = Math.min(
    100,
    (cartSubtotal / STORE_CONFIG.freeShippingThreshold) * 100,
  );

  // Filtered Search Results
  const filteredProducts = STORE_PRODUCTS.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <>
      {/* Scoped 5px Slim Scrollbar */}
      <style>{`
        .syncxel-store-scroll::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        .syncxel-store-scroll::-webkit-scrollbar-track {
          background: #FFFFFF;
        }
        .syncxel-store-scroll::-webkit-scrollbar-thumb {
          background: #0A0A0A;
          border-radius: 9999px;
        }
      `}</style>

      {/* ==================== STICKY STOREFRONT HEADER ==================== */}
      <header
        onMouseLeave={() => setShopMenuOpen(false)}
        className="fixed top-0 left-0 w-full z-50 bg-[#FAFAF9]/95 backdrop-blur-xl border-b border-stone-200/90 text-zinc-900 select-none">
        {/* Top Announcement Bar */}
        <AnimatePresence>
          {promoVisible && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-zinc-950 text-stone-100 overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between text-[11px] font-mono tracking-wide">
                <span className="hidden sm:inline text-orange-500 uppercase">
                  ● Live Dispatch
                </span>

                <div className="mx-auto text-center truncate px-2">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={promoIndex}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="inline-block">
                      {STORE_CONFIG.promos[promoIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={() => setPromoVisible(false)}
                  aria-label="Dismiss announcement"
                  className="text-stone-400 hover:text-white p-1 transition-colors cursor-pointer shrink-0">
                  <FiX className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Navigation Row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[68px] flex items-center justify-between gap-4">
          {/* Left: Industrial Geometric Logo */}
          <a
            href={STORE_CONFIG.logoHref}
            onClick={(e) => handleAnchorClick(e, STORE_CONFIG.logoHref)}
            className="flex items-center gap-2.5 group rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 shrink-0">
            <span className="w-3 h-3 rounded-xs bg-orange-600 group-hover:rotate-45 transition-transform duration-300" />
            <span className="font-mono font-bold text-base sm:text-lg tracking-[0.2em] text-zinc-950">
              {STORE_CONFIG.brandName}
            </span>
          </a>

          {/* Center: Store Categories (Desktop) */}
          <nav
            aria-label="Store Categories"
            className="hidden lg:flex items-center gap-1">
            <button
              type="button"
              onMouseEnter={() => setShopMenuOpen(true)}
              onClick={() => setShopMenuOpen((prev) => !prev)}
              aria-expanded={shopMenuOpen}
              aria-haspopup="true"
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors flex items-center gap-1.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 ${
                shopMenuOpen
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-700 hover:text-zinc-950 hover:bg-stone-200/70"
              }`}>
              <span>Shop All</span>
              <FiChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  shopMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setShopMenuOpen(false)}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest text-zinc-600 hover:text-zinc-950 hover:bg-stone-200/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600">
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Search, Account, Live Bag & Mobile Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Search Toggle */}
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setShopMenuOpen(false);
              }}
              aria-label="Search store catalog"
              className={`p-2.5 rounded-full transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 ${
                searchOpen
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-700 hover:bg-stone-200/70"
              }`}>
              {searchOpen ? (
                <FiX className="w-4 h-4" />
              ) : (
                <FiSearch className="w-4 h-4" />
              )}
            </button>

            {/* Account Link */}
            <a
              href="#account"
              onClick={(e) => handleAnchorClick(e, "#account")}
              aria-label="Customer Account"
              className="hidden sm:inline-flex p-2.5 rounded-full text-zinc-700 hover:bg-stone-200/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600">
              <FiUser className="w-4 h-4" />
            </a>

            {/* Shopping Bag Trigger with Live Counter Badge */}
            <button
              type="button"
              onClick={() => {
                setCartOpen(true);
                setShopMenuOpen(false);
                setSearchOpen(false);
              }}
              aria-label={`Open shopping bag with ${totalCartCount} items`}
              className="inline-flex items-center gap-2 pl-3.5 pr-2.5 py-2 rounded-full bg-zinc-950 hover:bg-orange-600 text-white text-xs font-mono font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600">
              <FiShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Bag</span>
              <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-white text-zinc-950 text-[11px] font-bold flex items-center justify-center">
                {totalCartCount}
              </span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="store-mobile-drawer"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-2.5 rounded-full border border-stone-300 bg-white text-zinc-900 hover:bg-stone-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600">
              {mobileMenuOpen ? (
                <FiX className="w-4 h-4" />
              ) : (
                <FiMenu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* ==================== INSTANT SEARCH BAR DROPDOWN ==================== */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-stone-200 bg-white overflow-hidden shadow-lg">
              <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
                <div className="flex items-center gap-3 border-b-2 border-zinc-950 pb-2">
                  <FiSearch className="w-4 h-4 text-orange-600 shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search hardware, audio, workspace..."
                    className="w-full text-sm font-medium text-zinc-900 placeholder:text-zinc-400 bg-transparent focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="text-xs font-mono text-zinc-400 hover:text-zinc-900 cursor-pointer">
                      CLEAR
                    </button>
                  )}
                </div>

                {/* Live Filtered Product Pills */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          handleAddToCart(product);
                          setSearchOpen(false);
                          setCartOpen(true);
                        }}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-100 hover:bg-zinc-950 text-zinc-800 hover:text-white text-xs transition-colors cursor-pointer">
                        <span className="font-semibold">{product.name}</span>
                        <span className="font-mono text-[11px] opacity-70">
                          {STORE_CONFIG.currency}
                          {product.price}
                        </span>
                      </button>
                    ))
                  ) : (
                    <span className="text-xs text-zinc-400 py-1">
                      No hardware matched "{searchQuery}"
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==================== DESKTOP VISUAL SHOP MEGA-MENU ==================== */}
        <AnimatePresence>
          {shopMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block border-t border-stone-200 bg-white shadow-[0_24px_48px_rgba(0,0,0,0.08)]">
              <div className="max-w-7xl mx-auto px-8 py-7">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                    Featured Hardware Releases
                  </span>
                  <a
                    href="#catalog"
                    onClick={(e) => handleAnchorClick(e, "#catalog")}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 hover:text-orange-600 transition-colors">
                    <span>View Full Catalog</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {STORE_PRODUCTS.map((product) => {
                    const isAdded = justAddedId === product.id;

                    return (
                      <div
                        key={product.id}
                        className="group rounded-2xl bg-[#FAFAF9] border border-stone-200/90 hover:border-zinc-900 p-4 flex flex-col justify-between transition-all duration-200">
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white border border-stone-200 text-zinc-600">
                              {product.tag}
                            </span>
                            <span
                              className="w-3 h-3 rounded-full border border-black/15"
                              style={{ backgroundColor: product.swatch }}
                              title="Finish Swatch"
                            />
                          </div>

                          {/* Self-contained Hardware Visual */}
                          <a
                            href={product.href}
                            onClick={(e) => handleAnchorClick(e, product.href)}
                            className="h-24 rounded-xl bg-white border border-stone-200/70 flex items-center justify-center mb-3 group-hover:scale-[1.02] transition-transform">
                            <ProductIllustration type={product.visualType} />
                          </a>

                          <div className="text-[10px] font-mono uppercase text-zinc-400">
                            {product.category}
                          </div>
                          <a
                            href={product.href}
                            onClick={(e) => handleAnchorClick(e, product.href)}
                            className="text-sm font-bold text-zinc-950 hover:text-orange-600 transition-colors block mt-0.5">
                            {product.name}
                          </a>
                        </div>

                        <div className="pt-3 mt-3 border-t border-stone-200/80 flex items-center justify-between">
                          <span className="font-mono text-sm font-bold text-zinc-900">
                            {STORE_CONFIG.currency}
                            {product.price}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleAddToCart(product)}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-mono font-semibold transition-all cursor-pointer ${
                              isAdded
                                ? "bg-emerald-600 text-white"
                                : "bg-zinc-950 hover:bg-orange-600 text-white"
                            }`}>
                            {isAdded ? (
                              <>
                                <FiCheckCircle className="w-3 h-3" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <FiPlus className="w-3 h-3" />
                                <span>Add</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==================== MOBILE STORE DRAWER ==================== */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="store-mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="syncxel-store-scroll lg:hidden bg-white border-t border-stone-200 px-4 sm:px-6 py-5 overflow-y-auto max-h-[calc(100vh-100px)]">
              <div className="space-y-2 pb-4 border-b border-stone-200">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="block py-2 text-base font-bold uppercase tracking-wider text-zinc-900 hover:text-orange-600 transition-colors">
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="pt-4">
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-3">
                  Quick Add Hardware
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {STORE_PRODUCTS.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-200">
                      <div>
                        <div className="text-xs font-bold text-zinc-900">
                          {product.name}
                        </div>
                        <div className="text-[11px] font-mono text-zinc-500">
                          {STORE_CONFIG.currency}
                          {product.price}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className="px-3 py-1.5 rounded-full bg-zinc-950 hover:bg-orange-600 text-white text-[11px] font-mono font-semibold cursor-pointer">
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ==================== SLIDE-OVER SHOPPING BAG DRAWER ==================== */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end">
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between text-zinc-900">
              {/* Cart Header + Free Shipping Progress */}
              <div className="p-5 border-b border-stone-200">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-sm uppercase tracking-wider">
                    Your Bag ({totalCartCount})
                  </span>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    aria-label="Close shopping bag"
                    className="p-2 rounded-full hover:bg-stone-100 text-zinc-600 cursor-pointer">
                    <FiX className="w-4 h-4" />
                  </button>
                </div>

                {/* Free Shipping Progress Indicator */}
                <div className="mt-4 bg-stone-50 p-3 rounded-xl border border-stone-200/80">
                  <p className="text-xs text-zinc-700 font-medium">
                    {remainingForFreeShipping === 0 ? (
                      <span className="text-emerald-700 font-semibold">
                        You unlocked Complimentary Express Shipping!
                      </span>
                    ) : (
                      <>
                        Add{" "}
                        <span className="font-mono font-bold text-zinc-950">
                          {STORE_CONFIG.currency}
                          {remainingForFreeShipping}
                        </span>{" "}
                        more for free shipping
                      </>
                    )}
                  </p>
                  <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden mt-2">
                    <div
                      className="h-full bg-orange-600 transition-all duration-300 rounded-full"
                      style={{ width: `${shippingProgress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Cart Items List */}
              <div className="syncxel-store-scroll flex-1 overflow-y-auto p-5 space-y-3">
                {cartItems.length > 0 ? (
                  cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#FAFAF9] border border-stone-200">
                      <div className="w-16 h-14 rounded-xl bg-white border border-stone-200 flex items-center justify-center shrink-0">
                        <ProductIllustration type={item.visualType} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-zinc-950 truncate">
                          {item.name}
                        </h4>
                        <p className="text-xs font-mono text-zinc-500 mt-0.5">
                          {STORE_CONFIG.currency}
                          {item.price} each
                        </p>

                        <div className="inline-flex items-center gap-2 mt-2 bg-white border border-stone-200 rounded-full px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="p-1 text-zinc-600 hover:text-zinc-950 cursor-pointer">
                            <FiMinus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono font-bold min-w-[16px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(item.id, 1)}
                            aria-label="Increase quantity"
                            className="p-1 text-zinc-600 hover:text-zinc-950 cursor-pointer">
                            <FiPlus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between self-stretch">
                        <span className="font-mono text-sm font-bold text-zinc-950">
                          {STORE_CONFIG.currency}
                          {item.price * item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 text-zinc-400 hover:text-rose-600 transition-colors cursor-pointer">
                          <FiTrash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <FiShoppingBag className="w-8 h-8 text-zinc-300 mb-3" />
                    <p className="text-sm font-semibold text-zinc-700">
                      Your bag is empty
                    </p>
                    <p className="text-xs text-zinc-400 mt-1">
                      Open "Shop All" in the navbar to add gear.
                    </p>
                  </div>
                )}
              </div>

              {/* Cart Footer / Checkout CTA */}
              <div className="p-5 border-t border-stone-200 bg-[#FAFAF9]">
                <div className="flex items-center justify-between text-sm mb-4">
                  <span className="text-zinc-600 font-medium">Subtotal</span>
                  <span className="font-mono text-lg font-bold text-zinc-950">
                    {STORE_CONFIG.currency}
                    {cartSubtotal}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={cartItems.length === 0}
                  onClick={() => setCartOpen(false)}
                  className="w-full py-3.5 rounded-full bg-zinc-950 hover:bg-orange-600 disabled:bg-zinc-300 text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed">
                  <span>Proceed to Checkout</span>
                  <FiArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
