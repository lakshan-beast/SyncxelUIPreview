// // FaqConversationalChat.jsx
// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Bot, User, Send } from "lucide-react";

// const conversation = [
//   { from: "user", text: "Is there a free trial?" },
//   {
//     from: "bot",
//     text: "Yes! Every pack comes with a live preview so you can test before buying. No signup needed.",
//   },
//   { from: "user", text: "What tech stack do you use?" },
//   {
//     from: "bot",
//     text: "React + Tailwind CSS + Framer Motion. Works with Next.js, Vite, and Remix out of the box.",
//   },
//   { from: "user", text: "Do I get updates forever?" },
//   {
//     from: "bot",
//     text: "Yep — one payment, lifetime updates, and access to our community Discord.",
//   },
// ];

// export default function FaqConversationalChat() {
//   const [visible, setVisible] = useState(2);
//   const showMore = () =>
//     setVisible((v) => Math.min(v + 2, conversation.length));

//   return (
//     <section className="bg-neutral-950 py-24 px-6 text-white">
//       <div className="mx-auto max-w-2xl">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mb-12 text-center text-4xl font-bold tracking-tight md:text-5xl">
//           Ask us{" "}
//           <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
//             anything
//           </span>
//         </motion.h2>
//         <div className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-10">
//           <AnimatePresence>
//             {conversation.slice(0, visible).map((m, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 16, scale: 0.97 }}
//                 animate={{ opacity: 1, y: 0, scale: 1 }}
//                 transition={{ delay: i === visible - 1 ? 0.15 : 0 }}
//                 className={`flex gap-3 ${m.from === "user" ? "flex-row-reverse" : ""}`}>
//                 <div
//                   className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${m.from === "bot" ? "bg-gradient-to-br from-violet-500 to-fuchsia-500" : "bg-zinc-800"}`}>
//                   {m.from === "bot" ? (
//                     <Bot className="h-4 w-4" />
//                   ) : (
//                     <User className="h-4 w-4" />
//                   )}
//                 </div>
//                 <div
//                   className={`max-w-[80%] rounded-2xl px-5 py-3.5 text-sm leading-relaxed ${m.from === "bot" ? "rounded-tl-sm bg-white/[0.06] text-zinc-200" : "rounded-tr-sm bg-violet-600 text-white"}`}>
//                   {m.text}
//                 </div>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//           {visible < conversation.length && (
//             <button
//               onClick={showMore}
//               className="mx-auto flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-xs font-medium text-zinc-400 transition hover:bg-white/5 hover:text-white">
//               <Send className="h-3.5 w-3.5" /> Load more questions
//             </button>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }

/**
 * ============================================================================
 * Syncxel Studio — Interactive FAQ Accordions Pack (Design 05: AI Chat FAQ)
 * ============================================================================
 * Dependencies : react, framer-motion, react-icons
 * Install      : npm install framer-motion react-icons
 * Features     :
 *   - Interactive AI Concierge chat interface for conversational FAQ discovery
 *   - Clickable quick-prompt question chips with "asked" state tracking
 *   - Realistic animated AI "typing..." indicator before reply delivery
 *   - Working free-text input with built-in keyword matcher & fallback routing
 *   - Internal container auto-scroll (zero page-scroll hijacking) & 5px scrollbar
 * ============================================================================
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiUser,
  FiSend,
  FiRefreshCw,
  FiCheck,
  FiMessageSquare,
} from "react-icons/fi";
import { RiRobot2Line, RiSparklingFill } from "react-icons/ri";

// ============================================================================
// [1] CONFIGURATION & DATA — Customize assistant persona, FAQs & keywords
// ============================================================================

const ASSISTANT_CONFIG = {
  eyebrow: "Interactive Assistant",
  headingPrimary: "Ask us",
  headingAccent: "anything.",
  botName: "SyncXel AI Guide",
  botStatus: "Online • Instant Answers",
  welcomeMessage:
    "Hey there! Tap any quick question below or type your own question about licensing, tech stack, or updates.",
  inputPlaceholder: "Ask about license, Next.js, refunds, updates...",
  fallbackReply:
    "I don't have an exact automated answer for that yet — reach out to our engineering team directly via the Contact section and we'll help within 2 hours!",
};

const FAQ_KNOWLEDGE_BASE = [
  {
    id: "preview",
    chipLabel: "Free live preview?",
    question: "Is there a free preview before I buy?",
    answer:
      "Yes! Every pack includes a full interactive live preview so you can test desktop and mobile responsiveness before purchasing — no signup required.",
    keywords: ["free", "trial", "preview", "demo", "test"],
  },
  {
    id: "stack",
    chipLabel: "Tech stack & Next.js?",
    question: "What tech stack do these components use?",
    answer:
      "Every component is built with React, Tailwind CSS, Framer Motion, and react-icons. They work out of the box with Vite, Next.js (App & Pages Router), and Remix.",
    keywords: [
      "stack",
      "tech",
      "react",
      "next",
      "nextjs",
      "vite",
      "tailwind",
      "framer",
    ],
  },
  {
    id: "license",
    chipLabel: "Commercial client rights?",
    question: "Can I use these in paid client projects?",
    answer:
      "Absolutely. Every pack includes an unlimited commercial license covering personal websites, commercial SaaS apps, and unlimited client deliverables.",
    keywords: ["license", "commercial", "client", "agency", "sell", "rights"],
  },
  {
    id: "updates",
    chipLabel: "Lifetime updates?",
    question: "Do I get lifetime updates with a single purchase?",
    answer:
      "Yes — one payment gives you permanent ownership of the source files plus lifetime updates, accessibility improvements, and framework upgrades.",
    keywords: [
      "update",
      "updates",
      "forever",
      "lifetime",
      "subscription",
      "monthly",
    ],
  },
  {
    id: "refund",
    chipLabel: "Refund policy?",
    question: "What if a pack doesn't work with my setup?",
    answer:
      "If you run into a compatibility issue our team cannot resolve within 14 days of purchase, we offer a prompt, hassle-free refund.",
    keywords: ["refund", "money", "back", "guarantee", "cancel", "return"],
  },
];

// ============================================================================
// [2] COMPONENT LOGIC
// ============================================================================

export default function FaqConversationalChat() {
  const [messages, setMessages] = useState([
    {
      id: "welcome-msg",
      from: "bot",
      text: ASSISTANT_CONFIG.welcomeMessage,
      timestamp: "Just now",
    },
  ]);
  const [askedIds, setAskedIds] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const chatScrollRef = useRef(null);
  const replyTimeoutRef = useRef(null);

  // [EFFECT]: Smoothly scroll inside the chat container (never hijacks page scroll)
  useEffect(() => {
    const container = chatScrollRef.current;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping]);

  // [EFFECT]: Clean up pending timeout on unmount
  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
    };
  }, []);

  // [HELPER]: Format current HH:MM timestamp
  const getTimestamp = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  // [HANDLER]: Append user question and trigger simulated AI typing reply
  const triggerConversationTurn = (userText, matchedFaq = null) => {
    if (isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      from: "user",
      text: userText,
      timestamp: getTimestamp(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (matchedFaq && !askedIds.includes(matchedFaq.id)) {
      setAskedIds((prev) => [...prev, matchedFaq.id]);
    }

    setIsTyping(true);

    replyTimeoutRef.current = setTimeout(() => {
      const botReply = {
        id: `bot-${Date.now()}`,
        from: "bot",
        text: matchedFaq ? matchedFaq.answer : ASSISTANT_CONFIG.fallbackReply,
        timestamp: getTimestamp(),
      };
      setMessages((prev) => [...prev, botReply]);
      setIsTyping(false);
    }, 550);
  };

  // [HANDLER]: Click a quick-prompt FAQ chip
  const handleSelectChip = (faq) => {
    triggerConversationTurn(faq.question, faq);
  };

  // [HANDLER]: Submit custom typed question via input bar
  const handleCustomSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isTyping) return;

    const normalized = trimmed.toLowerCase();
    const matchedFaq = FAQ_KNOWLEDGE_BASE.find(
      (item) =>
        item.keywords.some((kw) => normalized.includes(kw)) ||
        item.question.toLowerCase().includes(normalized),
    );

    setInputValue("");
    triggerConversationTurn(trimmed, matchedFaq || null);
  };

  // [HANDLER]: Reset conversation back to initial state
  const handleResetChat = () => {
    if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
    setIsTyping(false);
    setAskedIds([]);
    setInputValue("");
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        from: "bot",
        text: ASSISTANT_CONFIG.welcomeMessage,
        timestamp: "Just now",
      },
    ]);
  };

  return (
    <section
      aria-labelledby="conversational-faq-heading"
      className="relative w-full bg-[#050508] py-20 sm:py-28 px-4 sm:px-6 text-white overflow-hidden font-sans select-none border-t border-white/[0.06]">
      {/* Scoped 5px Slim Scrollbar for Chat Feed */}
      <style>{`
        .syncxel-chat-scroll::-webkit-scrollbar {
          width: 5px;
        }
        .syncxel-chat-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .syncxel-chat-scroll::-webkit-scrollbar-thumb {
          background: #27272a;
          border-radius: 9999px;
        }
        .syncxel-chat-scroll::-webkit-scrollbar-thumb:hover {
          background: #8b5cf6;
        }
      `}</style>

      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[560px] h-[280px] bg-gradient-to-r from-violet-600/15 via-fuchsia-500/10 to-cyan-500/15 blur-[130px] pointer-events-none rounded-full"
      />

      <div className="mx-auto max-w-2xl relative z-10">
        {/* ==================== 1. SECTION HEADER ==================== */}
        <div className="text-center mb-10 sm:mb-12 space-y-3">
          <motion.span
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-300 text-xs font-mono uppercase tracking-widest">
            <FiMessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{ASSISTANT_CONFIG.eyebrow}</span>
          </motion.span>

          <motion.h2
            id="conversational-faq-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight">
            {ASSISTANT_CONFIG.headingPrimary}{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              {ASSISTANT_CONFIG.headingAccent}
            </span>
          </motion.h2>
        </div>

        {/* ==================== 2. INTERACTIVE AI CHAT TERMINAL ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/10 bg-[#0b0b10]/90 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden">
          {/* Chat Top Bar */}
          <div className="px-5 sm:px-6 py-4 bg-white/[0.025] border-b border-white/[0.08] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white shadow-md">
                <RiRobot2Line className="w-5 h-5" aria-hidden="true" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0b0b10]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-white">
                    {ASSISTANT_CONFIG.botName}
                  </span>
                  <RiSparklingFill
                    className="w-3.5 h-3.5 text-violet-400"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-[11px] font-mono text-emerald-400">
                  {ASSISTANT_CONFIG.botStatus}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetChat}
              aria-label="Reset conversation"
              title="Reset chat"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-[11px] font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
              <FiRefreshCw className="w-3 h-3" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>

          {/* Scrollable Message Thread */}
          <div
            ref={chatScrollRef}
            role="log"
            aria-live="polite"
            className="syncxel-chat-scroll p-5 sm:p-6 space-y-4 max-h-[380px] overflow-y-auto">
            <AnimatePresence initial={false}>
              {messages.map((msg) => {
                const isBot = msg.from === "bot";

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex items-end gap-2.5 ${
                      isBot ? "justify-start" : "flex-row-reverse"
                    }`}>
                    {/* Avatar */}
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                        isBot
                          ? "bg-gradient-to-br from-violet-500/25 to-cyan-500/25 border-violet-400/30 text-violet-300"
                          : "bg-zinc-800 border-white/10 text-zinc-300"
                      }`}>
                      {isBot ? (
                        <RiRobot2Line className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <FiUser className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </div>

                    {/* Message Bubble */}
                    <div
                      className={`max-w-[82%] space-y-1 ${
                        isBot ? "items-start" : "items-end flex flex-col"
                      }`}>
                      <div
                        className={`rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                          isBot
                            ? "rounded-bl-xs bg-white/[0.06] border border-white/[0.08] text-zinc-200"
                            : "rounded-br-xs bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-600/20"
                        }`}>
                        {msg.text}
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 px-1">
                        {msg.timestamp}
                      </span>
                    </div>
                  </motion.div>
                );
              })}

              {/* Simulated AI Typing Indicator */}
              {isTyping && (
                <motion.div
                  key="typing-indicator"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="flex items-end gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/25 to-cyan-500/25 border border-violet-400/30 text-violet-300">
                    <RiRobot2Line className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl rounded-bl-xs bg-white/[0.06] border border-white/[0.08] px-4 py-3 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick-Prompt Chips & Input Composer */}
          <div className="p-4 sm:p-5 bg-white/[0.02] border-t border-white/[0.08] space-y-3.5">
            {/* Suggested Question Chips */}
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-2 px-1">
                Suggested Questions
              </div>
              <div className="flex flex-wrap gap-1.5">
                {FAQ_KNOWLEDGE_BASE.map((faq) => {
                  const isAsked = askedIds.includes(faq.id);
                  return (
                    <button
                      key={faq.id}
                      type="button"
                      disabled={isTyping}
                      onClick={() => handleSelectChip(faq)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition-all cursor-pointer disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                        isAsked
                          ? "bg-violet-500/15 border-violet-500/35 text-violet-200"
                          : "bg-white/[0.04] hover:bg-white/[0.1] border-white/10 text-zinc-300 hover:text-white"
                      }`}>
                      {isAsked && (
                        <FiCheck
                          className="w-3 h-3 text-emerald-400 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{faq.chipLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Free-Text Input Bar */}
            <form
              onSubmit={handleCustomSubmit}
              className="flex items-center gap-2">
              <label htmlFor="conversational-faq-input" className="sr-only">
                Type your question
              </label>
              <input
                id="conversational-faq-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={ASSISTANT_CONFIG.inputPlaceholder}
                className="w-full rounded-xl bg-black/50 border border-white/10 focus:border-violet-400/60 px-4 py-3 text-xs sm:text-sm text-white placeholder:text-zinc-500 outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                aria-label="Send question"
                className="p-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
                <FiSend className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
