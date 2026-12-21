"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TICKET_STUBS } from "@/data/content";

export function TicketsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="tickets"
      aria-label="Ten reasons I appreciate you"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mb-12 text-center">
        <p className="font-reel text-[11px] tracking-[0.34em] text-[var(--gold)] uppercase">
          ADMIT ONE · FOR MOONLIGHT
        </p>
        <h2 className="font-editorial mt-3 text-3xl italic text-[var(--cream)] sm:text-4xl">
          Ten Reasons I Appreciate You
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {TICKET_STUBS.map((stub, index) => (
          <motion.article
            key={stub.number}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: index * 0.04 }}
            style={
              shouldReduceMotion
                ? undefined
                : { transform: `rotate(${stub.tiltDeg}deg)` }
            }
            className="group relative flex min-h-[205px] flex-col justify-between overflow-hidden rounded-xl border border-[var(--gold)]/30 bg-gradient-to-br from-[#231238] via-[#17121c] to-[#110f14] p-5 shadow-[0_14px_34px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:z-10 hover:!rotate-0 hover:-translate-y-1 hover:border-[var(--gold)]/70"
          >
            {/* Semicircular ticket notches */}
            <span
              aria-hidden="true"
              className="absolute top-1/2 -left-2.5 h-5 w-5 -translate-y-1/2 rounded-full border border-[var(--gold)]/30 bg-[var(--bg-void)]"
            />
            <span
              aria-hidden="true"
              className="absolute top-1/2 -right-2.5 h-5 w-5 -translate-y-1/2 rounded-full border border-[var(--gold)]/30 bg-[var(--bg-void)]"
            />

            <div className="border-b border-dashed border-[var(--gold)]/30 pb-2.5">
              <span className="font-reel text-[10px] tracking-[0.24em] text-[var(--gold)]">
                {stub.number}
              </span>
              <h3 className="font-editorial mt-1 text-lg font-semibold text-[var(--cream)]">
                {stub.title}
              </h3>
            </div>

            <p className="mt-3.5 flex-1 text-sm leading-relaxed text-[var(--cream-warm)]/90">
              {stub.text}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
