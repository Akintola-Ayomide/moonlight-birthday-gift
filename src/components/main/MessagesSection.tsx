"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { FRIEND_MESSAGES, type FriendMessage } from "@/data/content";
import { GuidedPointer } from "@/components/ui/GuidedPointer";

export function MessagesSection() {
  const [selected, setSelected] = useState<FriendMessage | null>(null);
  const [poppingId, setPoppingId] = useState<string | null>(null);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleOpen = (msg: FriendMessage) => {
    setHasOpenedOnce(true);
    setPoppingId(msg.id);
    window.setTimeout(() => {
      setPoppingId(null);
      setSelected(msg);
    }, shouldReduceMotion ? 60 : 280);
  };

  return (
    <section
      id="messages"
      aria-label="Birthday wishes from friends and loved ones"
      className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mb-12 flex flex-col items-center text-center">
        <p className="font-reel text-[11px] tracking-[0.34em] text-[var(--lavender)] uppercase">
          BIRTHDAY WISHES · FOR ODUNAYO
        </p>
        <h2 className="font-editorial mt-3 text-3xl italic text-[var(--cream)] sm:text-4xl">
          Messages
        </h2>
        <p className="font-reel mt-3 text-xs tracking-[0.2em] text-[var(--cream)]/55 uppercase">
          tap a tub to open a message
        </p>
        {!hasOpenedOnce && (
          <div className="mt-3">
            <GuidedPointer label="Click to reveal" direction="down" />
          </div>
        )}
      </div>

      {/* 4 Royal Purple Popcorn Tubs */}
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
        {FRIEND_MESSAGES.map((msg) => {
          const isPopping = poppingId === msg.id;
          return (
            <motion.button
              key={msg.id}
              type="button"
              onClick={() => handleOpen(msg)}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              animate={isPopping ? { scale: [1, 1.08, 0.96, 1] } : { scale: 1 }}
              aria-label={`Open message: ${msg.displayTitle}`}
              className="group flex cursor-pointer flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
            >
              <svg
                width="104"
                height="112"
                viewBox="0 0 104 112"
                fill="none"
                aria-hidden="true"
                className="drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-105"
              >
                <circle cx="34" cy="28" r="12" fill="#F7F3FC" />
                <circle cx="52" cy="20" r="14" fill="#FFFFFF" />
                <circle cx="70" cy="28" r="12" fill="#EBE3F6" />
                <circle cx="42" cy="35" r="10" fill="#DFD2F7" />
                <circle cx="62" cy="35" r="10" fill="#FFFFFF" />
                <circle cx="52" cy="34" r="11" fill="#F7F3FC" />
                <path d="M20 38H84L74 102H30L20 38Z" fill="#33164D" />
                <path d="M32 38H42L39 102H33L32 38Z" fill="#F7F3FC" />
                <path d="M62 38H72L71 102H65L62 38Z" fill="#F7F3FC" />
                <path d="M48 38H56L55.5 102H48.5L48 38Z" fill="#B79CED" />
                <rect x="17" y="36" width="70" height="7" rx="3" fill="#B79CED" />
              </svg>

              <span className="font-editorial mt-3 text-lg text-[var(--cream)] transition-colors group-hover:text-[var(--lilac)]">
                {msg.displayTitle}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Readable Message Card Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Message: ${selected.displayTitle}`}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 20, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="archival-paper thin-scroll relative max-h-[82vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#b79ced]/60 p-7 text-[#231433] shadow-[0_30px_90px_rgba(0,0,0,0.85)] sm:p-10"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close message"
                className="sticky top-0 float-right flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#231433]/20 bg-[#f8f5fc]/90 text-[#231433] transition-colors hover:bg-[#33164d] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-reel text-[11px] tracking-[0.28em] text-[#4e2673] uppercase">
                {selected.displayTitle}
              </p>

              <div className="mt-5 whitespace-pre-line text-[15px] leading-[1.85] text-[#231433] sm:text-base">
                {selected.body}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
