// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import LandingPreviewPage from "./pages/LandingPreviewPage";

// import SecurityWrapper from "./components/SecutrityWrapper";

// import NavbarPreviewPage from "./pages/NavbarsPreviewPage";
// import HeroPreviewPage from "./pages/HeroPreviewPage";
// import AuthPreviewPage from "./pages/AuthPreviewPage";
// import FeaturesPreviewPage from "./pages/FeaturesPreviewPage";
// import PricingPreviewPage from "./pages/PricingPreviewPage";
// import TestimonialsPreviewPage from "./pages/TestimonialsPreviewPage";
// import FAQPreviewPage from "./pages/FaqPreviewPage";
// import FooterPreviewPage from "./pages/FooterPreviewPage";
// import CTAPreviewPage from "./pages/CTAPreviewPage";

// import DevelopingPage from "./pages/DevelopingPage";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <SecurityWrapper />
//       <Routes>
//         <Route path="/" element={<Navigate to="/footers" replace />} />

//         {/* Preview Routes */}
//         <Route path="/navbars" element={<NavbarPreviewPage />} />
//         <Route path="/hero" element={<HeroPreviewPage />} />
//         <Route path="/auth" element={<AuthPreviewPage />} />
//         <Route path="/features" element={<FeaturesPreviewPage />} />
//         <Route path="/pricing" element={<PricingPreviewPage />} />
//         <Route path="/testimonials" element={<TestimonialsPreviewPage />} />
//         <Route path="/faq" element={<FAQPreviewPage />} />
//         <Route path="/footers" element={<FooterPreviewPage />} />
//         <Route path="/cta" element={<CTAPreviewPage />} />

//         <Route path="/landing" element={<LandingPreviewPage />} />

//         <Route path="*" element={<DevelopingPage />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import SecurityWrapper from "./components/SecutrityWrapper";

// import LandingPreviewPage from "./pages/LandingPreviewPage";
// import NavbarPreviewPage from "./pages/NavbarsPreviewPage";
// import HeroPreviewPage from "./pages/HeroPreviewPage";
// import AuthPreviewPage from "./pages/AuthPreviewPage";
// import FeaturesPreviewPage from "./pages/FeaturesPreviewPage";
// import PricingPreviewPage from "./pages/PricingPreviewPage";
// import TestimonialsPreviewPage from "./pages/TestimonialsPreviewPage";
// import FAQPreviewPage from "./pages/FaqPreviewPage";
// import FooterPreviewPage from "./pages/FooterPreviewPage";
// import CTAPreviewPage from "./pages/CTAPreviewPage";
// import DevelopingPage from "./pages/DevelopingPage";
// import PageNotFound from "./pages/PageNotFound";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <SecurityWrapper />

//       <Routes>
//         {/* Default Route */}
//         <Route path="/" element={<Navigate to="/footers" replace />} />

//         {/* Component Pack Previews */}
//         <Route path="/navbars" element={<NavbarPreviewPage />} />
//         <Route path="/hero" element={<HeroPreviewPage />} />
//         <Route path="/auth" element={<AuthPreviewPage />} />
//         <Route path="/features" element={<FeaturesPreviewPage />} />
//         <Route path="/pricing" element={<PricingPreviewPage />} />
//         <Route path="/testimonials" element={<TestimonialsPreviewPage />} />
//         <Route path="/faq" element={<FAQPreviewPage />} />
//         <Route path="/footers" element={<FooterPreviewPage />} />
//         <Route path="/cta" element={<CTAPreviewPage />} />
//         <Route path="/landing" element={<LandingPreviewPage />} />

//         {/* Under Development */}
//         <Route path="/developing" element={<DevelopingPage />} />

//         {/* 404 */}
//         <Route path="*" element={<PageNotFound />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// import React from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";
// import SecurityWrapper from "./components/SecutrityWrapper";
// import PackPreviewPage from "./pages/PackPreviewPage";

// export default function App() {
//   return (
//     <SecurityWrapper>
//       <Router>
//         <Routes>
//           <Route path="/" element={<Navigate to="/footers" replace />} />
//           <Route path="/:slug" element={<PackPreviewPage />} />
//           <Route path="*" element={<Navigate to="/footers" replace />} />
//         </Routes>
//       </Router>
//     </SecurityWrapper>
//   );
// }

import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import SecurityWrapper from "./components/SecutrityWrapper";
import PackPreviewPage from "./pages/PackPreviewPage";

export default function App() {
  return (
    <SecurityWrapper>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/navbars" replace />} />
          <Route path="/:slug" element={<PackPreviewPage />} />
          <Route path="*" element={<Navigate to="/navbars" replace />} />
        </Routes>
      </Router>
    </SecurityWrapper>
  );
}
