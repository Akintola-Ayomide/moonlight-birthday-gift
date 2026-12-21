"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Hand } from "lucide-react";

interface GuidedPointerProps {
  label: string;
  direction?: "up" | "down" | "left" | "right";
  durationMs?: number;
  className?: string;
}

export function GuidedPointer({
  label,
  direction = "up",
  durationMs = 4500,
  className = "",
}: GuidedPointerProps) {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setVisible(true);
    if (durationMs <= 0) return;
    const timer = window.setTimeout(() => setVisible(false), durationMs);
    return () => window.clearTimeout(timer);
  }, [label, durationMs]);

  const offset =
    direction === "up"
      ? { y: [0, -5, 0] }
      : direction === "down"
      ? { y: [0, 5, 0] }
      : direction === "left"
      ? { x: [0, -5, 0] }
      : { x: [0, 5, 0] };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.35 }}
          aria-hidden="true"
          className={`pointer-events-none inline-flex items-center gap-2 rounded-full border border-[var(--lavender)]/55 bg-[#190c29]/90 px-3.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-sm ${className}`}
        >
          <motion.span
            animate={shouldReduceMotion ? undefined : offset}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center text-[var(--lilac)]"
          >
            <Hand className="h-3.5 w-3.5" />
          </motion.span>
          <span className="font-reel text-[10px] tracking-[0.18em] text-[var(--cream)] uppercase">
            {label}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
