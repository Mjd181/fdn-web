"use client";

import { cn } from "@/lib/cn";
import { defaultTransition } from "@/lib/motion";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type Message = {
 id: string;
 role: "user" | "agent";
 text: string;
};

const OFFLINE_MESSAGE =
 "Thank you for reaching out. Our team is currently offline. Please leave a message and we'll respond within one business day, or email us at hello@fdn.org.";

const TYPING_DELAY_MS = 1200;

export default function LiveChatWidget() {
 const prefersReducedMotion = useReducedMotion();
 const [isOpen, setIsOpen] = useState(false);
 const [messages, setMessages] = useState<Message[]>([]);
 const [input, setInput] = useState("");
 const [isTyping, setIsTyping] = useState(false);
 const messagesEndRef = useRef<HTMLDivElement>(null);
 const inputRef = useRef<HTMLInputElement>(null);

 const scrollToBottom = useCallback(() => {
 messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
 }, []);

 useEffect(() => {
 scrollToBottom();
 }, [messages, isTyping, scrollToBottom]);

 useEffect(() => {
 if (isOpen) {
 inputRef.current?.focus();
 }
 }, [isOpen]);

 const showGreeting = useCallback(() => {
 setIsTyping(true);
 setTimeout(() => {
 setIsTyping(false);
 setMessages([
 {
 id: "greeting",
 role: "agent",
 text: "Hello! Welcome to FDN. How can we help you today? Our live agents are currently offline, but you can leave a message.",
 },
 ]);
 }, TYPING_DELAY_MS);
 }, []);

 const handleToggle = () => {
 setIsOpen((wasOpen) => {
 const opening = !wasOpen;
 if (opening && messages.length === 0) {
 showGreeting();
 }
 return opening;
 });
 };

 const handleSend = () => {
 const text = input.trim();
 if (!text) return;

 const userMsg: Message = { id: `user-${Date.now()}`, role: "user", text };
 setMessages((prev) => [...prev, userMsg]);
 setInput("");
 setIsTyping(true);

 setTimeout(() => {
 setIsTyping(false);
 setMessages((prev) => [
 ...prev,
 { id: `agent-${Date.now()}`, role: "agent", text: OFFLINE_MESSAGE },
 ]);
 }, TYPING_DELAY_MS);
 };

 const handleKeyDown = (e: React.KeyboardEvent) => {
 if (e.key === "Enter" && !e.shiftKey) {
 e.preventDefault();
 handleSend();
 }
 };

 return (
 <>
 <AnimatePresence>
 {isOpen && (
 <motion.div
 initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.95 }}
 animate={{ opacity: 1, y: 0, scale: 1 }}
 exit={prefersReducedMotion ? undefined : { opacity: 0, y: 20, scale: 0.95 }}
 transition={defaultTransition}
 className="fixed bottom-24 right-6 z-50 flex w-[calc(100vw-3rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-lg sm:bottom-28 sm:right-8"
 role="dialog"
 aria-label="Live chat"
 aria-modal="true"
 >
 <div className="flex items-center justify-between bg-accent px-4 py-3">
 <div>
 <p className="text-sm font-semibold text-accent-foreground">FDN Live Chat</p>
 <p className="text-xs text-accent-foreground/70">
 <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-amber-400" aria-hidden />
 Offline — messages saved
 </p>
 </div>
 <button
 type="button"
 onClick={() => setIsOpen(false)}
 aria-label="Close chat"
 className="flex h-8 w-8 items-center justify-center rounded-full text-accent-foreground/80 transition-colors hover:bg-accent-foreground/10 hover:text-accent-foreground"
 >
 ✕
 </button>
 </div>

 <div
 className="flex max-h-72 flex-1 flex-col gap-3 overflow-y-auto p-4"
 aria-live="polite"
 aria-relevant="additions"
 >
 {messages.map((msg) => (
 <div
 key={msg.id}
 className={cn(
 "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm",
 msg.role === "user"
 ? "ml-auto bg-accent text-accent-foreground"
 : "bg-surface text-foreground",
 )}
 >
 {msg.text}
 </div>
 ))}
 {isTyping && (
 <div className="flex items-center gap-1 rounded-2xl bg-surface px-3.5 py-2.5" aria-label="Agent is typing">
 {[0, 1, 2].map((i) => (
 <motion.span
 key={i}
 className="h-2 w-2 rounded-full bg-muted"
 animate={prefersReducedMotion ? undefined : { opacity: [0.3, 1, 0.3] }}
 transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
 />
 ))}
 </div>
 )}
 <div ref={messagesEndRef} />
 </div>

 <div className="border-t border-border p-3">
 <div className="flex gap-2">
 <input
 ref={inputRef}
 type="text"
 value={input}
 onChange={(e) => setInput(e.target.value)}
 onKeyDown={handleKeyDown}
 placeholder="Type your message..."
 aria-label="Chat message"
 className="h-10 flex-1 rounded-xl border border-border bg-surface px-3 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
 />
 <button
 type="button"
 onClick={handleSend}
 aria-label="Send message"
 className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-colors hover:bg-accent/90"
 >
 →
 </button>
 </div>
 <p className="mt-2 text-center text-xs text-muted">
 Integration-ready placeholder — connect your chat provider here
 </p>
 </div>
 </motion.div>
 )}
 </AnimatePresence>

 <motion.button
 type="button"
 onClick={handleToggle}
 aria-label={isOpen ? "Close live chat" : "Open live chat"}
 aria-expanded={isOpen}
 whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
 whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
 className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-shadow hover:shadow-xl sm:bottom-8 sm:right-8"
 >
 {isOpen ? (
 <span className="text-lg">✕</span>
 ) : (
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden>
 <path fillRule="evenodd" d="M4.848 2.771A49.144 49.144 0 0112 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.022 3.348 3.97v6.02c0 1.948-1.37 3.678-3.348 3.97a48.901 48.901 0 01-3.476.402.75.75 0 00-.512 1.312l2.634 2.634a.75.75 0 01-.53 1.28H9.094a.75.75 0 01-.53-.22L5.93 18.75a.75.75 0 01-.22-.53v-1.5a.75.75 0 00-.512-1.312 48.901 48.901 0 01-3.476-.402c-1.978-.292-3.348-2.022-3.348-3.97V6.741c0-1.948 1.37-3.678 3.348-3.97z" clipRule="evenodd" />
 </svg>
 )}
 </motion.button>
 </>
 );
}
