"use client";

import { CheckCircle2, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type ToastProps = {
  message: string | null;
  onDismiss: () => void;
};

export function Toast({ message, onDismiss }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl dark:bg-white dark:text-slate-900"
        >
          <CheckCircle2 className="size-4 text-blue-400 dark:text-blue-600" aria-hidden="true" />
          <span>{message}</span>
          <button type="button" onClick={onDismiss} className="ml-1 rounded p-0.5 opacity-60 transition hover:opacity-100" aria-label="Dismiss notification">
            <X className="size-4" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
