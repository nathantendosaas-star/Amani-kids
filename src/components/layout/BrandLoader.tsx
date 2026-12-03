import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AMANI_LETTERS, TentIcon } from "../art/BrandArtwork";

interface BrandLoaderProps {
  isVisible: boolean;
  mode: "initial" | "route";
  loaderKey: string | number;
}

/**
 * Single shared full-screen branded loader used identically for both
 * initial application load/refresh and internal route transitions.
 */
export function BrandLoader({ isVisible, mode, loaderKey }: BrandLoaderProps) {
  const prefersReduced = useReducedMotion();
  const isInitial = mode === "initial";
  const letterStagger = prefersReduced ? 0 : isInitial ? 0.065 : 0.03;
  const barDuration = prefersReduced ? 0.15 : isInitial ? 0.95 : 0.44;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key={`brand-loader-${loaderKey}`}
          initial={isInitial ? { opacity: 1 } : { opacity: 0.96 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.12 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex min-h-[100dvh] w-full flex-col items-center justify-center bg-[var(--ivory)] px-6 select-none"
          role="status"
          aria-live="polite"
          aria-label="Loading Amani Kids Hub"
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mb-4"
          >
            <TentIcon className="w-11 h-11" />
          </motion.div>

          <div className="flex items-center gap-1.5 sm:gap-2" aria-label="AMANI">
            {AMANI_LETTERS.map((letter, idx) => (
              <motion.span
                key={idx}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: idx * letterStagger,
                  duration: prefersReduced ? 0.01 : 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display font-bold text-4xl sm:text-5xl tracking-tight"
                style={{ color: letter.color }}
              >
                {letter.char}
              </motion.span>
            ))}
          </div>

          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: prefersReduced ? 0 : isInitial ? 0.28 : 0.12, duration: 0.22 }}
            className="mt-2 flex items-center gap-3"
          >
            <span className="h-px w-6 bg-[var(--burgundy)]" />
            <span className="font-display font-semibold text-sm sm:text-base tracking-[0.22em] text-[var(--burgundy)] uppercase">
              Kids Hub
            </span>
            <span className="h-px w-6 bg-[var(--burgundy)]" />
          </motion.div>

          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: prefersReduced ? 0 : isInitial ? 0.36 : 0.16, duration: 0.2 }}
            className="mt-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--ink-soft)]"
          >
            Baby to Kids Closet
          </motion.p>

          <div className="mt-7 h-[2px] w-40 overflow-hidden bg-[var(--line)]">
            <motion.div
              key={`progress-${loaderKey}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: barDuration, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left center" }}
              className="h-full w-full bg-[var(--burgundy)]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
