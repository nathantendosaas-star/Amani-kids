import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useStore } from "../../context/StoreContext";

export function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      className="fixed z-[85] bottom-16 md:bottom-6 right-4 left-4 md:left-auto md:w-88 flex flex-col gap-2 pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto flex items-center justify-between gap-3 rounded-md bg-[var(--ink)] text-[var(--surface)] px-4 py-3 shadow-lg text-sm font-medium"
          >
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="p-1 opacity-75 hover:opacity-100 transition-opacity"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
