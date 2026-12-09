// import React, { useState } from "react";

// export default function App() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [currentStep, setCurrentStep] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     fullName: "",
//     alias: "",
//     twoFactor: "passkey",
//     workspace: "",
//     tier: "sovereign",
//   });
//   const [error, setError] = useState("");
//   const [successToken, setSuccessToken] = useState("");

//   const handleNext = () => {
//     setError("");
//     if (currentStep === 1) {
//       if (!formData.email || !formData.password) {
//         setError("Please provide valid access credentials.");
//         return;
//       }
//       if (formData.password.length < 8) {
//         setError("Master password must be at least 8 characters.");
//         return;
//       }
//     } else if (currentStep === 2) {
//       if (!formData.fullName || !formData.alias) {
//         setError("Operator identity profile is required.");
//         return;
//       }
//     } else if (currentStep === 3) {
//       if (!formData.workspace) {
//         setError("Workspace designation identifier required.");
//         return;
//       }
//     }

//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       if (currentStep === 3) {
//         setSuccessToken(
//           "AUTH_SECURE_" +
//             Math.random().toString(36).substring(2, 10).toUpperCase() +
//             "_X9",
//         );
//       }
//       setCurrentStep((prev) => Math.min(prev + 1, 4));
//     }, 700);
//   };

//   const handlePrev = () => {
//     setError("");
//     setCurrentStep((prev) => Math.max(prev - 1, 1));
//   };

//   return (
//     <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col items-center justify-center relative overflow-hidden font-sans selection:bg-amber-500 selection:text-black">
//       {/* Ambient background glowing orbs */}
//       <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
//       <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none animate-pulse delay-1000"></div>

//       {/* Hero Landing Section */}
//       <div className="z-10 text-center px-4 max-w-2xl mx-auto">
//         <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs tracking-widest uppercase mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(251,191,36,0.15)]">
//           <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
//           Echelon Security Protocol v4.2
//         </div>
//         <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-amber-200 bg-clip-text text-transparent mb-6 leading-tight">
//           Sovereign Authentication Experience
//         </h1>
//         <p className="text-slate-400 text-base sm:text-lg mb-10 leading-relaxed font-light">
//           Enter the elite multi-step registration gateway with military-grade
//           encryption simulation, bespoke tier architecture, and biometric
//           verification.
//         </p>
//         <button
//           onClick={() => {
//             setIsOpen(true);
//             setCurrentStep(1);
//           }}
//           className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-black font-semibold text-sm tracking-wider uppercase shadow-[0_0_30px_rgba(251,191,36,0.3)] hover:shadow-[0_0_50px_rgba(251,191,36,0.5)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0">
//           <span className="relative z-10 flex items-center gap-3">
//             Access Portal
//             <svg
//               className="w-4 h-4 transition-transform group-hover:translate-x-1"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor">
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M14 5l7 7m0 0l-7 7m7-7H3"
//               />
//             </svg>
//           </span>
//         </button>
//       </div>

//       {/* Modal / Drawer Overlay */}
//       {isOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-2xl transition-all duration-500 animate-fade-in">
//           {/* Modal Container */}
//           <div className="relative w-full max-w-5xl bg-[#080c14] border border-amber-500/20 rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.9)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 backdrop-blur-3xl">
//             {/* Close Button */}
//             <button
//               onClick={() => setIsOpen(false)}
//               className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200">
//               <svg
//                 className="w-5 h-5"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor">
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               </svg>
//             </button>

//             {}
//             <div className="lg:col-span-4 bg-gradient-to-b from-[#0c1220] to-[#050810] p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/[0.06] flex flex-col justify-between relative">
//               <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>

//               <div>
//                 <div className="flex items-center gap-2 text-xs tracking-widest text-amber-400 uppercase font-mono mb-2">
//                   <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
//                   Project Setup Protocol
//                 </div>
//                 <h2 className="text-xl font-bold tracking-tight text-white mb-8">
//                   Identity Initialization
//                 </h2>

//                 {/* Step Nodes */}
//                 <div className="space-y-6 relative">
//                   {/* Background connecting line */}
//                   <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-white/10 z-0"></div>
//                   {/* Active progress glowing line */}
//                   <div
//                     className="absolute left-4 top-4 w-0.5 bg-gradient-to-b from-amber-400 to-cyan-400 transition-all duration-500 z-0"
//                     style={{
//                       height: `${((currentStep - 1) / 3) * 100}%`,
//                     }}></div>

//                   {[
//                     {
//                       num: 1,
//                       title: "Credentials & Access",
//                       desc: "Email & master password",
//                     },
//                     {
//                       num: 2,
//                       title: "Security & Profile",
//                       desc: "Alias, full name & 2FA",
//                     },
//                     {
//                       num: 3,
//                       title: "Workspace & Tier",
//                       desc: "Architecture & tier config",
//                     },
//                     {
//                       num: 4,
//                       title: "Verification",
//                       desc: "Cryptographic confirmation",
//                     },
//                   ].map((step) => {
//                     const isActive = currentStep === step.num;
//                     const isCompleted = currentStep > step.num;
//                     return (
//                       <div
//                         key={step.num}
//                         className="relative z-10 flex items-start gap-4 group">
//                         <div
//                           className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
//                             isActive
//                               ? "bg-amber-500 text-black shadow-[0_0_15px_rgba(251,191,36,0.6)] scale-110"
//                               : isCompleted
//                                 ? "bg-cyan-500 text-black shadow-[0_0_10px_rgba(34,211,238,0.4)]"
//                                 : "bg-white/5 border border-white/10 text-slate-400"
//                           }`}>
//                           {isCompleted ? "✓" : step.num}
//                         </div>
//                         <div>
//                           <div
//                             className={`text-sm font-semibold transition-colors ${isActive ? "text-amber-300" : isCompleted ? "text-white" : "text-slate-400"}`}>
//                             {step.title}
//                           </div>
//                           <div className="text-xs text-slate-500 mt-0.5">
//                             {step.desc}
//                           </div>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>

//               <div className="mt-8 pt-6 border-t border-white/5">
//                 <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
//                   <span>SECURE_SESSION</span>
//                   <span className="text-amber-400 animate-pulse">
//                     ENCRYPTED
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {}
//             <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between bg-[#080c14]/50">
//               <div>
//                 {/* Step Header */}
//                 <div className="mb-8">
//                   <span className="text-xs font-mono uppercase tracking-widest text-amber-400/80">
//                     Stage 0{currentStep} / 04
//                   </span>
//                   <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
//                     {currentStep === 1 && "Establish Account Identity"}
//                     {currentStep === 2 && "Security & Profile Verification"}
//                     {currentStep === 3 && "Workspace Architecture & Tier"}
//                     {currentStep === 4 && "Initialization Complete"}
//                   </h3>
//                   <p className="text-sm text-slate-400 mt-1">
//                     {currentStep === 1 &&
//                       "Provide your core credentials or authenticate via sovereign social nodes."}
//                     {currentStep === 2 &&
//                       "Configure your profile alias and high-grade 2FA preferences."}
//                     {currentStep === 3 &&
//                       "Select your organization tier and resource allocation model."}
//                     {currentStep === 4 &&
//                       "Your cryptographic access key has been successfully generated."}
//                   </p>
//                 </div>

//                 {/* Error Banner */}
//                 {error && (
//                   <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-3 animate-shake">
//                     <svg
//                       className="w-4 h-4 flex-shrink-0"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor">
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth="2"
//                         d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
//                       />
//                     </svg>
//                     {error}
//                   </div>
//                 )}

//                 {}
//                 {currentStep === 1 && (
//                   <div className="space-y-5 animate-fade-in">
//                     <div>
//                       <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">
//                         Secure Email Address
//                       </label>
//                       <input
//                         type="email"
//                         placeholder="operator@echelon.io"
//                         value={formData.email}
//                         onChange={(e) =>
//                           setFormData({ ...formData, email: e.target.value })
//                         }
//                         className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all text-sm"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">
//                         Master Password (Min. 8 chars)
//                       </label>
//                       <input
//                         type="password"
//                         placeholder="••••••••••••••••"
//                         value={formData.password}
//                         onChange={(e) =>
//                           setFormData({ ...formData, password: e.target.value })
//                         }
//                         className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all text-sm"
//                       />
//                     </div>

//                     {/* Social Logins */}
//                     <div className="pt-2">
//                       <div className="relative flex py-2 items-center">
//                         <div className="flex-grow border-t border-white/10"></div>
//                         <span className="flex-shrink mx-4 text-slate-500 text-xs font-mono uppercase">
//                           Or Authenticate With
//                         </span>
//                         <div className="flex-grow border-t border-white/10"></div>
//                       </div>

//                       <div className="grid grid-cols-3 gap-3 mt-4">
//                         {[
//                           { name: "Google", icon: "G" },
//                           { name: "GitHub", icon: "GH" },
//                           { name: "Apple", icon: "" },
//                         ].map((soc) => (
//                           <button
//                             key={soc.name}
//                             type="button"
//                             onClick={() => {
//                               setFormData({
//                                 ...formData,
//                                 email: `user_${soc.name.toLowerCase()}@echelon.auth`,
//                               });
//                               handleNext();
//                             }}
//                             className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.02] border border-white/10 hover:border-amber-500/40 hover:bg-white/[0.06] text-slate-300 hover:text-white transition-all text-xs font-semibold group">
//                             <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-mono group-hover:bg-amber-500 group-hover:text-black transition-colors">
//                               {soc.icon}
//                             </span>
//                             {soc.name}
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {}
//                 {currentStep === 2 && (
//                   <div className="space-y-5 animate-fade-in">
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                       <div>
//                         <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">
//                           Full Legal Name
//                         </label>
//                         <input
//                           type="text"
//                           placeholder="Alexandria Vance"
//                           value={formData.fullName}
//                           onChange={(e) =>
//                             setFormData({
//                               ...formData,
//                               fullName: e.target.value,
//                             })
//                           }
//                           className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-all text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">
//                           Operator Alias / Handle
//                         </label>
//                         <input
//                           type="text"
//                           placeholder="@vance_prime"
//                           value={formData.alias}
//                           onChange={(e) =>
//                             setFormData({ ...formData, alias: e.target.value })
//                           }
//                           className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-all text-sm"
//                         />
//                       </div>
//                     </div>

//                     <div>
//                       <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">
//                         2FA Authentication Protocol
//                       </label>
//                       <div className="grid grid-cols-3 gap-3">
//                         {[
//                           {
//                             id: "passkey",
//                             label: "Hardware Passkey",
//                             desc: "YubiKey / TPM",
//                           },
//                           {
//                             id: "totp",
//                             label: "Authenticator App",
//                             desc: "TOTP 6-Digit",
//                           },
//                           {
//                             id: "bio",
//                             label: "Biometric Scan",
//                             desc: "Face / Touch ID",
//                           },
//                         ].map((opt) => (
//                           <button
//                             key={opt.id}
//                             type="button"
//                             onClick={() =>
//                               setFormData({ ...formData, twoFactor: opt.id })
//                             }
//                             className={`p-3 rounded-xl border text-left transition-all ${
//                               formData.twoFactor === opt.id
//                                 ? "bg-amber-500/10 border-amber-500 text-white shadow-[0_0_15px_rgba(251,191,36,0.2)]"
//                                 : "bg-white/[0.02] border-white/10 text-slate-400 hover:border-white/20"
//                             }`}>
//                             <div className="text-xs font-bold text-amber-300">
//                               {opt.label}
//                             </div>
//                             <div className="text-[10px] text-slate-500 mt-1">
//                               {opt.desc}
//                             </div>
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {}
//                 {currentStep === 3 && (
//                   <div className="space-y-5 animate-fade-in">
//                     <div>
//                       <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">
//                         Workspace Designation
//                       </label>
//                       <input
//                         type="text"
//                         placeholder="e.g. Syndicate Core Node"
//                         value={formData.workspace}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             workspace: e.target.value,
//                           })
//                         }
//                         className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-all text-sm"
//                       />
//                     </div>

//                     <div>
//                       <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">
//                         Architecture Tier
//                       </label>
//                       <div className="grid grid-cols-3 gap-3">
//                         {[
//                           {
//                             id: "obsidian",
//                             name: "Obsidian",
//                             limit: "10 Nodes",
//                           },
//                           {
//                             id: "sovereign",
//                             name: "Sovereign",
//                             limit: "Unlimited",
//                           },
//                           {
//                             id: "apex",
//                             name: "Apex Elite",
//                             limit: "Custom Mesh",
//                           },
//                         ].map((tier) => (
//                           <button
//                             key={tier.id}
//                             type="button"
//                             onClick={() =>
//                               setFormData({ ...formData, tier: tier.id })
//                             }
//                             className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden ${
//                               formData.tier === tier.id
//                                 ? "bg-amber-500/10 border-amber-500 text-white shadow-[0_0_20px_rgba(251,191,36,0.25)]"
//                                 : "bg-white/[0.02] border-white/10 text-slate-400 hover:border-white/20"
//                             }`}>
//                             <div className="text-xs font-bold text-white">
//                               {tier.name}
//                             </div>
//                             <div className="text-[11px] text-amber-400/90 font-mono mt-1">
//                               {tier.limit}
//                             </div>
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {}
//                 {currentStep === 4 && (
//                   <div className="space-y-6 text-center py-6 animate-fade-in">
//                     <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/20 border border-amber-500 flex items-center justify-center text-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.4)] animate-bounce">
//                       ✓
//                     </div>
//                     <div>
//                       <h4 className="text-xl font-bold text-white">
//                         Cryptographic Access Generated
//                       </h4>
//                       <p className="text-xs text-slate-400 mt-1">
//                         Your sovereign node is fully provisioned and
//                         synchronized.
//                       </p>
//                     </div>

//                     <div className="p-4 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs text-amber-300 tracking-wider break-all select-all">
//                       {successToken}
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {}
//               <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
//                 {currentStep > 1 && currentStep < 4 ? (
//                   <button
//                     type="button"
//                     onClick={handlePrev}
//                     className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all text-xs font-semibold uppercase tracking-wider">
//                     Back
//                   </button>
//                 ) : (
//                   <div></div>
//                 )}

//                 {currentStep < 4 ? (
//                   <button
//                     type="button"
//                     disabled={loading}
//                     onClick={handleNext}
//                     className="px-8 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)] transition-all flex items-center gap-2 disabled:opacity-50">
//                     {loading ? (
//                       <>
//                         <span className="w-3 h-3 rounded-full border-2 border-black border-t-transparent animate-spin"></span>
//                         Verifying...
//                       </>
//                     ) : (
//                       <>
//                         Continue
//                         <svg
//                           className="w-4 h-4"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                           stroke="currentColor">
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth="2"
//                             d="M14 5l7 7m0 0l-7 7m7-7H3"
//                           />
//                         </svg>
//                       </>
//                     )}
//                   </button>
//                 ) : (
//                   <button
//                     type="button"
//                     onClick={() => setIsOpen(false)}
//                     className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold text-xs tracking-wider uppercase shadow-[0_0_30px_rgba(251,191,36,0.4)] hover:shadow-[0_0_50px_rgba(251,191,36,0.6)] transition-all">
//                     Enter Ecosystem
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// import React, { useState } from 'react';

// export default function App() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [mode, setMode] = useState('register'); // 'signin' or 'register'
//   const [currentStep, setCurrentStep] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     fullName: '',
//     alias: '',
//     workspaceName: '',
//     projectId: 'echelon-core-prod',
//     tier: 'sovereign',
//     twoFactor: 'passkey',
//     socialProvider: '',
//   });
//   const [error, setError] = useState('');
//   const [successToken, setSuccessToken] = useState('');

//   const handleNext = () => {
//     setError('');
//     if (currentStep === 1) {
//       if (!formData.email || !formData.password) {
//         setError('Please provide valid access credentials.');
//         return;
//       }
//       if (formData.password.length < 8) {
//         setError('Master password must be at least 8 characters.');
//         return;
//       }
//     } else if (currentStep === 2 && mode === 'register') {
//       if (!formData.fullName || !formData.alias) {
//         setError('Operator identity profile is required.');
//         return;
//       }
//     } else if (currentStep === 3 && mode === 'register') {
//       if (!formData.workspaceName) {
//         setError('Workspace designation identifier required.');
//         return;
//       }
//     }

//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       const maxSteps = mode === 'register' ? 4 : 2;
//       if (currentStep === maxSteps || (mode === 'signin' && currentStep === 2)) {
//         setSuccessToken('AUTH_SECURE_' + Math.random().toString(36).substring(2, 10).toUpperCase() + '_X9');
//         setCurrentStep(maxSteps);
//       } else {
//         setCurrentStep((prev) => Math.min(prev + 1, maxSteps));
//       }
//     }, 600);
//   };

//   const handlePrev = () => {
//     setError('');
//     setCurrentStep((prev) => Math.max(prev - 1, 1));
//   };

//   const handleSocialAuth = (provider) => {
//     setFormData({
//       ...formData,
//       socialProvider: provider,
//       email: `operator.${provider.toLowerCase()}@echelon.secure`,
//     });
//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       setSuccessToken('OAUTH_TOKEN_' + provider.toUpperCase() + '_' + Math.random().toString(36).substring(2, 8).toUpperCase());
//       setCurrentStep(mode === 'register' ? 4 : 2);
//     }, 600);
//   };

//   return (
//     <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col items-center justify-center relative overflow-x-hidden scrollbar-none font-sans selection:bg-amber-500 selection:text-black p-4">
//       {/* Ambient glowing background orbs */}
//       <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
//       <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse delay-1000"></div>

//       <div className="z-10 text-center max-w-2xl mx-auto">
//         <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs tracking-widest uppercase mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(251,191,36,0.15)]">
//           <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
//           Echelon Enterprise Protocol v4.8
//         </div>
//         <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-amber-200 bg-clip-text text-transparent mb-6 leading-tight">
//           Sovereign Authentication Suite
//         </h1>
//         <p className="text-slate-400 text-base sm:text-lg mb-10 leading-relaxed font-light">
//           Access high-end secure portals with multi-step project bootstrapping, Firebase-grade workspace provisioning, and zero-trust cryptographic verification.
//         </p>
//         <button
//           type="button"
//           onClick={() => {
//             setIsOpen(true);
//             setCurrentStep(1);
//             setError('');
//           }}
//           className="cursor-pointer group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 text-black font-semibold text-sm tracking-wider uppercase shadow-[0_0_30px_rgba(251,191,36,0.3)] hover:shadow-[0_0_50px_rgba(251,191,36,0.5)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
//         >
//           <span className="relative z-10 flex items-center gap-3">
//             Open Secure Portal
//             <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
//             </svg>
//           </span>
//         </button>
//       </div>

//       {}
//       {isOpen && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-2xl transition-all duration-500"
//           onClick={() => setIsOpen(false)}
//         >
//           <div
//             className="relative w-[92vw] max-w-4xl max-h-[92vh] overflow-y-auto overflow-x-hidden rounded-3xl bg-[#080d1a] border border-amber-500/25 shadow-[0_0_80px_rgba(0,0,0,0.9)] grid grid-cols-1 lg:grid-cols-12 custom-scrollbar pointer-events-auto scrollbar-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Explicit Close Button */}
//             <button
//               type="button"
//               onClick={() => setIsOpen(false)}
//               className="cursor-pointer absolute top-5 right-5 z-50 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200"
//             >
//               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>

//             {}
//             <div className="lg:col-span-4 bg-gradient-to-b from-[#0c1322] to-[#050810] p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/[0.06] flex flex-col justify-between relative">
//               <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>

//               <div>
//                 {/* Unified Mode Toggle Header */}
//                 <div className="flex bg-black/40 p-1 rounded-xl border border-white/10 mb-6">
//                   <button
//                     type="button"
//                     onClick={() => { setMode('signin'); setCurrentStep(1); setError(''); }}
//                     className={`cursor-pointer flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
//                       mode === 'signin' ? 'bg-amber-500 text-black shadow-md' : 'text-slate-400 hover:text-white'
//                     }`}
//                   >
//                     Sign In
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => { setMode('register'); setCurrentStep(1); setError(''); }}
//                     className={`cursor-pointer flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
//                       mode === 'register' ? 'bg-amber-500 text-black shadow-md' : 'text-slate-400 hover:text-white'
//                     }`}
//                   >
//                     Register
//                   </button>
//                 </div>

//                 <div className="flex items-center gap-2 text-xs tracking-widest text-amber-400 uppercase font-mono mb-1">
//                   <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
//                   {mode === 'register' ? 'Project Provisioning' : 'Secure Session Access'}
//                 </div>
//                 <h2 className="text-xl font-bold tracking-tight text-white mb-6">
//                   {mode === 'register' ? 'Sovereign Onboarding' : 'Identity Verification'}
//                 </h2>

//                 {/* Step Column Indicators */}
//                 {mode === 'register' ? (
//                   <div className="space-y-5 relative">
//                     <div className="absolute left-4 top-3 bottom-3 w-0.5 bg-white/10 z-0"></div>
//                     <div
//                       className="absolute left-4 top-3 w-0.5 bg-gradient-to-b from-amber-400 to-cyan-400 transition-all duration-500 z-0"
//                       style={{ height: `${((currentStep - 1) / 3) * 100}%` }}
//                     ></div>

//                     {[
//                       { num: 1, title: 'Credentials', desc: 'Email & master password' },
//                       { num: 2, title: 'Profile & Alias', desc: 'Operator identity' },
//                       { num: 3, title: 'Firebase Workspace', desc: 'Project & tier setup' },
//                       { num: 4, title: 'Secure Launch', desc: 'Token generation' },
//                     ].map((step) => {
//                       const isActive = currentStep === step.num;
//                       const isCompleted = currentStep > step.num;
//                       return (
//                         <div key={step.num} className="relative z-10 flex items-start gap-4">
//                           <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
//                             isActive
//                               ? 'bg-amber-500 text-black shadow-[0_0_15px_rgba(251,191,36,0.6)] scale-110'
//                               : isCompleted
//                               ? 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(34,211,238,0.4)]'
//                               : 'bg-white/5 border border-white/10 text-slate-400'
//                           }`}>
//                             {isCompleted ? '✓' : step.num}
//                           </div>
//                           <div>
//                             <div className={`text-sm font-semibold transition-colors ${isActive ? 'text-amber-300' : isCompleted ? 'text-white' : 'text-slate-400'}`}>
//                               {step.title}
//                             </div>
//                             <div className="text-xs text-slate-500 mt-0.5">{step.desc}</div>
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 ) : (
//                   <div className="text-xs text-slate-400 space-y-3 font-mono">
//                     <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10">
//                       <span className="text-amber-400 font-bold">Sign-In Mode:</span> Direct authentication via master key or biometric passkey.
//                     </div>
//                   </div>
//                 )}
//               </div>

//               <div className="mt-8 pt-6 border-t border-white/5">
//                 <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
//                   <span>SECURE_MESH_v4</span>
//                   <span className="text-amber-400 animate-pulse">ENCRYPTED</span>
//                 </div>
//               </div>
//             </div>

//             {}
//             <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between bg-[#080d1a]/50">
//               <div>
//                 <div className="mb-8">
//                   <span className="text-xs font-mono uppercase tracking-widest text-amber-400/80">
//                     Stage 0{currentStep} / {mode === 'register' ? '04' : '02'}
//                   </span>
//                   <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
//                     {currentStep === 1 && (mode === 'register' ? 'Establish Master Credentials' : 'Sign In to Portal')}
//                     {currentStep === 2 && (mode === 'register' ? 'Configure Operator Profile' : 'MFA Verification')}
//                     {currentStep === 3 && 'Firebase Project & Workspace Setup'}
//                     {currentStep === 4 && 'Initialization Complete'}
//                   </h3>
//                   <p className="text-sm text-slate-400 mt-1">
//                     {currentStep === 1 && 'Provide your email credentials or authenticate instantly via social mesh nodes.'}
//                     {currentStep === 2 && (mode === 'register' ? 'Enter your legal identity and unique operator handle.' : 'Authenticate via your assigned hardware security key.')}
//                     {currentStep === 3 && 'Assign project workspace title and select infrastructure tier.'}
//                     {currentStep === 4 && 'Your cryptographic access token has been generated successfully.'}
//                   </p>
//                 </div>

//                 {error && (
//                   <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-3">
//                     <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
//                     </svg>
//                     {error}
//                   </div>
//                 )}

//                 {currentStep === 1 && (
//                   <div className="space-y-5">
//                     <div>
//                       <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">Secure Email Address</label>
//                       <input
//                         type="email"
//                         placeholder="operator@echelon.io"
//                         value={formData.email}
//                         onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                         className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-all text-sm"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">Master Password (Min. 8 chars)</label>
//                       <input
//                         type="password"
//                         placeholder="••••••••••••••••"
//                         value={formData.password}
//                         onChange={(e) => setFormData({ ...formData, password: e.target.value })}
//                         className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-all text-sm"
//                       />
//                     </div>

//                     {/* Social Logins: Google, GitHub, Facebook */}
//                     <div className="pt-2">
//                       <div className="relative flex py-2 items-center">
//                         <div className="flex-grow border-t border-white/10"></div>
//                         <span className="flex-shrink mx-4 text-slate-500 text-xs font-mono uppercase">Or Social Mesh Auth</span>
//                         <div className="flex-grow border-t border-white/10"></div>
//                       </div>

//                       <div className="grid grid-cols-3 gap-3 mt-4">
//                         {[
//                           { name: 'Google', icon: 'G', color: 'hover:border-red-500/40' },
//                           { name: 'GitHub', icon: 'GH', color: 'hover:border-purple-500/40' },
//                           { name: 'Facebook', icon: 'f', color: 'hover:border-blue-500/40' },
//                         ].map((soc) => (
//                           <button
//                             key={soc.name}
//                             type="button"
//                             onClick={() => handleSocialAuth(soc.name)}
//                             className={`cursor-pointer flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.02] border border-white/10 ${soc.color} hover:bg-white/[0.06] text-slate-300 hover:text-white transition-all text-xs font-semibold group`}
//                           >
//                             <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-mono group-hover:bg-amber-500 group-hover:text-black transition-colors">
//                               {soc.icon}
//                             </span>
//                             {soc.name}
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {}
//                 {currentStep === 2 && mode === 'register' && (
//                   <div className="space-y-5">
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                       <div>
//                         <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">Full Legal Name</label>
//                         <input
//                           type="text"
//                           placeholder="Alexandra Vance"
//                           value={formData.fullName}
//                           onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
//                           className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-all text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">Operator Alias / Handle</label>
//                         <input
//                           type="text"
//                           placeholder="@vance_prime"
//                           value={formData.alias}
//                           onChange={(e) => setFormData({ ...formData, alias: e.target.value })}
//                           className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-all text-sm"
//                         />
//                       </div>
//                     </div>

//                     <div>
//                       <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">2FA Security Protocol</label>
//                       <div className="grid grid-cols-3 gap-3">
//                         {[
//                           { id: 'passkey', label: 'Hardware Passkey', desc: 'YubiKey / TPM' },
//                           { id: 'totp', label: 'Authenticator', desc: '6-Digit TOTP' },
//                           { id: 'bio', label: 'Biometric Scan', desc: 'Face / Touch ID' },
//                         ].map((opt) => (
//                           <button
//                             key={opt.id}
//                             type="button"
//                             onClick={() => setFormData({ ...formData, twoFactor: opt.id })}
//                             className={`cursor-pointer p-3 rounded-xl border text-left transition-all ${
//                               formData.twoFactor === opt.id
//                                 ? 'bg-amber-500/10 border-amber-500 text-white shadow-[0_0_15px_rgba(251,191,36,0.2)]'
//                                 : 'bg-white/[0.02] border-white/10 text-slate-400 hover:border-white/20'
//                             }`}
//                           >
//                             <div className="text-xs font-bold text-amber-300">{opt.label}</div>
//                             <div className="text-[10px] text-slate-500 mt-1">{opt.desc}</div>
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {}
//                 {currentStep === 3 && mode === 'register' && (
//                   <div className="space-y-5">
//                     <div>
//                       <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">Workspace & Firebase Project Name</label>
//                       <input
//                         type="text"
//                         placeholder="e.g. syndicate-core-prod"
//                         value={formData.workspaceName}
//                         onChange={(e) => setFormData({ ...formData, workspaceName: e.target.value, projectId: e.target.value.toLowerCase().replace(/\s+/g, '-') + '-prod' })}
//                         className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-all text-sm font-mono"
//                       />
//                       <div className="text-[11px] text-slate-500 mt-1.5 font-mono">Project ID: {formData.projectId || 'echelon-project-x'}</div>
//                     </div>

//                     <div>
//                       <label className="block text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">Infrastructure Tier</label>
//                       <div className="grid grid-cols-3 gap-3">
//                         {[
//                           { id: 'obsidian', name: 'Obsidian', limit: '10 Nodes' },
//                           { id: 'sovereign', name: 'Sovereign', limit: 'Unlimited' },
//                           { id: 'apex', name: 'Apex Elite', limit: 'Custom Mesh' },
//                         ].map((tier) => (
//                           <button
//                             key={tier.id}
//                             type="button"
//                             onClick={() => setFormData({ ...formData, tier: tier.id })}
//                             className={`cursor-pointer p-4 rounded-xl border text-left transition-all ${
//                               formData.tier === tier.id
//                                 ? 'bg-amber-500/10 border-amber-500 text-white shadow-[0_0_20px_rgba(251,191,36,0.25)]'
//                                 : 'bg-white/[0.02] border-white/10 text-slate-400 hover:border-white/20'
//                             }`}
//                           >
//                             <div className="text-xs font-bold text-white">{tier.name}</div>
//                             <div className="text-[11px] text-amber-400/90 font-mono mt-1">{tier.limit}</div>
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {/* Sign-in Step 2 (MFA or direct prompt) */}
//                 {currentStep === 2 && mode === 'signin' && (
//                   <div className="space-y-5">
//                     <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
//                       <div className="text-xs text-slate-400 font-mono mb-1">AUTHENTICATING AS</div>
//                       <div className="text-sm font-bold text-amber-300 font-mono">{formData.email || 'operator@echelon.io'}</div>
//                     </div>
//                     <p className="text-xs text-slate-400 text-center">Approve hardware key prompt or enter 6-digit TOTP code to finalize sign-in.</p>
//                   </div>
//                 )}

//                 {}
//                 {currentStep === 4 && (
//                   <div className="space-y-6 text-center py-4">
//                     <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/20 border border-amber-500 flex items-center justify-center text-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.4)] animate-bounce">
//                       ✓
//                     </div>
//                     <div>
//                       <h4 className="text-xl font-bold text-white">Cryptographic Access Generated</h4>
//                       <p className="text-xs text-slate-400 mt-1">Your sovereign node & Firebase workspace are fully provisioned.</p>
//                     </div>

//                     <div className="p-4 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs text-amber-300 tracking-wider break-all select-all">
//                       {successToken}
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {}
//               <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
//                 {currentStep > 1 && currentStep < (mode === 'register' ? 4 : 2) ? (
//                   <button
//                     type="button"
//                     onClick={handlePrev}
//                     className="cursor-pointer px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all text-xs font-semibold uppercase tracking-wider"
//                   >
//                     Back
//                   </button>
//                 ) : (
//                   <div></div>
//                 )}

//                 {currentStep < (mode === 'register' ? 4 : 2) ? (
//                   <button
//                     type="button"
//                     disabled={loading}
//                     onClick={handleNext}
//                     className="cursor-pointer px-8 py-3 rounded-xl bg-gradient-to-r from-amber-300 to-amber-600 text-black font-semibold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)] transition-all flex items-center gap-2 disabled:opacity-50"
//                   >
//                     {loading ? (
//                       <>
//                         <span className="w-3 h-3 rounded-full border-2 border-black border-t-transparent animate-spin"></span>
//                         Processing...
//                       </>
//                     ) : (
//                       <>
//                         Continue
//                         <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                         </svg>
//                       </>
//                     )}
//                   </button>
//                 ) : (
//                   <button
//                     type="button"
//                     onClick={() => setIsOpen(false)}
//                     className="cursor-pointer w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-300 to-amber-600 text-black font-semibold text-xs tracking-wider uppercase shadow-[0_0_30px_rgba(251,191,36,0.4)] hover:shadow-[0_0_50px_rgba(251,191,36,0.6)] transition-all"
//                   >
//                     Enter Ecosystem
//                   </button>
//                 )}
//               </div>
//             </div>

//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Complete Auth Flows Pack (Design 05: Enterprise Provision)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - 12-column Enterprise Identity & Cloud Workspace Provisioning Portal
 *   - Dual-mode workflow: 4-step Workspace Onboarding OR 3-step MFA Sign-In
 *   - Live slugified Project ID generator, 2FA protocol selector & tier cards
 *   - Cryptographic session token generator with one-click Clipboard Copy
 *   - Dual-mode support: standalone full-page stage OR dismissible overlay modal
 * ============================================================================
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowRight,
  FiArrowLeft,
  FiCheck,
  FiX,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiShield,
  FiKey,
  FiSmartphone,
  FiServer,
  FiCopy,
  FiRefreshCw,
  FiAlertTriangle,
  FiUser,
  FiTerminal,
} from "react-icons/fi";
import {
  FaGoogle,
  FaGithub,
  FaMicrosoft,
  FaFingerprint,
} from "react-icons/fa6";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize protocol branding, tiers & 2FA options
// ============================================================================

const PORTAL_CONFIG = {
  protocolTag: "Echelon Enterprise Protocol v4.8",
  meshVersion: "SECURE_MESH_V4",
  encryptionBadge: "ZERO-TRUST ENCRYPTED",
  defaultProjectSlug: "echelon-core-prod",
};

const REGISTER_STEPS = [
  { num: 1, title: "Credentials", desc: "Email & master password" },
  { num: 2, title: "Operator Profile", desc: "Identity & 2FA setup" },
  { num: 3, title: "Cloud Workspace", desc: "Project slug & tier" },
  { num: 4, title: "Secure Launch", desc: "Cryptographic token" },
];

const SIGNIN_STEPS = [
  { num: 1, title: "Credentials", desc: "Email or OAuth mesh" },
  { num: 2, title: "MFA Challenge", desc: "Passkey or TOTP check" },
  { num: 3, title: "Secure Launch", desc: "Session token active" },
];

const TWO_FACTOR_OPTIONS = [
  {
    id: "passkey",
    label: "Hardware Passkey",
    desc: "YubiKey / TPM",
    icon: FiKey,
  },
  {
    id: "totp",
    label: "Authenticator",
    desc: "6-Digit TOTP",
    icon: FiSmartphone,
  },
  {
    id: "bio",
    label: "Biometric Scan",
    desc: "Face / Touch ID",
    icon: FaFingerprint,
  },
];

const INFRA_TIERS = [
  {
    id: "obsidian",
    name: "Obsidian",
    limit: "10 Edge Nodes",
    sla: "99.9% SLA",
  },
  {
    id: "sovereign",
    name: "Sovereign",
    limit: "Unlimited Nodes",
    sla: "99.99% SLA",
  },
  {
    id: "apex",
    name: "Apex Elite",
    limit: "Dedicated Mesh",
    sla: "Custom SLA",
  },
];

const OAUTH_NODES = [
  { name: "Google", icon: FaGoogle, hoverBorder: "hover:border-rose-400/50" },
  { name: "GitHub", icon: FaGithub, hoverBorder: "hover:border-violet-400/50" },
  {
    name: "Microsoft",
    icon: FaMicrosoft,
    hoverBorder: "hover:border-cyan-400/50",
  },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function EnterpriseProvisionAuth({
  isModal = false,
  isOpen = true,
  onClose,
}) {
  const [mode, setMode] = useState("register"); // "register" | "signin"
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [copiedToken, setCopiedToken] = useState(false);
  const [error, setError] = useState("");
  const [successToken, setSuccessToken] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    alias: "",
    workspaceName: "",
    projectId: PORTAL_CONFIG.defaultProjectSlug,
    tier: "sovereign",
    twoFactor: "passkey",
    authSource: "Master Key",
  });

  const stepsList = mode === "register" ? REGISTER_STEPS : SIGNIN_STEPS;
  const finalStepNum = stepsList.length;
  const isFinalStep = currentStep === finalStepNum;

  // [EFFECT]: Escape key support when rendered as an overlay modal
  useEffect(() => {
    if (!isModal || !isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape" && onClose) onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isModal, isOpen, onClose]);

  if (isModal && !isOpen) return null;

  // [HELPER]: Generate a realistic cryptographic session token
  const createSessionToken = (prefix = "AUTH_SECURE") => {
    const randA = Math.random().toString(36).substring(2, 7).toUpperCase();
    const randB = Math.random().toString(36).substring(2, 7).toUpperCase();
    return `${prefix}_${randA}_${randB}_X9`;
  };

  // [HANDLER]: Switch between Register and Sign-In workflows cleanly
  const handleSwitchMode = (nextMode) => {
    setMode(nextMode);
    setCurrentStep(1);
    setError("");
    setSuccessToken("");
  };

  // [HANDLER]: Validate current stage and advance workflow
  const handleNextStep = (e) => {
    if (e) e.preventDefault();
    setError("");

    if (currentStep === 1) {
      if (!formData.email.trim() || !formData.password.trim()) {
        setError("Please provide valid operator email and master password.");
        return;
      }
      if (formData.password.length < 8) {
        setError("Master password must be at least 8 characters long.");
        return;
      }
    } else if (currentStep === 2 && mode === "register") {
      if (!formData.fullName.trim() || !formData.alias.trim()) {
        setError("Operator full name and handle are required.");
        return;
      }
    } else if (currentStep === 3 && mode === "register") {
      if (!formData.workspaceName.trim()) {
        setError("Workspace designation identifier is required.");
        return;
      }
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const nextStep = currentStep + 1;

      if (nextStep >= finalStepNum) {
        setSuccessToken(createSessionToken("ECHELON_LIVE"));
        setCurrentStep(finalStepNum);
      } else {
        setCurrentStep(nextStep);
      }
    }, 550);
  };

  // [HANDLER]: Go back one step
  const handlePrevStep = () => {
    setError("");
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  // [HANDLER]: Instant Social Mesh OAuth authentication
  const handleSocialAuth = (provider) => {
    setError("");
    setLoading(true);
    setFormData((prev) => ({
      ...prev,
      authSource: `${provider} OAuth`,
      email:
        prev.email.trim() || `operator.${provider.toLowerCase()}@echelon.io`,
    }));

    setTimeout(() => {
      setLoading(false);
      setSuccessToken(createSessionToken(`OAUTH_${provider.toUpperCase()}`));
      setCurrentStep(finalStepNum);
    }, 550);
  };

  // [HANDLER]: Copy generated token to clipboard
  const handleCopyToken = () => {
    if (!successToken) return;
    navigator.clipboard?.writeText(successToken);
    setCopiedToken(true);
    setTimeout(() => setCopiedToken(false), 2000);
  };

  // [HANDLER]: Reset portal back to Step 1
  const handleResetPortal = () => {
    setCurrentStep(1);
    setError("");
    setSuccessToken("");
    setCopiedToken(false);
    setFormData((prev) => ({
      ...prev,
      password: "",
      authSource: "Master Key",
    }));
  };

  const wrapperClasses = isModal
    ? "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-2xl overflow-y-auto"
    : "relative min-h-screen w-full flex items-center justify-center bg-[#03060e] p-4 sm:p-6 lg:p-10 overflow-hidden";

  const progressPercent =
    finalStepNum > 1 ? ((currentStep - 1) / (finalStepNum - 1)) * 100 : 100;

  return (
    <div
      className={`${wrapperClasses} text-slate-100 font-sans selection:bg-amber-400 selection:text-black select-none`}>
      {/* Ambient Glowing Orbs */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-[130px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none"
      />

      {/* ==================== MAIN 12-COLUMN ENTERPRISE CARD ==================== */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-4xl rounded-3xl bg-[#080d1a] border border-amber-500/25 shadow-[0_25px_80px_rgba(0,0,0,0.9)] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Optional Modal Dismiss Button */}
        {isModal && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enterprise portal"
            className="cursor-pointer absolute top-5 right-5 z-50 w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
            <FiX className="w-4 h-4" />
          </button>
        )}

        {/* ==================== LEFT SIDEBAR: WORKFLOW TRACKER (4 Cols) ==================== */}
        <div className="lg:col-span-4 bg-gradient-to-b from-[#0c1324] to-[#050811] p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/[0.07] flex flex-col justify-between relative">
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-32 h-32 bg-amber-500/[0.06] rounded-full blur-2xl pointer-events-none"
          />

          <div>
            {/* Spring Mode Toggle (Sign In vs Register) */}
            <div
              role="tablist"
              aria-label="Portal mode"
              className="relative flex bg-black/50 p-1 rounded-xl border border-white/10 mb-6">
              {[
                { id: "signin", label: "Sign In" },
                { id: "register", label: "Register" },
              ].map((tabItem) => {
                const isActive = mode === tabItem.id;
                return (
                  <button
                    key={tabItem.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSwitchMode(tabItem.id)}
                    className={`relative flex-1 py-2 text-xs font-semibold rounded-lg transition-colors z-10 cursor-pointer ${
                      isActive
                        ? "text-zinc-950 font-bold"
                        : "text-slate-400 hover:text-white"
                    }`}>
                    {isActive && (
                      <motion.div
                        layoutId="echelon-mode-pill"
                        className="absolute inset-0 bg-amber-400 rounded-lg shadow-xs -z-10"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                    {tabItem.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-[11px] tracking-widest text-amber-400 uppercase font-mono mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span>
                {mode === "register"
                  ? "Workspace Provisioning"
                  : "Identity Gate"}
              </span>
            </div>

            <h2 className="text-xl font-bold tracking-tight text-white mb-6">
              {mode === "register"
                ? "Sovereign Onboarding"
                : "Operator Verification"}
            </h2>

            {/* Vertical Step Progress Timeline */}
            <div className="space-y-5 relative">
              <div
                aria-hidden="true"
                className="absolute left-4 top-3 bottom-3 w-0.5 bg-white/10 z-0"
              />
              <div
                aria-hidden="true"
                className="absolute left-4 top-3 w-0.5 bg-gradient-to-b from-amber-400 to-cyan-400 transition-all duration-500 z-0"
                style={{ height: `${progressPercent}%` }}
              />

              {stepsList.map((step) => {
                const isActive = currentStep === step.num;
                const isDone =
                  currentStep > step.num ||
                  (isFinalStep && step.num === finalStepNum);

                return (
                  <div
                    key={step.num}
                    className="relative z-10 flex items-start gap-3.5">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold shrink-0 transition-all duration-300 ${
                        isActive && !isFinalStep
                          ? "bg-amber-400 text-zinc-950 shadow-[0_0_16px_rgba(251,191,36,0.5)] scale-105"
                          : isDone
                            ? "bg-cyan-400 text-zinc-950 shadow-[0_0_12px_rgba(34,211,238,0.35)]"
                            : "bg-white/[0.04] border border-white/10 text-slate-400"
                      }`}>
                      {isDone ? <FiCheck className="w-3.5 h-3.5" /> : step.num}
                    </div>

                    <div>
                      <div
                        className={`text-xs sm:text-sm font-semibold transition-colors ${
                          isActive
                            ? "text-amber-300"
                            : isDone
                              ? "text-white"
                              : "text-slate-400"
                        }`}>
                        {step.title}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {step.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Left Footer Status */}
          <div className="mt-8 pt-5 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>{PORTAL_CONFIG.meshVersion}</span>
            <span className="text-amber-400">
              {PORTAL_CONFIG.encryptionBadge}
            </span>
          </div>
        </div>

        {/* ==================== RIGHT MAIN WORKSPACE STAGE (8 Cols) ==================== */}
        <div
          className={`lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between bg-[#080d1a]/60 ${
            isModal ? "lg:pr-14" : ""
          }`}>
          <div>
            {/* Stage Header */}
            <div className="mb-7">
              <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400/85">
                Stage 0{currentStep} / 0{finalStepNum}
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1 tracking-tight">
                {currentStep === 1 &&
                  (mode === "register"
                    ? "Establish Master Credentials"
                    : "Sign In to Secure Portal")}
                {currentStep === 2 &&
                  mode === "register" &&
                  "Configure Operator Profile"}
                {currentStep === 2 &&
                  mode === "signin" &&
                  "Multi-Factor Verification"}
                {currentStep === 3 &&
                  mode === "register" &&
                  "Provision Cloud Workspace"}
                {isFinalStep && "Cryptographic Access Granted"}
              </h3>

              <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                {currentStep === 1 &&
                  "Enter your operator credentials or authenticate instantaneously via Social OAuth nodes."}
                {currentStep === 2 &&
                  mode === "register" &&
                  "Define your legal operator identity, unique handle, and preferred 2FA factor."}
                {currentStep === 2 &&
                  mode === "signin" &&
                  "Confirm your secondary security factor to mint an active session token."}
                {currentStep === 3 &&
                  mode === "register" &&
                  "Assign a unique workspace slug and select your dedicated infrastructure tier."}
                {isFinalStep &&
                  "Your zero-trust session token and workspace node are live and ready."}
              </p>
            </div>

            {/* Validation Error Banner */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  role="alert"
                  className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2.5">
                  <FiAlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ==================== STAGE CONTENT SWITCHER ==================== */}
            <AnimatePresence mode="wait">
              {/* ---------- STAGE 1: MASTER CREDENTIALS ---------- */}
              {currentStep === 1 && (
                <motion.form
                  key="echelon-stage-1"
                  onSubmit={handleNextStep}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-4">
                  <div>
                    <label
                      htmlFor="echelon-email"
                      className="block text-[11px] uppercase tracking-wider text-slate-400 font-mono mb-2">
                      Operator Email Address
                    </label>
                    <div className="relative">
                      <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                      <input
                        id="echelon-email"
                        type="email"
                        placeholder="operator@echelon.io"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors text-xs sm:text-sm font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="echelon-password"
                      className="block text-[11px] uppercase tracking-wider text-slate-400 font-mono mb-2">
                      Master Password (Min. 8 characters)
                    </label>
                    <div className="relative">
                      <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                      <input
                        id="echelon-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••••••••••"
                        value={formData.password}
                        onChange={(e) =>
                          setFormData({ ...formData, password: e.target.value })
                        }
                        className="w-full pl-11 pr-11 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors text-xs sm:text-sm font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors cursor-pointer">
                        {showPassword ? (
                          <FiEyeOff className="w-4 h-4" />
                        ) : (
                          <FiEye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Social OAuth Mesh */}
                  <div className="pt-2">
                    <div className="relative flex py-2 items-center">
                      <div className="flex-grow border-t border-white/10" />
                      <span className="flex-shrink mx-4 text-slate-500 text-[10px] font-mono uppercase tracking-widest">
                        Or Instant OAuth Mesh
                      </span>
                      <div className="flex-grow border-t border-white/10" />
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 mt-3">
                      {OAUTH_NODES.map((node) => {
                        const IconComponent = node.icon;
                        return (
                          <button
                            key={node.name}
                            type="button"
                            disabled={loading}
                            onClick={() => handleSocialAuth(node.name)}
                            className={`cursor-pointer flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.025] border border-white/10 ${node.hoverBorder} hover:bg-white/[0.06] text-slate-300 hover:text-white transition-all text-xs font-semibold`}>
                            <IconComponent className="w-3.5 h-3.5" />
                            <span>{node.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.form>
              )}

              {/* ---------- STAGE 2 (REGISTER): OPERATOR PROFILE & 2FA ---------- */}
              {currentStep === 2 && mode === "register" && (
                <motion.div
                  key="echelon-stage-2-reg"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="echelon-fullname"
                        className="block text-[11px] uppercase tracking-wider text-slate-400 font-mono mb-2">
                        Full Legal Name
                      </label>
                      <div className="relative">
                        <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                        <input
                          id="echelon-fullname"
                          type="text"
                          placeholder="Alexandra Vance"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              fullName: e.target.value,
                            })
                          }
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors text-xs sm:text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="echelon-alias"
                        className="block text-[11px] uppercase tracking-wider text-slate-400 font-mono mb-2">
                        Operator Alias
                      </label>
                      <div className="relative">
                        <FiTerminal className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                        <input
                          id="echelon-alias"
                          type="text"
                          placeholder="@vance_prime"
                          value={formData.alias}
                          onChange={(e) =>
                            setFormData({ ...formData, alias: e.target.value })
                          }
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors text-xs sm:text-sm font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-slate-400 font-mono mb-2.5">
                      Primary 2FA Security Factor
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {TWO_FACTOR_OPTIONS.map((opt) => {
                        const IconComponent = opt.icon;
                        const isSelected = formData.twoFactor === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() =>
                              setFormData({ ...formData, twoFactor: opt.id })
                            }
                            className={`cursor-pointer p-3.5 rounded-xl border text-left transition-all ${
                              isSelected
                                ? "bg-amber-400/12 border-amber-400 text-white shadow-[0_0_20px_rgba(251,191,36,0.18)]"
                                : "bg-white/[0.02] border-white/10 text-slate-400 hover:border-white/25"
                            }`}>
                            <IconComponent
                              className={`w-4 h-4 mb-2 ${
                                isSelected ? "text-amber-300" : "text-slate-500"
                              }`}
                            />
                            <div className="text-xs font-bold text-white">
                              {opt.label}
                            </div>
                            <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                              {opt.desc}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ---------- STAGE 2 (SIGN IN): MFA CHALLENGE ---------- */}
              {currentStep === 2 && mode === "signin" && (
                <motion.div
                  key="echelon-stage-2-signin"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">
                        Authenticated Identity
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-amber-300 font-mono">
                        {formData.email || "operator@echelon.io"}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      Credentials OK
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {TWO_FACTOR_OPTIONS.map((opt) => {
                      const IconComponent = opt.icon;
                      const isSelected = formData.twoFactor === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() =>
                            setFormData({ ...formData, twoFactor: opt.id })
                          }
                          className={`cursor-pointer p-3.5 rounded-xl border text-left transition-all ${
                            isSelected
                              ? "bg-amber-400/12 border-amber-400 text-white"
                              : "bg-white/[0.02] border-white/10 text-slate-400 hover:border-white/25"
                          }`}>
                          <IconComponent
                            className={`w-4 h-4 mb-2 ${
                              isSelected ? "text-amber-300" : "text-slate-500"
                            }`}
                          />
                          <div className="text-xs font-bold text-white">
                            {opt.label}
                          </div>
                          <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                            {opt.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* ---------- STAGE 3 (REGISTER): CLOUD WORKSPACE SETUP ---------- */}
              {currentStep === 3 && mode === "register" && (
                <motion.div
                  key="echelon-stage-3-reg"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-5">
                  <div>
                    <label
                      htmlFor="echelon-workspace"
                      className="block text-[11px] uppercase tracking-wider text-slate-400 font-mono mb-2">
                      Workspace & Project Identifier
                    </label>
                    <input
                      id="echelon-workspace"
                      type="text"
                      placeholder="e.g. syndicate-core"
                      value={formData.workspaceName}
                      onChange={(e) => {
                        const raw = e.target.value;
                        const slug = raw
                          .trim()
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/^-|-$/g, "");
                        setFormData({
                          ...formData,
                          workspaceName: raw,
                          projectId: slug
                            ? `${slug}-prod`
                            : PORTAL_CONFIG.defaultProjectSlug,
                        });
                      }}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors text-xs sm:text-sm font-mono"
                    />
                    <div className="flex items-center gap-1.5 text-[11px] text-cyan-400 mt-2 font-mono">
                      <FiServer className="w-3.5 h-3.5 shrink-0" />
                      <span>Provisioned Slug: {formData.projectId}</span>
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-slate-400 font-mono mb-2.5">
                      Infrastructure Allocation Tier
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {INFRA_TIERS.map((tier) => {
                        const isSelected = formData.tier === tier.id;
                        return (
                          <button
                            key={tier.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() =>
                              setFormData({ ...formData, tier: tier.id })
                            }
                            className={`cursor-pointer p-3.5 rounded-xl border text-left transition-all ${
                              isSelected
                                ? "bg-amber-400/12 border-amber-400 text-white shadow-[0_0_20px_rgba(251,191,36,0.2)]"
                                : "bg-white/[0.02] border-white/10 text-slate-400 hover:border-white/25"
                            }`}>
                            <div className="text-xs font-bold text-white">
                              {tier.name}
                            </div>
                            <div className="text-[11px] text-amber-300 font-mono mt-1">
                              {tier.limit}
                            </div>
                            <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                              {tier.sla}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ---------- FINAL STAGE: CRYPTOGRAPHIC TOKEN ISSUED ---------- */}
              {isFinalStep && (
                <motion.div
                  key="echelon-stage-final"
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5 text-center py-3">
                  <div className="w-14 h-14 mx-auto rounded-full bg-amber-400/15 border border-amber-400/50 flex items-center justify-center text-amber-300 shadow-[0_0_30px_rgba(251,191,36,0.3)]">
                    <FiShield className="w-7 h-7" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-lg sm:text-xl font-bold text-white">
                      Session Token Active
                    </h4>
                    <p className="text-xs font-mono text-slate-400">
                      Workspace{" "}
                      <span className="text-cyan-400">
                        {formData.projectId}
                      </span>{" "}
                      • Verified via {formData.authSource}
                    </p>
                  </div>

                  {/* Copyable Cryptographic Token Box */}
                  <div className="p-3.5 rounded-2xl bg-black/70 border border-amber-400/30 flex items-center justify-between gap-3">
                    <code className="font-mono text-xs text-amber-300 tracking-wider truncate select-all">
                      {successToken}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyToken}
                      aria-label="Copy session token"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-xs font-mono text-white transition-colors shrink-0 cursor-pointer">
                      {copiedToken ? (
                        <>
                          <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <FiCopy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ==================== BOTTOM ACTION BAR ==================== */}
          <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
            {currentStep > 1 && !isFinalStep ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="cursor-pointer px-5 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1.5">
                <FiArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {!isFinalStep ? (
              <button
                type="button"
                disabled={loading}
                onClick={handleNextStep}
                className="cursor-pointer px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-300 to-amber-500 hover:brightness-105 text-zinc-950 font-bold text-xs tracking-wider uppercase shadow-[0_0_25px_rgba(251,191,36,0.25)] transition-all inline-flex items-center gap-2 disabled:opacity-50">
                {loading ? (
                  <>
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-zinc-950 border-t-transparent animate-spin" />
                    <span>Provisioning...</span>
                  </>
                ) : (
                  <>
                    <span>
                      {currentStep === finalStepNum - 1
                        ? "Generate Access Token"
                        : "Continue"}
                    </span>
                    <FiArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            ) : (
              <div className="w-full flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={handleResetPortal}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-mono text-slate-200 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
                  <FiRefreshCw className="w-3.5 h-3.5" />
                  <span>Reset Portal</span>
                </button>

                {isModal && onClose && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full flex-1 py-3.5 rounded-xl bg-gradient-to-r from-amber-300 to-amber-500 text-zinc-950 font-bold text-xs tracking-wider uppercase transition-all cursor-pointer">
                    Enter Ecosystem
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
