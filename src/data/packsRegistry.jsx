export const UI_PACKS_META = [
  {
    id: "navbar-pack-01",
    slug: "navbars",
    title: "Modern Navbar Component Pack",
    category: "Navbars",
    price: "$14",
    sales: "Best Seller",
    description:
      "5 Production-ready React & Tailwind navbars featuring a live-preview SaaS Mega-Menu, ⌘K Command Search, E-Commerce Slide-Over Bag, Web3 Wallet Modal, and Luxury Editorial Drawer.",
    checkoutUrl: "https://syncxel.lemonsqueezy.com/buy/navbar-pack-id",
  },
  {
    id: "hero-pack-01",
    slug: "hero",
    title: "High-Converting Hero Sections Pack",
    category: "Hero Sections",
    price: "$15",
    sales: "Best Seller",
    description:
      "5 Production-ready React & Tailwind hero sections featuring an Obsidian SaaS Command Stage, Light-Mode Fintech Split Hero, Live AI Prompt-to-UI Workbench, Hypercar Wind-Tunnel Configurator, and Luxury Esports Championship Stage.",
    checkoutUrl: "https://syncxel.lemonsqueezy.com/buy/hero-pack-id",
  },
  {
    id: "auth-pack-01",
    slug: "auth",
    title: "Complete Auth Flows Pack",
    category: "Authentication",
    price: "$19",
    sales: "Trending",
    description:
      "5 Production-ready React & Tailwind authentication systems featuring Password/Magic-Link/Passkey login, Light Glass multi-step onboarding, 6-digit 2FA OTP & FaceID gate, Telemetry HUD rings, and Enterprise workspace provisioning.",
    checkoutUrl: "https://syncxel.lemonsqueezy.com/buy/auth-pack-id",
  },
  {
    id: "feature-pack-01",
    slug: "features",
    title: "Bento Grid & Feature Sections Pack",
    category: "Features",
    price: "$16",
    sales: "New",
    description:
      "5 Production-ready React & Tailwind feature sections including a Cursor-Tracking Spotlight Bento, Light Scroll-Story with live UI stages, Edge-Faded Marquee Stream, Interactive Token/RBAC Tabs, and Glass Telemetry Metrics.",
    checkoutUrl: "https://syncxel.lemonsqueezy.com/buy/feature-pack-id",
  },
  {
    id: "pricing-pack-01",
    slug: "pricing",
    title: "Dynamic Pricing Tables Pack",
    category: "Pricing & Tables",
    price: "$16",
    sales: "Popular",
    description:
      "5 Production-ready React & Tailwind pricing systems featuring a Fanned Studio Deck, Monthly/Yearly SaaS Toggle, Enterprise Comparison Matrix, Interactive Seat/Add-On Bento Builder, and Lifetime Pass Vault.",
    checkoutUrl: "https://syncxel.lemonsqueezy.com/buy/pricing-pack-id",
  },
  {
    id: "testimonials-pack-01",
    slug: "testimonials",
    title: "Social Proof & Testimonials Pack",
    category: "Testimonials",
    price: "$12",
    sales: "New",
    description:
      "Production-ready React & Tailwind social proof systems featuring a Split-Stage Impact Carousel, Light-Mode Masonry Wall of Love with persona filters, Interactive Cinema Video Stories, and an Executive Logo-Switcher Spotlight.",
    checkoutUrl: "https://syncxel.lemonsqueezy.com/buy/testimonials-pack-id",
  },
  {
    id: "faq-pack-01",
    slug: "faq",
    title: "Interactive FAQ Accordions Pack",
    category: "FAQ",
    price: "$12",
    sales: "Essential",
    description:
      "5 Production-ready React & Tailwind FAQ systems featuring live keyword search, Bento topic cards, sticky SaaS split layouts, deep-link sharing, and an interactive AI chat FAQ.",
    checkoutUrl: "https://syncxel.lemonsqueezy.com/buy/faq-pack-id",
  },
  {
    id: "footer-pack-01",
    slug: "footers",
    title: "Supreme Footer Component Pack",
    category: "Footers",
    price: "$12",
    sales: "Popular",
    description:
      "5 Production-ready React & Tailwind footers featuring interactive live timezone clocks, CLI copy widgets, system uptime telemetry, newsletter validation, and oversized editorial watermarks.",
    checkoutUrl: "https://syncxel.lemonsqueezy.com/buy/footer-pack-id",
  },

  // {
  //   id: "cta-pack-01",
  //   slug: "cta",
  //   title: "High-Converting CTA Sections Pack",
  //   category: "CTA Sections",
  //   price: "$12",
  //   sales: "New",
  //   description:
  //     "Bold call-to-action banners, gradient panels, split layouts, and newsletter capture sections designed to turn visitors into customers.",
  //   checkoutUrl: "https://syncxel.lemonsqueezy.com/buy/cta-pack-id",
  // },
  // {
  //   id: "landing-pack-01",
  //   slug: "landing",
  //   title: "Full Landing Page Architectures Pack",
  //   category: "Landing Pages",
  //   price: "$24",
  //   sales: "Complete",
  //   description:
  //     "End-to-end multi-section landing page layouts combining hero, features, social proof, pricing, and footer blocks.",
  //   checkoutUrl: "https://syncxel.lemonsqueezy.com/buy/landing-pack-id",
  // },
];

// Lazy loaders: පරිශීලකයා බලන pack එකේ designs 5 විතරක් memory එකට load කරනවා
const DESIGN_LOADERS = {
  navbars: async () => {
    const [d1, d2, d3, d4, d5] = await Promise.all([
      import("../library/NavbarDesigns/NavbarDesign01"),
      import("../library/NavbarDesigns/NavbarDesign02"),
      import("../library/NavbarDesigns/NavbarDesign03"),
      import("../library/NavbarDesigns/NavbarDesign04"),
      import("../library/NavbarDesigns/NavbarDesign05"),
    ]);
    return [
      { id: "navbar-01", title: "Navbar Design 01", Component: d1.default },
      { id: "navbar-02", title: "Navbar Design 02", Component: d2.default },
      { id: "navbar-03", title: "Navbar Design 03", Component: d3.default },
      { id: "navbar-04", title: "Navbar Design 04", Component: d4.default },
      { id: "navbar-05", title: "Navbar Design 05", Component: d5.default },
    ];
  },
  hero: async () => {
    const [d1, d2, d3, d4, d5] = await Promise.all([
      import("../library/HeroDesigns/HeroDesign01"),
      import("../library/HeroDesigns/HeroDesign02"),
      import("../library/HeroDesigns/HeroDesign03"),
      import("../library/HeroDesigns/HeroDesign04"),
      import("../library/HeroDesigns/HeroDesign05"),
    ]);
    return [
      { id: "hero-01", title: "Hero Design 01", Component: d1.default },
      { id: "hero-02", title: "Hero Design 02", Component: d2.default },
      { id: "hero-03", title: "Hero Design 03", Component: d3.default },
      { id: "hero-04", title: "Hero Design 04", Component: d4.default },
      { id: "hero-05", title: "Hero Design 05", Component: d5.default },
    ];
  },
  auth: async () => {
    const [d1, d2, d3, d4, d5] = await Promise.all([
      import("../library/AuthDesigns/AuthDesign01"),
      import("../library/AuthDesigns/AuthDesign02"),
      import("../library/AuthDesigns/AuthDesign03"),
      import("../library/AuthDesigns/AuthDesign04"),
      import("../library/AuthDesigns/AuthDesign05"),
    ]);
    return [
      { id: "auth-01", title: "Auth Flow 01", Component: d1.default },
      { id: "auth-02", title: "Auth Flow 02", Component: d2.default },
      { id: "auth-03", title: "Auth Flow 03", Component: d3.default },
      { id: "auth-04", title: "Auth Flow 04", Component: d4.default },
      { id: "auth-05", title: "Auth Flow 05", Component: d5.default },
    ];
  },
  features: async () => {
    const [d1, d2, d3, d4, d5] = await Promise.all([
      import("../library/FeaturesDesigns/FeaturesDesign01"),
      import("../library/FeaturesDesigns/FeaturesDesign02"),
      import("../library/FeaturesDesigns/FeaturesDesign03"),
      import("../library/FeaturesDesigns/FeaturesDesign04"),
      import("../library/FeaturesDesigns/FeaturesDesign05"),
    ]);
    return [
      { id: "features-01", title: "Features Design 01", Component: d1.default },
      { id: "features-02", title: "Features Design 02", Component: d2.default },
      { id: "features-03", title: "Features Design 03", Component: d3.default },
      { id: "features-04", title: "Features Design 04", Component: d4.default },
      { id: "features-05", title: "Features Design 05", Component: d5.default },
    ];
  },
  pricing: async () => {
    const [d1, d2, d3, d4, d5] = await Promise.all([
      import("../library/PricingDesigns/PricingDesign01"),
      import("../library/PricingDesigns/PricingDesign02"),
      import("../library/PricingDesigns/PricingDesign03"),
      import("../library/PricingDesigns/PricingDesign04"),
      import("../library/PricingDesigns/PricingDesign05"),
    ]);
    return [
      { id: "pricing-01", title: "Pricing Design 01", Component: d1.default },
      { id: "pricing-02", title: "Pricing Design 02", Component: d2.default },
      { id: "pricing-03", title: "Pricing Design 03", Component: d3.default },
      { id: "pricing-04", title: "Pricing Design 04", Component: d4.default },
      { id: "pricing-05", title: "Pricing Design 05", Component: d5.default },
    ];
  },
  testimonials: async () => {
    const [d1, d2, d3, d4, d5] = await Promise.all([
      import("../library/TestimonialsDesigns/TestimonialsDesign01"),
      import("../library/TestimonialsDesigns/TestimonialsDesign02"),
      import("../library/TestimonialsDesigns/TestimonialsDesign03"),
      import("../library/TestimonialsDesigns/TestimonialsDesign04"),
      import("../library/TestimonialsDesigns/TestimonialsDesign05"),
    ]);
    return [
      {
        id: "testimonials-01",
        title: "Testimonials Design 01",
        Component: d1.default,
      },
      {
        id: "testimonials-02",
        title: "Testimonials Design 02",
        Component: d2.default,
      },
      {
        id: "testimonials-03",
        title: "Testimonials Design 03",
        Component: d3.default,
      },
      {
        id: "testimonials-04",
        title: "Testimonials Design 04",
        Component: d4.default,
      },
      {
        id: "testimonials-05",
        title: "Testimonials Design 05",
        Component: d5.default,
      },
    ];
  },
  faq: async () => {
    const [d1, d2, d3, d4, d5] = await Promise.all([
      import("../library/FaqDesigns/FaqDesign01"),
      import("../library/FaqDesigns/FaqDesign02"),
      import("../library/FaqDesigns/FaqDesign03"),
      import("../library/FaqDesigns/FaqDesign04"),
      import("../library/FaqDesigns/FaqDesign05"),
    ]);
    return [
      { id: "faq-01", title: "FAQ Accordion 01", Component: d1.default },
      { id: "faq-02", title: "FAQ Accordion 02", Component: d2.default },
      { id: "faq-03", title: "FAQ Accordion 03", Component: d3.default },
      { id: "faq-04", title: "FAQ Accordion 04", Component: d4.default },
      { id: "faq-05", title: "FAQ Accordion 05", Component: d5.default },
    ];
  },
  footers: async () => {
    const [d1, d2, d3, d4, d5] = await Promise.all([
      import("../library/FootersDesigns/FooterDesign01"),
      import("../library/FootersDesigns/FooterDesign02"),
      import("../library/FootersDesigns/FooterDesign03"),
      import("../library/FootersDesigns/FooterDesign04"),
      import("../library/FootersDesigns/FooterDesign05"),
    ]);
    return [
      { id: "footer-01", title: "Footer Design 01", Component: d1.default },
      { id: "footer-02", title: "Footer Design 02", Component: d2.default },
      { id: "footer-03", title: "Footer Design 03", Component: d3.default },
      { id: "footer-04", title: "Footer Design 04", Component: d4.default },
      { id: "footer-05", title: "Footer Design 05", Component: d5.default },
    ];
  },
  // cta: async () => {
  //   const [d1, d2, d3, d4, d5] = await Promise.all([
  //     import("../library/CTADesigns/CTADesign01"),
  //     import("../library/CTADesigns/CTADesign02"),
  //     import("../library/CTADesigns/CTADesign03"),
  //     import("../library/CTADesigns/CTADesign04"),
  //     import("../library/CTADesigns/CTADesign05"),
  //   ]);
  //   return [
  //     { id: "cta-01", title: "CTA Banner 01", Component: d1.default },
  //     { id: "cta-02", title: "CTA Banner 02", Component: d2.default },
  //     { id: "cta-03", title: "CTA Banner 03", Component: d3.default },
  //     { id: "cta-04", title: "CTA Banner 04", Component: d4.default },
  //     { id: "cta-05", title: "CTA Banner 05", Component: d5.default },
  //   ];
  // },
  // landing: async () => {
  //   const [d1, d2, d3, d4, d5] = await Promise.all([
  //     import("../library/LandingPagesDesigns/LandingDesign01"),
  //     import("../library/LandingPagesDesigns/LandingDesign02"),
  //     import("../library/LandingPagesDesigns/LandingDesign03"),
  //     import("../library/LandingPagesDesigns/LandingDesign04"),
  //     import("../library/LandingPagesDesigns/LandingDesign05"),
  //   ]);
  //   return [
  //     { id: "landing-01", title: "Landing Architecture 01", Component: d1.default },
  //     { id: "landing-02", title: "Landing Architecture 02", Component: d2.default },
  //     { id: "landing-03", title: "Landing Architecture 03", Component: d3.default },
  //     { id: "landing-04", title: "Landing Architecture 04", Component: d4.default },
  //     { id: "landing-05", title: "Landing Architecture 05", Component: d5.default },
  //   ];
  // },
};

export async function loadPackDesigns(slug) {
  const loader = DESIGN_LOADERS[slug];
  if (!loader) return [];
  return loader();
}
