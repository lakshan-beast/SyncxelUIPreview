// import React, { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   FaShieldAlt,
//   FaKey,
//   FaRedo,
//   FaCheckCircle,
//   FaTimes,
//   FaFingerprint,
//   FaMobileAlt,
//   FaLock,
//   FaCoins,
// } from "react-icons/fa";

// export default function ObsidianVaultOTP({ isOpen = true, onClose }) {
//   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
//   const [status, setStatus] = useState("idle"); // 'idle' | 'shake' | 'success'
//   const [timer, setTimer] = useState(59);
//   const [channel, setChannel] = useState("hardware"); // 'hardware' | 'sms' | 'biometric'
//   const inputRefs = useRef([]);

//   // Correct verification code for testing (e.g., 777777)
//   const CORRECT_OTP = "777777";

//   useEffect(() => {
//     let interval;
//     if (timer > 0) {
//       interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
//     }
//     return () => clearInterval(interval);
//   }, [timer]);

//   const handleChange = (value, index) => {
//     if (isNaN(value)) return;
//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);

//     if (value && index < 5) {
//       inputRefs.current[index + 1]?.focus();
//     }

//     if (newOtp.every((digit) => digit !== "")) {
//       verifyVaultKey(newOtp.join(""));
//     }
//   };

//   const handleKeyDown = (e, index) => {
//     if (e.key === "Backspace" && !otp[index] && index > 0) {
//       inputRefs.current[index - 1]?.focus();
//     }
//   };

//   const verifyVaultKey = (code) => {
//     if (code === CORRECT_OTP) {
//       setStatus("success");
//       setTimeout(() => {
//         if (onClose) onClose();
//       }, 2200);
//     } else {
//       setStatus("shake");
//       setTimeout(() => {
//         setStatus("idle");
//         setOtp(["", "", "", "", "", ""]);
//         inputRefs.current[0]?.focus();
//       }, 600);
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 overflow-hidden">
//       {/* Background Luxury Gold Particles / Lines */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.04)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

//       <motion.div
//         initial={{ scale: 0.95, opacity: 0, y: 20 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.95, opacity: 0, y: 20 }}
//         className="relative w-full max-w-md bg-[#09090b] border border-amber-500/20 rounded-3xl p-6 sm:p-8 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.9)]">
//         {/* Top Gold Accent Border Line */}
//         <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="absolute top-6 right-6 z-20 p-2.5 rounded-full bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition cursor-pointer">
//           <FaTimes className="w-4 h-4" />
//         </button>

//         {/* Header Vault HUD */}
//         <div className="flex items-center space-x-2 mb-6">
//           <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_10px_rgba(251,191,36,0.8)]" />
//           <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400/80">
//             Obsidian Vault // Secure Cryptographic Gate
//           </span>
//         </div>

//         {/* Title */}
//         <div className="mb-6 text-center sm:text-left">
//           <h2 className="text-xl sm:text-2xl font-serif text-white tracking-tight flex items-center gap-2">
//             Vault Authorization <FaCoins className="w-4 h-4 text-amber-400" />
//           </h2>
//           <p className="text-xs font-mono text-zinc-400 mt-1">
//             Authorize transaction with your 6-digit hardware key token.
//           </p>
//         </div>

//         {/* OTP Input Boxes with Shake / Scale Animation */}
//         <motion.div
//           animate={status === "shake" ? { x: [-10, 10, -10, 10, 0] } : { x: 0 }}
//           transition={{ duration: 0.4 }}
//           className="flex justify-between gap-2 mb-6">
//           {otp.map((digit, index) => {
//             const isFilled = digit !== "";
//             let borderStyle = "border-zinc-800 bg-zinc-900/60 text-white";

//             if (status === "success") {
//               borderStyle =
//                 "border-amber-400 bg-amber-400/10 text-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.3)] scale-105";
//             } else if (status === "shake") {
//               borderStyle =
//                 "border-rose-500 bg-rose-500/10 text-rose-500 shadow-[0_0_25px_rgba(244,63,94,0.3)]";
//             } else if (isFilled) {
//               borderStyle = "border-amber-500/50 bg-amber-500/5 text-amber-300";
//             }

//             return (
//               <input
//                 key={index}
//                 ref={(el) => (inputRefs.current[index] = el)}
//                 type="text"
//                 maxLength={1}
//                 value={digit}
//                 onChange={(e) => handleChange(e.target.value, index)}
//                 onKeyDown={(e) => handleKeyDown(e, index)}
//                 className={`w-11 h-14 sm:w-12 sm:h-16 text-center text-xl font-mono font-bold rounded-2xl border-2 transition-all duration-300 focus:outline-none ${borderStyle}`}
//               />
//             );
//           })}
//         </motion.div>

//         {/* Feedback Messages */}
//         <div className="h-6 mb-4 text-center">
//           {status === "shake" && (
//             <span className="text-xs font-mono text-rose-500 animate-pulse">
//               ✖ Cryptographic mismatch. (Hint: 777777)
//             </span>
//           )}
//           {status === "success" && (
//             <span className="text-xs font-mono text-amber-400 animate-bounce">
//               ✔ Key verified. Vault unlocked successfully.
//             </span>
//           )}
//         </div>

//         {/* Resend Timer */}
//         <div className="flex items-center justify-between text-xs font-mono mb-6 pb-6 border-b border-zinc-900">
//           <span className="text-zinc-500">
//             {timer > 0
//               ? `New token in 00:${timer < 10 ? `0${timer}` : timer}`
//               : "Token expired."}
//           </span>
//           <button
//             disabled={timer > 0}
//             onClick={() => setTimer(59)}
//             className={`flex items-center space-x-1.5 transition cursor-pointer ${timer > 0 ? "text-zinc-600 cursor-not-allowed" : "text-amber-400 hover:text-amber-300"}`}>
//             <FaRedo className="w-3 h-3" />
//             <span>Regenerate Token</span>
//           </button>
//         </div>

//         {/* Try Another Way Section */}
//         <div className="space-y-3">
//           <span className="text-[10px] uppercase font-mono text-zinc-500 tracking-wider">
//             Alternate Security Vectors
//           </span>
//           <div className="grid grid-cols-3 gap-2">
//             <button
//               onClick={() => setChannel("hardware")}
//               className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-mono transition cursor-pointer ${channel === "hardware" ? "border-amber-400 bg-amber-400/10 text-amber-400" : "border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700"}`}>
//               <FaKey className="w-4 h-4 mb-1.5" />
//               <span>YubiKey</span>
//             </button>
//             <button
//               onClick={() => setChannel("sms")}
//               className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-mono transition cursor-pointer ${channel === "sms" ? "border-amber-400 bg-amber-400/10 text-amber-400" : "border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700"}`}>
//               <FaMobileAlt className="w-4 h-4 mb-1.5" />
//               <span>Secure SMS</span>
//             </button>
//             <button
//               onClick={() => setChannel("biometric")}
//               className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-mono transition cursor-pointer ${channel === "biometric" ? "border-amber-400 bg-amber-400/10 text-amber-400" : "border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700"}`}>
//               <FaFingerprint className="w-4 h-4 mb-1.5" />
//               <span>FaceID</span>
//             </button>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Complete Auth Flows Pack (Design 03: Obsidian Vault 2FA)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Luxury Obsidian & Gold cryptographic 2FA / OTP verification gate
 *   - Full 6-digit clipboard paste support, ArrowLeft/Right focus & mobile numeric pad
 *   - Interactive Security Vector switcher (Authenticator Key, Secure SMS & FaceID)
 *   - Shake error feedback, one-click demo code auto-fill & replayable unlock state
 *   - Dual-mode support: standalone full-page view OR dismissible overlay modal
 * ============================================================================
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiShield,
  FiKey,
  FiRefreshCw,
  FiCheckCircle,
  FiX,
  FiSmartphone,
  FiLock,
  FiAlertCircle,
  FiZap,
} from "react-icons/fi";
import { FaFingerprint } from "react-icons/fa6";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize vault copy, demo code & 2FA channels
// ============================================================================

const VAULT_CONFIG = {
  eyebrow: "Obsidian Vault // Cryptographic Gate",
  title: "Vault Authorization",
  demoCode: "777777",
  timerSeconds: 59,
  footerNote: "FIDO2 & TOTP RFC-6238 Hardware Verified",
};

const SECURITY_VECTORS = [
  {
    id: "hardware",
    label: "Authenticator",
    icon: FiKey,
    instruction:
      "Enter the 6-digit rolling token from your authenticator app or hardware key.",
    destinationBadge: "TOTP Device • Primary",
  },
  {
    id: "sms",
    label: "Secure SMS",
    icon: FiSmartphone,
    instruction:
      "Enter the 6-digit one-time passcode dispatched via encrypted SMS relay.",
    destinationBadge: "Sent to +1 (•••) •••-4892",
  },
  {
    id: "biometric",
    label: "FaceID",
    icon: FaFingerprint,
    instruction:
      "Authenticate using your device's built-in biometric enclave or Touch ID sensor.",
    destinationBadge: "WebAuthn Passkey Ready",
  },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function ObsidianVaultOTP({
  isModal = false,
  isOpen = true,
  onClose,
}) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [status, setStatus] = useState("idle"); // "idle" | "shake" | "success"
  const [timer, setTimer] = useState(VAULT_CONFIG.timerSeconds);
  const [channel, setChannel] = useState("hardware"); // "hardware" | "sms" | "biometric"
  const [isScanningBiometric, setIsScanningBiometric] = useState(false);
  const inputRefs = useRef([]);

  const activeVector =
    SECURITY_VECTORS.find((v) => v.id === channel) || SECURITY_VECTORS[0];

  // [EFFECT]: Countdown timer for token regeneration
  useEffect(() => {
    if (timer <= 0 || status === "success") return;
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timer, status]);

  // [EFFECT]: Escape key support in modal mode
  useEffect(() => {
    if (!isModal || !isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape" && onClose) onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isModal, isOpen, onClose]);

  if (isModal && !isOpen) return null;

  // [HELPER]: Verify 6-digit code against demo OTP
  const verifyVaultCode = (code) => {
    if (code === VAULT_CONFIG.demoCode) {
      setStatus("success");
    } else {
      setStatus("shake");
      setTimeout(() => {
        setStatus("idle");
        setOtp(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
      }, 650);
    }
  };

  // [HANDLER]: Single digit input change
  const handleDigitChange = (rawVal, index) => {
    const cleaned = rawVal.replace(/\D/g, "");
    if (!cleaned && rawVal !== "") return;

    const digit = cleaned.slice(-1);
    const updatedOtp = [...otp];
    updatedOtp[index] = digit;
    setOtp(updatedOtp);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (updatedOtp.every((d) => d !== "")) {
      verifyVaultCode(updatedOtp.join(""));
    }
  };

  // [HANDLER]: Full 6-digit clipboard paste support
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedDigits = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedDigits) return;

    const nextOtp = ["", "", "", "", "", ""];
    pastedDigits.split("").forEach((char, idx) => {
      nextOtp[idx] = char;
    });
    setOtp(nextOtp);

    const focusIdx = Math.min(pastedDigits.length, 5);
    inputRefs.current[focusIdx]?.focus();

    if (pastedDigits.length === 6) {
      verifyVaultCode(pastedDigits);
    }
  };

  // [HANDLER]: Keyboard navigation (Backspace, ArrowLeft, ArrowRight)
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  // [HANDLER]: One-click demo code auto-fill for instant testing
  const handleAutoFillDemo = () => {
    const digits = VAULT_CONFIG.demoCode.split("");
    setOtp(digits);
    verifyVaultCode(VAULT_CONFIG.demoCode);
  };

  // [HANDLER]: Simulated FaceID / Biometric Enclave Scan
  const handleBiometricScan = () => {
    if (isScanningBiometric) return;
    setIsScanningBiometric(true);
    setTimeout(() => {
      setIsScanningBiometric(false);
      setStatus("success");
    }, 800);
  };

  // [HANDLER]: Reset vault back to locked state
  const handleResetVault = () => {
    setOtp(["", "", "", "", "", ""]);
    setStatus("idle");
    setTimer(VAULT_CONFIG.timerSeconds);
    setChannel("hardware");
  };

  const wrapperClasses = isModal
    ? "fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-2xl p-4 overflow-y-auto"
    : "relative min-h-screen w-full flex items-center justify-center bg-[#050507] p-4 sm:p-6 overflow-hidden";

  return (
    <div className={`${wrapperClasses} font-sans select-none`}>
      {/* Subtle Luxury Gold Architectural Dot Matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.06)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-amber-500/[0.06] rounded-full blur-[130px] pointer-events-none"
      />

      {/* ==================== MAIN OBSIDIAN VAULT CARD ==================== */}
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 14 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0, y: 14 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md bg-[#0b0b0e] border border-amber-500/25 rounded-3xl p-6 sm:p-8 overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
        {/* Top Champagne Gold Rim Highlight */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent"
        />

        {/* Optional Modal Close Button */}
        {isModal && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close vault authorization"
            className="absolute top-5 right-5 z-20 p-2 rounded-full bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer">
            <FiX className="w-4 h-4" />
          </button>
        )}

        {/* Header Vault HUD */}
        <div className="flex items-center space-x-2 mb-5">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shadow-[0_0_10px_rgba(251,191,36,0.85)]" />
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-300/85">
            {VAULT_CONFIG.eyebrow}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {status === "success" ? (
            /* ==================== UNLOCKED SUCCESS VIEW ==================== */
            <motion.div
              key="vault-unlocked"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="py-10 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(251,191,36,0.2)]">
                <FiCheckCircle className="w-7 h-7" />
              </div>

              <div className="space-y-1.5">
                <h2 className="text-xl font-serif text-white tracking-wide">
                  Vault Key Verified
                </h2>
                <p className="text-xs font-mono text-zinc-400 max-w-xs mx-auto leading-relaxed">
                  Cryptographic clearance granted via {activeVector.label}.
                  Session token active.
                </p>
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={handleResetVault}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[11px] font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer">
                  <FiRefreshCw className="w-3 h-3" />
                  <span>Lock & Test Again</span>
                </button>
              </div>
            </motion.div>
          ) : (
            /* ==================== LOCKED VERIFICATION VIEW ==================== */
            <motion.div
              key="vault-locked"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}>
              {/* Title & Dynamic Channel Instruction */}
              <div className="mb-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h1 className="text-xl sm:text-2xl font-serif text-white tracking-tight flex items-center gap-2">
                    <span>{VAULT_CONFIG.title}</span>
                    <FiLock
                      className="w-4 h-4 text-amber-400"
                      aria-hidden="true"
                    />
                  </h1>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300">
                    {activeVector.destinationBadge}
                  </span>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  {activeVector.instruction}
                </p>
              </div>

              {/* Conditional Body: Biometric Scanner OR 6-Digit OTP Input */}
              {channel === "biometric" ? (
                <div className="my-6 rounded-2xl bg-zinc-900/70 border border-amber-500/20 p-6 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-300">
                    <FaFingerprint
                      className={`w-8 h-8 ${
                        isScanningBiometric ? "animate-ping" : "animate-pulse"
                      }`}
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-white">
                      Biometric Enclave Ready
                    </div>
                    <p className="text-xs font-mono text-zinc-400">
                      Tap below to verify FaceID or hardware passkey.
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={isScanningBiometric}
                    onClick={handleBiometricScan}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 hover:brightness-105 disabled:opacity-60 text-zinc-950 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-amber-500/20">
                    {isScanningBiometric
                      ? "Scanning Biometrics..."
                      : "Verify Biometric Identity"}
                  </button>
                </div>
              ) : (
                <>
                  {/* 6-Digit OTP Input Matrix */}
                  <motion.div
                    animate={
                      status === "shake"
                        ? { x: [-9, 9, -9, 9, -4, 4, 0] }
                        : { x: 0 }
                    }
                    transition={{ duration: 0.4 }}
                    onPaste={handlePaste}
                    className="grid grid-cols-6 gap-2 sm:gap-2.5 mb-3">
                    {otp.map((digit, index) => {
                      const isFilled = digit !== "";
                      let cellClasses =
                        "border-zinc-800 bg-zinc-900/75 text-white focus:border-amber-400";

                      if (status === "shake") {
                        cellClasses =
                          "border-rose-500 bg-rose-500/10 text-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.25)]";
                      } else if (isFilled) {
                        cellClasses =
                          "border-amber-400/60 bg-amber-400/[0.07] text-amber-200";
                      }

                      return (
                        <input
                          key={index}
                          ref={(el) => (inputRefs.current[index] = el)}
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          autoComplete={index === 0 ? "one-time-code" : "off"}
                          aria-label={`Verification digit ${index + 1} of 6`}
                          maxLength={1}
                          value={digit}
                          onChange={(e) =>
                            handleDigitChange(e.target.value, index)
                          }
                          onKeyDown={(e) => handleKeyDown(e, index)}
                          className={`w-full h-13 sm:h-15 text-center text-lg sm:text-xl font-mono font-bold rounded-2xl border-2 transition-all duration-200 focus:outline-none [font-variant-numeric:tabular-nums] ${cellClasses}`}
                        />
                      );
                    })}
                  </motion.div>

                  {/* Error Alert OR One-Click Demo Auto-Fill Helper */}
                  <div
                    role="status"
                    aria-live="polite"
                    className="min-h-[26px] mb-4 flex items-center justify-center">
                    {status === "shake" ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-rose-400">
                        <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>Invalid token. Try {VAULT_CONFIG.demoCode}</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleAutoFillDemo}
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono text-amber-300/80 hover:text-amber-300 transition-colors cursor-pointer">
                        <FiZap className="w-3 h-3" />
                        <span>
                          Auto-fill demo code ({VAULT_CONFIG.demoCode})
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Resend Countdown Timer */}
                  <div className="flex items-center justify-between text-xs font-mono mb-6 pb-5 border-b border-zinc-800/80">
                    <span className="text-zinc-500 [font-variant-numeric:tabular-nums]">
                      {timer > 0
                        ? `New token in 00:${timer < 10 ? `0${timer}` : timer}`
                        : "Token window expired"}
                    </span>

                    <button
                      type="button"
                      disabled={timer > 0}
                      onClick={() => setTimer(VAULT_CONFIG.timerSeconds)}
                      className={`inline-flex items-center gap-1.5 transition-colors ${
                        timer > 0
                          ? "text-zinc-600 cursor-not-allowed"
                          : "text-amber-400 hover:text-amber-300 cursor-pointer"
                      }`}>
                      <FiRefreshCw className="w-3 h-3" />
                      <span>Regenerate</span>
                    </button>
                  </div>
                </>
              )}

              {/* Alternate Security Vector Switcher */}
              <div className="space-y-2.5">
                <span className="block text-[10px] uppercase font-mono text-zinc-500 tracking-wider">
                  Alternate Security Vectors
                </span>

                <div
                  role="tablist"
                  aria-label="Verification channel"
                  className="grid grid-cols-3 gap-2">
                  {SECURITY_VECTORS.map((vec) => {
                    const IconComponent = vec.icon;
                    const isSelected = channel === vec.id;

                    return (
                      <button
                        key={vec.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => {
                          setChannel(vec.id);
                          setStatus("idle");
                        }}
                        className={`flex flex-col items-center justify-center p-3 rounded-xl border text-[11px] font-mono transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                          isSelected
                            ? "border-amber-400/80 bg-amber-400/10 text-amber-300 shadow-xs"
                            : "border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                        }`}>
                        <IconComponent className="w-4 h-4 mb-1.5" />
                        <span>{vec.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Protocol Stamp */}
        <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-zinc-600 text-center pt-6 mt-6 border-t border-white/[0.05]">
          <FiShield className="w-3 h-3 text-zinc-500" aria-hidden="true" />
          <span>{VAULT_CONFIG.footerNote}</span>
        </div>
      </motion.div>
    </div>
  );
}
