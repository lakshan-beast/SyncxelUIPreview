// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   FaTimes,
//   FaArrowRight,
//   FaCheck,
//   FaApple,
//   FaGoogle,
//   FaKey,
//   FaEnvelope,
//   FaLock,
//   FaFingerprint,
// } from "react-icons/fa";

// export default function MinimalZenAuth({ isOpen = true, onClose }) {
//   const [tab, setTab] = useState("signin"); // 'signin' | 'register'
//   const [authMethod, setAuthMethod] = useState("password"); // 'password' | 'magic' | 'passkey'
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isSubmitted, setIsSubmitted] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setIsSubmitted(true);
//     setTimeout(() => {
//       if (onClose) onClose();
//     }, 2200);
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto">
//       {/* Subtle Ambient Background Glow */}
//       <div className="absolute w-[400px] h-[400px] bg-white/[0.02] rounded-full blur-[100px] pointer-events-none" />

//       {/* Main Zen Monolith Card */}
//       <motion.div
//         initial={{ scale: 0.96, opacity: 0, y: 10 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.96, opacity: 0, y: 10 }}
//         className="relative w-full max-w-md bg-[#141416] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-y-auto max-h-[92vh]">
//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="absolute top-6 right-6 z-20 p-2 rounded-full text-zinc-500 hover:text-white hover:bg-white/5 transition cursor-pointer">
//           <FaTimes className="w-4 h-4" />
//         </button>

//         {/* Brand Slug */}
//         <div className="flex items-center space-x-2 mb-8">
//           <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
//           <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-400">
//             Zenith // Secure Identity
//           </span>
//         </div>

//         {!isSubmitted ? (
//           <div>
//             {/* Pill Tab Switcher */}
//             <div className="relative flex p-1 bg-zinc-900/90 rounded-full border border-white/5 mb-8">
//               <button
//                 type="button"
//                 onClick={() => setTab("signin")}
//                 className={`relative flex-1 py-2.5 text-xs font-mono transition-colors z-10 cursor-pointer ${tab === "signin" ? "text-black font-semibold" : "text-zinc-400 hover:text-zinc-200"}`}>
//                 Sign In
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setTab("register")}
//                 className={`relative flex-1 py-2.5 text-xs font-mono transition-colors z-10 cursor-pointer ${tab === "register" ? "text-black font-semibold" : "text-zinc-400 hover:text-zinc-200"}`}>
//                 Create Account
//               </button>

//               {/* Sliding Pill Background */}
//               <motion.div
//                 layout
//                 transition={{ type: "spring", stiffness: 300, damping: 30 }}
//                 className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-full shadow-sm"
//                 style={{ left: tab === "signin" ? "4px" : "calc(50% + 2px)" }}
//               />
//             </div>

//             {/* Auth Method Toggle Bar */}
//             <div className="grid grid-cols-3 gap-2 mb-6">
//               <button
//                 type="button"
//                 onClick={() => setAuthMethod("password")}
//                 className={`py-2 text-[11px] font-mono rounded-xl border transition cursor-pointer ${authMethod === "password" ? "border-white/20 bg-white/5 text-white" : "border-transparent text-zinc-500 hover:text-zinc-300"}`}>
//                 Password
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setAuthMethod("magic")}
//                 className={`py-2 text-[11px] font-mono rounded-xl border transition cursor-pointer ${authMethod === "magic" ? "border-white/20 bg-white/5 text-white" : "border-transparent text-zinc-500 hover:text-zinc-300"}`}>
//                 Magic Link
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setAuthMethod("passkey")}
//                 className={`py-2 text-[11px] font-mono rounded-xl border transition cursor-pointer ${authMethod === "passkey" ? "border-white/20 bg-white/5 text-white" : "border-transparent text-zinc-500 hover:text-zinc-300"}`}>
//                 Passkey
//               </button>
//             </div>

//             {/* Form Fields */}
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div className="space-y-3">
//                 <div className="relative">
//                   <FaEnvelope className="absolute left-4 top-3.5 w-4 h-4 text-zinc-500" />
//                   <input
//                     type="email"
//                     required
//                     placeholder="name@domain.com"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     className="w-full bg-zinc-900/60 border border-white/10 rounded-2xl px-12 py-3.5 text-white text-xs font-mono placeholder-zinc-600 focus:outline-none focus:border-white/40 transition"
//                   />
//                 </div>

//                 {authMethod === "password" && (
//                   <div className="relative">
//                     <FaLock className="absolute left-4 top-3.5 w-4 h-4 text-zinc-500" />
//                     <input
//                       type="password"
//                       required
//                       placeholder="••••••••••••"
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       className="w-full bg-zinc-900/60 border border-white/10 rounded-2xl px-12 py-3.5 text-white text-xs font-mono placeholder-zinc-600 focus:outline-none focus:border-white/40 transition"
//                     />
//                   </div>
//                 )}
//               </div>

//               {/* Action Button */}
//               <button
//                 type="submit"
//                 className="w-full py-4 rounded-2xl bg-white text-black font-semibold text-xs flex items-center justify-center space-x-2 hover:bg-zinc-200 transition cursor-pointer shadow-lg shadow-white/5 mt-2">
//                 <span>
//                   {tab === "signin"
//                     ? "Authenticate Session"
//                     : "Initialize Account"}
//                 </span>
//                 <FaArrowRight className="w-3.5 h-3.5" />
//               </button>
//             </form>

//             {/* Divider */}
//             <div className="relative my-6 text-center">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-white/5" />
//               </div>
//               <span className="relative px-3 bg-[#141416] text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
//                 or continue with
//               </span>
//             </div>

//             {/* Modern Social & Passkey Buttons */}
//             <div className="grid grid-cols-3 gap-2.5">
//               <button
//                 type="button"
//                 className="py-3 bg-zinc-900/60 hover:bg-zinc-900 border border-white/5 rounded-2xl text-xs text-zinc-300 flex items-center justify-center space-x-2 cursor-pointer transition">
//                 <FaApple className="w-4 h-4 text-white" />
//               </button>
//               <button
//                 type="button"
//                 className="py-3 bg-zinc-900/60 hover:bg-zinc-900 border border-white/5 rounded-2xl text-xs text-zinc-300 flex items-center justify-center space-x-2 cursor-pointer transition">
//                 <FaGoogle className="w-4 h-4 text-white" />
//               </button>
//               <button
//                 type="button"
//                 className="py-3 bg-zinc-900/60 hover:bg-zinc-900 border border-white/5 rounded-2xl text-xs text-zinc-300 flex items-center justify-center space-x-2 cursor-pointer transition">
//                 <FaFingerprint className="w-4 h-4 text-white" />
//               </button>
//             </div>
//           </div>
//         ) : (
//           <motion.div
//             initial={{ scale: 0.8, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             className="py-12 text-center space-y-3">
//             <div className="w-14 h-14 bg-white/10 border border-white/20 text-white rounded-full flex items-center justify-center mx-auto shadow-sm">
//               <FaCheck className="w-6 h-6" />
//             </div>
//             <h3 className="text-lg font-bold text-white tracking-wider">
//               SECURE SESSION ESTABLISHED
//             </h3>
//             <p className="text-[11px] font-mono text-zinc-500">
//               Redirecting to encrypted workspace...
//             </p>
//           </motion.div>
//         )}

//         {/* Footer Note */}
//         <div className="text-[10px] font-mono text-zinc-600 text-center pt-8">
//           Quiet Luxury Security Protocol v4.2
//         </div>
//       </motion.div>
//     </div>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Complete Auth Flows Pack (Design 01: Quiet Luxury Zen)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Monochrome Quiet-Luxury identity card with spring-animated mode switchers
 *   - 3 Authentication methods: Password, Passwordless Magic Link & WebAuthn Passkey
 *   - Built-in inline "Forgot Password?" recovery view & live Password Strength meter
 *   - Interactive OAuth provider handshakes (Apple, Google, Biometric Passkey)
 *   - Dual-mode support: works standalone on /login pages OR as an overlay modal
 * ============================================================================
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiArrowRight,
  FiArrowLeft,
  FiCheck,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiShield,
  FiRefreshCw,
} from "react-icons/fi";
import { FaApple, FaGoogle, FaFingerprint } from "react-icons/fa6";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize brand slug, copy & OAuth providers
// ============================================================================

const AUTH_CONFIG = {
  brandSlug: "Zenith // Secure Identity",
  protocolFooter: "Quiet Luxury Security Protocol v4.2",
  signInTitle: "Welcome back",
  signInSubtitle: "Authenticate to access your encrypted workspace.",
  registerTitle: "Create your identity",
  registerSubtitle: "Provision a new workspace account in seconds.",
  forgotTitle: "Reset access key",
  forgotSubtitle: "Enter your registered email to receive a recovery link.",
};

const AUTH_METHODS = [
  { id: "password", label: "Password" },
  { id: "magic", label: "Magic Link" },
  { id: "passkey", label: "Passkey" },
];

const SOCIAL_PROVIDERS = [
  { id: "apple", name: "Apple", icon: FaApple },
  { id: "google", name: "Google", icon: FaGoogle },
  { id: "biometric", name: "Passkey", icon: FaFingerprint },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function MinimalZenAuth({
  isModal = false,
  isOpen = true,
  onClose,
}) {
  const [tab, setTab] = useState("signin"); // "signin" | "register"
  const [authMethod, setAuthMethod] = useState("password"); // "password" | "magic" | "passkey"
  const [viewState, setViewState] = useState("form"); // "form" | "forgot" | "success"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [successDetails, setSuccessDetails] = useState({
    title: "SECURE SESSION ESTABLISHED",
    subtitle: "Redirecting to encrypted workspace...",
  });

  // [EFFECT]: Support Escape key dismissal when used in modal mode
  useEffect(() => {
    if (!isModal || !isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && onClose) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModal, isOpen, onClose]);

  if (isModal && !isOpen) return null;

  // [HELPER]: Compute password strength score (0 to 3)
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: "" };
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
    const labels = ["Weak", "Fair", "Good", "Strong"];
    return { score, label: labels[score] };
  };

  const strength = getPasswordStrength(password);

  // [HANDLER]: Main sign-in / registration / magic link submission
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (isLoading) return;
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (authMethod === "magic") {
        setSuccessDetails({
          title: "MAGIC LINK DISPATCHED",
          subtitle: `Check ${email || "your inbox"} for a 1-click sign-in link.`,
        });
      } else if (tab === "register") {
        setSuccessDetails({
          title: "IDENTITY INITIALIZED",
          subtitle: "Your workspace keys have been provisioned.",
        });
      } else {
        setSuccessDetails({
          title: "SECURE SESSION ESTABLISHED",
          subtitle: "Redirecting to encrypted workspace...",
        });
      }
      setViewState("success");
    }, 650);
  };

  // [HANDLER]: Simulated WebAuthn Passkey or OAuth Provider authentication
  const handleInstantAuth = (providerLabel) => {
    if (isLoading) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSuccessDetails({
        title: `${providerLabel.toUpperCase()} VERIFIED`,
        subtitle: "Cryptographic handshake complete.",
      });
      setViewState("success");
    }, 650);
  };

  // [HANDLER]: Password recovery email submission
  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (isLoading || !email.trim()) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSuccessDetails({
        title: "RECOVERY LINK SENT",
        subtitle: `Password reset instructions sent to ${email}.`,
      });
      setViewState("success");
    }, 600);
  };

  // [HANDLER]: Reset flow back to initial state
  const handleResetDemo = () => {
    setViewState("form");
    setPassword("");
    setShowPassword(false);
  };

  const wrapperClasses = isModal
    ? "fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto"
    : "relative min-h-screen w-full flex items-center justify-center bg-[#070709] p-4 sm:p-6 overflow-hidden";

  return (
    <div className={`${wrapperClasses} font-sans select-none`}>
      {/* Subtle Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] bg-white/[0.025] rounded-full blur-[120px] pointer-events-none"
      />

      {/* ==================== MAIN ZEN MONOLITH CARD ==================== */}
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0, y: 12 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md bg-[#111114] border border-white/10 rounded-3xl p-6 sm:p-9 shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden">
        {/* Optional Modal Close Button */}
        {isModal && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close authentication modal"
            className="absolute top-6 right-6 z-20 p-2 rounded-full text-zinc-500 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40">
            <FiX className="w-4 h-4" />
          </button>
        )}

        {/* Brand Header Slug */}
        <div className="flex items-center space-x-2.5 mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-zinc-400">
            {AUTH_CONFIG.brandSlug}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {/* ==================== VIEW 1: PRIMARY SIGN IN / REGISTER ==================== */}
          {viewState === "form" && (
            <motion.div
              key="auth-form-view"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.22 }}>
              {/* Dynamic Heading */}
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  {tab === "signin"
                    ? AUTH_CONFIG.signInTitle
                    : AUTH_CONFIG.registerTitle}
                </h1>
                <p className="text-xs text-zinc-400 mt-1">
                  {tab === "signin"
                    ? AUTH_CONFIG.signInSubtitle
                    : AUTH_CONFIG.registerSubtitle}
                </p>
              </div>

              {/* Primary Mode Pill Switcher (Sign In vs Create Account) */}
              <div
                role="tablist"
                aria-label="Authentication mode"
                className="relative flex p-1 bg-zinc-900/95 rounded-full border border-white/[0.07] mb-6">
                {[
                  { id: "signin", label: "Sign In" },
                  { id: "register", label: "Create Account" },
                ].map((item) => {
                  const isActive = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setTab(item.id)}
                      className={`relative flex-1 py-2.5 text-xs font-mono transition-colors z-10 cursor-pointer focus:outline-none ${
                        isActive
                          ? "text-zinc-950 font-bold"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}>
                      {isActive && (
                        <motion.div
                          layoutId="zen-auth-main-pill"
                          className="absolute inset-0 bg-white rounded-full shadow-xs -z-10"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Auth Method Selector Bar (Password / Magic Link / Passkey) */}
              <div
                role="tablist"
                aria-label="Verification method"
                className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-black/40 border border-white/[0.06] mb-6">
                {AUTH_METHODS.map((method) => {
                  const isSelected = authMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setAuthMethod(method.id)}
                      className={`relative py-2 text-[11px] font-mono rounded-xl transition-colors z-10 cursor-pointer ${
                        isSelected
                          ? "text-white font-semibold"
                          : "text-zinc-500 hover:text-zinc-300"
                      }`}>
                      {isSelected && (
                        <motion.div
                          layoutId="zen-auth-method-pill"
                          className="absolute inset-0 bg-white/[0.08] border border-white/15 rounded-xl -z-10"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                        />
                      )}
                      {method.label}
                    </button>
                  );
                })}
              </div>

              {/* Conditional Auth Method Body */}
              {authMethod === "passkey" ? (
                <div className="rounded-2xl bg-zinc-900/60 border border-white/10 p-6 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-white/[0.05] border border-white/15 flex items-center justify-center text-white">
                    <FaFingerprint className="w-7 h-7 animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-sm font-semibold text-white">
                      Biometric / Hardware Passkey
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Verify your identity using Touch ID, Face ID, or a FIDO2
                      USB security key.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => handleInstantAuth("Passkey")}
                    className="w-full py-3.5 rounded-2xl bg-white hover:bg-zinc-200 disabled:opacity-60 text-zinc-950 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer">
                    <span>
                      {isLoading
                        ? "Verifying Biometrics..."
                        : "Verify with Passkey"}
                    </span>
                    {!isLoading && <FiArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="space-y-3">
                    {/* Email Field */}
                    <div className="relative">
                      <label htmlFor="zen-auth-email" className="sr-only">
                        Work or personal email
                      </label>
                      <FiMail
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="zen-auth-email"
                        type="email"
                        required
                        placeholder="name@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-zinc-900/70 border border-white/10 rounded-2xl pl-11 pr-4 py-3.5 text-white text-xs font-mono placeholder-zinc-600 focus:outline-none focus:border-white/45 transition-colors"
                      />
                    </div>

                    {/* Password Field (Shown only in password mode) */}
                    {authMethod === "password" ? (
                      <div className="space-y-2">
                        <div className="relative">
                          <label
                            htmlFor="zen-auth-password"
                            className="sr-only">
                            Password
                          </label>
                          <FiLock
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none"
                            aria-hidden="true"
                          />
                          <input
                            id="zen-auth-password"
                            type={showPassword ? "text" : "password"}
                            required
                            placeholder="••••••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-zinc-900/70 border border-white/10 rounded-2xl pl-11 pr-20 py-3.5 text-white text-xs font-mono placeholder-zinc-600 focus:outline-none focus:border-white/45 transition-colors"
                          />

                          {/* Show/Hide Password + Forgot Trigger */}
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setShowPassword((prev) => !prev)}
                              aria-label={
                                showPassword ? "Hide password" : "Show password"
                              }
                              className="p-1.5 text-zinc-500 hover:text-white transition-colors cursor-pointer">
                              {showPassword ? (
                                <FiEyeOff className="w-3.5 h-3.5" />
                              ) : (
                                <FiEye className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Sub-bar: Forgot Password (Sign In) OR Strength Meter (Register) */}
                        {tab === "signin" ? (
                          <div className="flex justify-end px-1">
                            <button
                              type="button"
                              onClick={() => setViewState("forgot")}
                              className="text-[11px] font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer">
                              Forgot password?
                            </button>
                          </div>
                        ) : (
                          password.length > 0 && (
                            <div className="px-1 pt-1 space-y-1">
                              <div className="grid grid-cols-3 gap-1.5">
                                {[1, 2, 3].map((level) => (
                                  <div
                                    key={level}
                                    className={`h-1 rounded-full transition-colors ${
                                      strength.score >= level
                                        ? strength.score === 3
                                          ? "bg-emerald-400"
                                          : strength.score === 2
                                            ? "bg-amber-400"
                                            : "bg-rose-400"
                                        : "bg-zinc-800"
                                    }`}
                                  />
                                ))}
                              </div>
                              <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                                <span>Password strength</span>
                                <span className="text-zinc-300">
                                  {strength.label}
                                </span>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    ) : (
                      <p className="text-[11px] font-mono text-zinc-400 px-1">
                        We’ll send a 1-click encrypted login link to your inbox.
                      </p>
                    )}
                  </div>

                  {/* Primary Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3.5 rounded-2xl bg-white hover:bg-zinc-200 disabled:opacity-60 text-zinc-950 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-white/5 mt-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                    <span>
                      {isLoading
                        ? "Authenticating..."
                        : authMethod === "magic"
                          ? "Send Magic Link"
                          : tab === "signin"
                            ? "Authenticate Session"
                            : "Initialize Account"}
                    </span>
                    {!isLoading && <FiArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </form>
              )}

              {/* Divider */}
              <div className="relative my-6 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/[0.07]" />
                </div>
                <span className="relative px-3 bg-[#111114] text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                  or continue with
                </span>
              </div>

              {/* OAuth & Biometric Quick Buttons */}
              <div className="grid grid-cols-3 gap-2.5">
                {SOCIAL_PROVIDERS.map((provider) => {
                  const IconComponent = provider.icon;
                  return (
                    <button
                      key={provider.id}
                      type="button"
                      disabled={isLoading}
                      onClick={() => handleInstantAuth(provider.name)}
                      aria-label={`Continue with ${provider.name}`}
                      title={`Continue with ${provider.name}`}
                      className="py-3 bg-zinc-900/70 hover:bg-zinc-800/90 border border-white/[0.08] hover:border-white/20 rounded-2xl text-xs text-zinc-300 flex items-center justify-center gap-2 cursor-pointer transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40">
                      <IconComponent className="w-4 h-4 text-white" />
                      <span className="hidden sm:inline font-mono text-[11px]">
                        {provider.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ==================== VIEW 2: FORGOT PASSWORD RECOVERY ==================== */}
          {viewState === "forgot" && (
            <motion.div
              key="auth-forgot-view"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22 }}
              className="space-y-5">
              <button
                type="button"
                onClick={() => setViewState("form")}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer">
                <FiArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Sign In</span>
              </button>

              <div>
                <h2 className="text-xl font-bold text-white">
                  {AUTH_CONFIG.forgotTitle}
                </h2>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  {AUTH_CONFIG.forgotSubtitle}
                </p>
              </div>

              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <div className="relative">
                  <label htmlFor="zen-forgot-email" className="sr-only">
                    Account email
                  </label>
                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
                  <input
                    id="zen-forgot-email"
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-900/70 border border-white/10 rounded-2xl pl-11 pr-4 py-3.5 text-white text-xs font-mono placeholder-zinc-600 focus:outline-none focus:border-white/45 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-2xl bg-white hover:bg-zinc-200 disabled:opacity-60 text-zinc-950 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer">
                  <span>
                    {isLoading ? "Dispatching..." : "Send Recovery Link"}
                  </span>
                  {!isLoading && <FiArrowRight className="w-3.5 h-3.5" />}
                </button>
              </form>
            </motion.div>
          )}

          {/* ==================== VIEW 3: SUCCESS CONFIRMATION ==================== */}
          {viewState === "success" && (
            <motion.div
              key="auth-success-view"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="py-10 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-500/15 border border-emerald-400/35 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <FiCheck className="w-6 h-6" />
              </div>

              <div className="space-y-1.5">
                <h2 className="text-base sm:text-lg font-bold text-white tracking-wider">
                  {successDetails.title}
                </h2>
                <p className="text-xs font-mono text-zinc-400 max-w-xs mx-auto leading-relaxed">
                  {successDetails.subtitle}
                </p>
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[11px] font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer">
                  <FiRefreshCw className="w-3 h-3" />
                  <span>Reset Auth State</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Security Protocol Stamp */}
        <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-zinc-600 text-center pt-7 mt-6 border-t border-white/[0.05]">
          <FiShield className="w-3 h-3 text-zinc-500" aria-hidden="true" />
          <span>{AUTH_CONFIG.protocolFooter}</span>
        </div>
      </motion.div>
    </div>
  );
}
